(async()=>{
  const checks=[],scenarios=[];let current;
  const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));
  const check=(ok,label)=>{checks.push({type:current.type,scenario:current.name,check:label,pass:!!ok});if(!ok)throw new Error(label)};
  const find=(d,selector)=>{const el=d.shadowRoot.querySelector(selector);if(!el)throw new Error('缺少入口 '+selector);return el};
  const click=(d,selector)=>{const el=find(d,selector);if(el.click)el.click();else el.dispatchEvent(new MouseEvent('click',{bubbles:true}));return el};
  const act=(d,a)=>click(d,`[data-act="misc-${a}"]`);
  const edit=(d,key,value)=>{const el=find(d,`[data-bind="${key}"]`);if(el.type==='checkbox')el.checked=value;else el.value=value;el.dispatchEvent(new Event('input',{bubbles:true}));return el};
  const pointer=(d,phase,x=20,y=40)=>find(d,'[data-misc-long-press]').dispatchEvent(new PointerEvent(phase,{bubbles:true,pointerId:31,pointerType:'touch',clientX:x,clientY:y}));
  const mount=type=>{const d=document.createElement('app-demo');d.setAttribute('type',type);d.style.cssText='position:fixed;left:-12000px;top:0;width:360px;height:700px;display:block';document.body.append(d);return d};
  const run=async(type,name,fn)=>{current={type,name};const d=mount(type);try{await fn(d);scenarios.push({type,name,pass:true})}catch(error){scenarios.push({type,name,pass:false,error:error.message})}finally{d.remove()}};

  for(const type of ['primary-button','loading-button'])await run(type,'提交防重、失败退出、重试成功',async d=>{
    act(d,'submit');check(find(d,'[data-act="misc-submit"]').disabled&&d.state.miscSubmitPhase==='loading','进入等待时禁用主动作');
    act(d,'submit');check(d.state.miscSubmitRequests===1,'重复点击不增加请求');
    act(d,'submit-fail');await pause(780);check(d.state.miscSubmitPhase==='failed'&&!find(d,'[data-act="misc-submit"]').disabled,'失败退出等待，旧成功计时器不覆盖失败');
    act(d,'submit');await pause(780);check(d.state.miscSubmitPhase==='done'&&d.state.miscSubmitRequests===2,'重试只提交一次并完成');
    act(d,'submit-reset');check(!find(d,'[data-act="misc-submit"]').disabled,'重置后可再次演示');
  });
  await run('outline-button','禁用原因与重新启用',d=>{
    edit(d,'miscOutlineDate',false);const button=find(d,'[data-act="misc-outline-action"]');check(button.disabled,'未选日期时禁用描边动作');
    const id=button.getAttribute('aria-describedby');check(id&&find(d,'#'+id).textContent.includes('请先选择出行日期'),'禁用原因可见且通过语义关联');
    act(d,'outline-action');check(!d.state.miscOutlineOpened,'禁用动作不执行');
    edit(d,'miscOutlineDate',true);act(d,'outline-action');check(d.state.miscOutlineOpened,'满足条件后动作可以执行');
  });
  await run('month','年份切换与当前月、选中月分别表达',d=>{
    const year=new Date().getFullYear();check(d.shadowRoot.querySelectorAll('.is-current').length===1,'今年明确标出当前月');
    act(d,'month-next');check(find(d,'[data-misc-month-year]').textContent.includes(year+1)&&!d.shadowRoot.querySelector('.is-current'),'下一年不再标当前月');
    click(d,'[data-month="3"]');check(d.state.miscMonthSelected.year===year+1&&d.state.miscMonthSelected.month===3,'选择值保存年份与月份');
    act(d,'month-previous');check(!d.shadowRoot.querySelector('.misc-month[aria-pressed="true"]'),'上一年不错误沿用别年的选中外观');
    act(d,'month-next');check(find(d,'[data-month="3"]').getAttribute('aria-pressed')==='true','回到所选年份恢复选中月');
  });
  await run('long-press','轻点进入内容而非次要菜单',d=>{
    act(d,'content');check(d.state.miscLongDetail&&!d.state.open,'轻点实际打开内容详情');act(d,'content-back');
    pointer(d,'pointerdown');pointer(d,'pointerup');act(d,'content');check(d.state.miscLongDetail&&!d.state.open,'短按松开仍执行普通内容动作');
  });
  await run('long-press','长按打开菜单并隔离后续点击',async d=>{
    pointer(d,'pointerdown');await pause(560);check(d.state.open&&!!d.shadowRoot.querySelector('[role="dialog"]'),'超过阈值显示更多操作');
    pointer(d,'pointerup');act(d,'content');check(!d.state.miscLongDetail&&d.state.open,'长按后的合成点击不会误入详情');
    act(d,'menu-close');act(d,'content');check(d.state.miscLongDetail&&!d.state.open,'关闭菜单后的普通点击不被吞掉');
  });
  await run('long-press','滑动取消长按判定',async d=>{
    pointer(d,'pointerdown');pointer(d,'pointermove',80,40);await pause(560);check(!d.state.open,'移动超过容差时不会误打开菜单');pointer(d,'pointerup',80,40);
  });
  await run('comments','回复失败保留草稿，重试只发布一次',async d=>{
    act(d,'comment-reply');edit(d,'miscCommentDraft','这段回复失败后需要保留');act(d,'comment-send');check(find(d,'[data-bind="miscCommentDraft"]').disabled,'发送中不允许继续修改同一请求');
    act(d,'comment-fail');await pause(680);check(d.state.miscCommentPhase==='failed'&&find(d,'[data-bind="miscCommentDraft"]').value==='这段回复失败后需要保留','失败保留输入且旧成功不追加评论');
    check(d.state.miscCommentReply==='阿宁'&&!(d.state.miscComments||[]).length,'失败保留回复对象且没有虚构已发送内容');
    act(d,'comment-send');await pause(680);check(d.state.miscComments?.length===1&&d.state.miscComments[0].parent==='阿宁','重试生成一条正确层级的回复');
    check(find(d,'[data-bind="miscCommentDraft"]').value==='','发送成功后清空输入');
  });
  for(const type of ['chart','bars'])await run(type,'日期、单位与选中数据一致',d=>{
    const content=find(d,'.screen').textContent;check(content.includes('11/30')&&content.includes('12/6')&&content.includes('步'),'日期范围与单位是实际可见标签');
    click(d,'[data-act="misc-chart-point"][data-index="5"]');check(find(d,'[role="status"]').textContent.includes('12/5：8,200 步'),'点击数据展示对应日期与数值');
    check(find(d,'[data-act="misc-chart-point"][data-index="5"]').getAttribute('aria-pressed')==='true','选中数据具有当前状态语义');
  });
  await run('badge','99+保留实际可读数量，已读后清零',d=>{
    click(d,'[data-act="misc-badge-count"][data-unread="108"]');check(find(d,'.badge').textContent==='99+','超过阈值使用缩写');
    check(find(d,'[data-act="misc-read-messages"]').getAttribute('aria-label').includes('108条未读'),'入口可读名称保留实际数量');
    act(d,'read-messages');check(!d.shadowRoot.querySelector('.badge')&&find(d,'[data-act="misc-read-messages"]').getAttribute('aria-label').includes('没有未读消息'),'已读后视觉与可读数量一起清零');
  });
  await run('adaptive','真实宽度变化重排并保留选中内容和草稿',async d=>{
    const detail=()=>find(d,'.misc-adaptive-detail'),list=()=>find(d,'.misc-adaptive-list');check(getComputedStyle(detail()).display==='none','窄窗口初始先显示列表');
    click(d,'[data-act="misc-adaptive-select"][data-index="2"]');const original=edit(d,'miscAdaptiveDraft','缩放窗口时保留这段备注');check(getComputedStyle(list()).display==='none'&&getComputedStyle(detail()).display!=='none','窄窗口进入详情时切换页面');
    d.style.width='650px';await pause(80);check(getComputedStyle(list()).display!=='none'&&getComputedStyle(detail()).display!=='none','实际宽度增加后自动显示列表与详情');
    check(getComputedStyle(find(d,'.misc-adaptive-inner')).gridTemplateColumns.split(' ').filter(Boolean).length===2,'实际宽度增加后成为两列网格');
    check(find(d,'[data-bind="miscAdaptiveDraft"]')===original&&original.value==='缩放窗口时保留这段备注'&&d.state.miscAdaptiveSelected===2,'重排保留原输入节点与所选内容');
    d.style.width='360px';await pause(80);check(getComputedStyle(list()).display==='none'&&original.value==='缩放窗口时保留这段备注','缩窄后仍回到原详情上下文');
    act(d,'adaptive-back');check(getComputedStyle(list()).display!=='none'&&d.state.miscAdaptiveSelected===2,'返回列表保留所选项目');
  });
  const result={scope:'misc refinements browser DOM scenarios',evidence_boundary:'这些结果只覆盖列出的真实DOM状态转换与几何布局。提交、评论及数据为本地模拟，不代表真实网络或原生系统集成。',scenarios:scenarios.length,passed_scenarios:scenarios.filter(x=>x.pass).length,checks:checks.length,passed:checks.filter(x=>x.pass).length,failed:scenarios.filter(x=>!x.pass),results:scenarios,assertions:checks};
  window.__miscRefinementsAudit=result;return JSON.stringify(result);
})()
