(async()=>{
  const checks=[],scenarios=[];let current;
  const check=(ok,label)=>{checks.push({type:current.type,scenario:current.name,check:label,pass:!!ok});if(!ok)throw new Error(label)};
  const find=(d,selector)=>{const el=d.shadowRoot.querySelector(selector);if(!el)throw new Error('缺少入口 '+selector);return el};
  const click=(d,selector)=>find(d,selector).click();
  const act=(d,name)=>click(d,`[data-act="${name}"]`);
  const mount=type=>{const d=document.createElement('app-demo');d.setAttribute('type',type);d.style.cssText='position:fixed;left:-12000px;top:0;width:360px;height:700px;display:block';document.body.append(d);return d};
  const run=async(type,name,fn)=>{current={type,name};const d=mount(type);try{await fn(d);scenarios.push({type,name,pass:true})}catch(error){scenarios.push({type,name,pass:false,error:error.message})}finally{d.remove()}};
  const pointer=(target,phase,y)=>target.dispatchEvent(new PointerEvent(phase,{bubbles:true,cancelable:true,pointerId:43,pointerType:'touch',clientX:30,clientY:y,buttons:phase==='pointerup'||phase==='pointercancel'?0:1}));
  const defaultOrder=['山间咖啡','海边散步','城市书店'];
  await run('two-line','摘要截断，详情显示原文全文并正确返回',d=>{
    const summary=find(d,'.list-two-summary'),full=summary.textContent;
    check(summary.scrollWidth>summary.clientWidth&&getComputedStyle(summary).textOverflow==='ellipsis','列表具有真实超长摘要与省略号截断');
    click(d,'[data-act="list-detail-open"][data-index="0"]');check(find(d,'.list-full-summary').textContent===full,'详情完整呈现同一条摘要原文');
    check(getComputedStyle(find(d,'.list-full-summary')).whiteSpace==='normal','详情允许完整内容换行');
    act(d,'list-detail-back');check(find(d,'[data-act="list-detail-open"][data-index="0"]')===d.shadowRoot.activeElement,'返回焦点回到原条目');
    click(d,'[data-act="list-detail-open"][data-index="1"]');check(find(d,'.list-full-summary').textContent!==full&&find(d,'.list-full-summary').textContent.includes('记得看看天气'),'第二条详情使用第二条完整摘要');
  });
  await run('reorder','兼容原编辑与按钮重排流程',d=>{
    check(!d.shadowRoot.querySelector('[data-drag]'),'只读模式不暴露拖动入口');act(d,'form-reorder-toggle');
    check(d.shadowRoot.querySelectorAll('[data-list-drag-handle]').length===3,'编辑模式每行暴露拖动手柄');click(d,'[data-act="move-up"][data-index="1"]');
    check(d.state.order?.[0]==='海边散步','原上移按钮仍可重排');act(d,'form-reorder-toggle');check(!d.shadowRoot.querySelector('[data-drag]')&&d.state.order[0]==='海边散步','完成编辑隐藏手柄并保留顺序');
  });
  await run('reorder','触控拖动显示占位与落点，松手才提交',d=>{
    act(d,'form-reorder-toggle');const row=find(d,'[data-drag="0"]'),handle=row.querySelector('[data-list-drag-handle]'),height=row.getBoundingClientRect().height;
    pointer(handle,'pointerdown',100);check(!!d.shadowRoot.querySelector('[data-list-drop]'),'开始拖动时出现实际占位节点');
    pointer(handle,'pointermove',100+height*2);const marker=find(d,'[data-list-drop]');check(marker.dataset.to==='2'&&marker.textContent.includes('第 3 位'),'拖动时占位提示更新为目标位置');
    check(!!d.shadowRoot.querySelector('[data-drag="2"].is-drop-target'),'目标行有可见落点高亮');check((d.state.order||defaultOrder).join(',')===defaultOrder.join(','),'松手前不修改已保存顺序');
    pointer(handle,'pointerup',100+height*2);check(d.state.order?.join(',')==='海边散步,城市书店,山间咖啡','松手后按落点提交新顺序');check(!d.shadowRoot.querySelector('[data-list-drop],.is-drop-target'),'结束后移除临时占位与落点');
  });
  await run('reorder','取消拖动恢复原顺序',d=>{
    act(d,'form-reorder-toggle');const row=find(d,'[data-drag="1"]'),handle=row.querySelector('[data-list-drag-handle]'),height=row.getBoundingClientRect().height;
    pointer(handle,'pointerdown',100);pointer(handle,'pointermove',100-height);check(find(d,'[data-list-drop]').dataset.to==='0','向上拖动预览第一位');
    pointer(handle,'pointercancel',100-height);check((d.state.order||defaultOrder).join(',')===defaultOrder.join(','),'取消没有提交预览顺序');check(!d.shadowRoot.querySelector('[data-list-drop]'),'取消清理占位节点');
  });
  await run('reorder','鼠标原生拖放同样显示落点并提交',d=>{
    act(d,'form-reorder-toggle');const transfer=new DataTransfer();let row=find(d,'[data-drag="2"]');
    row.dispatchEvent(new DragEvent('dragstart',{bubbles:true,cancelable:true,dataTransfer:transfer,clientY:150}));check(!!d.shadowRoot.querySelector('[data-list-drop]'),'原生拖拽开始显示占位');
    row=find(d,'[data-drag="0"]');row.dispatchEvent(new DragEvent('dragover',{bubbles:true,cancelable:true,dataTransfer:transfer,clientY:50}));check(find(d,'[data-list-drop]').dataset.to==='0','原生dragover更新目标');
    row.dispatchEvent(new DragEvent('drop',{bubbles:true,cancelable:true,dataTransfer:transfer,clientY:50}));check(d.state.order?.join(',')==='城市书店,山间咖啡,海边散步','原生drop按目标提交顺序');check(!d.shadowRoot.querySelector('[data-list-drop]'),'原生drop清理占位');
  });
  const result={scope:'two-line and reorder browser DOM checks',evidence_boundary:'仅验证摘要、示例内返回、真实占位DOM与派发的Pointer/Drag事件，不声称原生系统手势已集成。',scenarios:scenarios.length,passed_scenarios:scenarios.filter(x=>x.pass).length,checks:checks.length,passed:checks.filter(x=>x.pass).length,failed:scenarios.filter(x=>!x.pass),results:scenarios,assertions:checks};
  window.__listRefinementsAudit=result;return JSON.stringify(result);
})()
