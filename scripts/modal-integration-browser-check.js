(async()=>{
  const checks=[],scenarios=[];let current;
  const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));
  const check=(ok,label)=>{checks.push({type:current.type,scenario:current.name,check:label,pass:!!ok});if(!ok)throw new Error(label)};
  const find=(d,selector)=>{const el=d.shadowRoot.querySelector(selector);if(!el)throw new Error('缺少入口 '+selector);return el};
  const click=(d,selector)=>{const el=find(d,selector);el.focus({preventScroll:true});el.click();return el};
  const act=(d,action)=>click(d,`[data-act="${action}"]`);
  const edit=(d,key,value)=>{const el=find(d,`[data-bind="${key}"]`);el.focus({preventScroll:true});el.value=value;el.dispatchEvent(new Event('input',{bubbles:true}));return find(d,`[data-bind="${key}"]`)};
  const inertChain=el=>{for(let node=el;node;node=node.parentElement)if(node.inert||node.hasAttribute('inert'))return true;return false};
  const key=(el,value,shift=false)=>{const event=new KeyboardEvent('keydown',{key:value,shiftKey:shift,bubbles:true,cancelable:true});el.dispatchEvent(event);return event};
  const modal=d=>[...d.shadowRoot.querySelectorAll('[role="dialog"],[role="alertdialog"]')].at(-1);
  const activeAction=d=>d.shadowRoot.activeElement?.dataset.act;
  const mount=type=>{const d=document.createElement('app-demo');d.setAttribute('type',type);d.style.cssText='position:fixed;left:-12000px;top:0;width:360px;height:700px;display:block';document.body.append(d);return d};
  const run=async(type,name,fn)=>{current={type,name};const d=mount(type);try{await fn(d);scenarios.push({type,name,pass:true})}catch(error){scenarios.push({type,name,pass:false,error:error.message})}finally{d.remove()}};

  await run('chat','附件模态隔离底部操作，Tab留在面板，关闭恢复',d=>{
    edit(d,'chatMessage','保留这一条消息');act(d,'state-chat-attach');
    const panel=modal(d),send=find(d,'[data-act="state-chat-send"]');check(!!panel,'附件面板已打开');
    check(inertChain(send),'底部发送按钮有实际inert祖先链');
    send.focus({preventScroll:true});check(d.shadowRoot.activeElement!==send,'真实focus不能进入被隔离的底部按钮');
    const controls=[...panel.querySelectorAll('button:not(:disabled),input:not(:disabled),textarea:not(:disabled),select:not(:disabled),[tabindex="0"]')];
    const first=controls[0],last=controls.at(-1);last.focus({preventScroll:true});const forward=key(last,'Tab');
    check(forward.defaultPrevented&&d.shadowRoot.activeElement===first,'面板末项Tab回到首项');
    const backward=key(first,'Tab',true);check(backward.defaultPrevented&&d.shadowRoot.activeElement===last,'面板首项Shift+Tab回到末项');
    key(last,'Escape');check(!modal(d),'Escape关闭附件面板');
    const restored=find(d,'[data-act="state-chat-send"]');check(!inertChain(restored),'关闭后底部发送解除inert');
    check(activeAction(d)==='state-chat-attach','关闭后焦点回到附件入口');
    restored.focus({preventScroll:true});check(d.shadowRoot.activeElement===restored,'关闭后底部操作可以重新聚焦');
    check(find(d,'[data-bind="chatMessage"]').value==='保留这一条消息','关闭附件保留未发送内容');
  });
  for(const [type,trigger] of [['page-checkout','flow-address'],['nav-modal','flow-nav-edit']])await run(type,'页面模态Escape回到自己的入口',d=>{
    act(d,trigger);const panel=modal(d);check(!!panel,'页面模态成功打开');
    const originalName=d.state.pageFlow.navName,stack=d.state.pageFlow.stack.length;
    if(type==='nav-modal')edit(d,'flowNavName','取消后不保存的昵称');
    key(d.shadowRoot.activeElement||panel,'Escape');check(!modal(d)&&!d.state.open,'Escape关闭当前页面模态');
    check(activeAction(d)===trigger,'Escape通过页面模块恢复正确入口焦点');
    check(d.state.pageFlow.stack.length===stack,'关闭模态不改变页面返回历史');
    if(type==='nav-modal')check(d.state.pageFlow.navName===originalName,'Escape取消没有保存编辑内容');
  });
  await run('list','通用详情Escape关闭并回到原条目',d=>{
    click(d,'[data-act="card-detail"][data-label="提醒偏好"]');const panel=modal(d);check(!!panel,'第二条设置项打开通用详情');
    key(panel,'Escape');check(!modal(d)&&!d.state.cardDetail,'Escape清除通用详情状态');
    check(d.shadowRoot.activeElement?.dataset.label==='提醒偏好','通用详情返回原条目而非固定第一条');
  });
  await run('full-modal','无修改Escape关闭并回焦',d=>{
    act(d,'core-open-editor');check(!!modal(d),'全屏编辑已打开');
    key(find(d,'[data-bind="editDraft"]'),'Escape');check(!modal(d),'没有修改时Escape直接关闭');
    check(activeAction(d)==='core-open-editor','无修改关闭后焦点回到全屏编辑入口');
  });
  await run('full-modal','输入中Escape确认把焦点移到最上层面板',d=>{
    act(d,'core-open-editor');const input=edit(d,'editDraft','输入到一半，先确认是否离开');input.focus({preventScroll:true});key(input,'Escape');
    const confirm=modal(d),active=d.shadowRoot.activeElement;
    check(confirm?.getAttribute('role')==='alertdialog','从编辑输入按Escape打开未保存确认');
    check(active&&(active===confirm||confirm.contains(active))&&!inertChain(active),'新确认面板出现后焦点进入可交互的最上层');
    act(d,'core-continue-edit');check(find(d,'[data-bind="editDraft"]').value==='输入到一半，先确认是否离开','继续编辑保留输入内容');
    check(d.shadowRoot.activeElement&&!inertChain(d.shadowRoot.activeElement),'返回编辑后焦点不留在被销毁或隔离节点');
  });
  await run('full-modal','完成保存后回到入口',d=>{
    act(d,'core-open-editor');edit(d,'editDraft','已经完成的一段记录');act(d,'core-save-editor');
    check(!modal(d)&&d.state.savedDraft==='已经完成的一段记录','完成后保存用户实际输入并关闭');
    check(activeAction(d)==='core-open-editor','保存后焦点回到全屏编辑入口');
  });
  await run('full-modal','放弃修改关闭两层面板并回焦',d=>{
    act(d,'core-open-editor');edit(d,'editDraft','这次不会保存的内容');act(d,'core-close-editor');
    check(modal(d)?.getAttribute('role')==='alertdialog','未保存关闭先显示确认框');
    act(d,'core-discard');check(!modal(d)&&!d.state.confirmDiscard&&!d.state.editDraft,'放弃后关闭编辑与确认，清除未保存修改');
    check(activeAction(d)==='core-open-editor','放弃后焦点回到全屏编辑入口');
  });
  await run('menu','同一模态按钮触发重绘后焦点仍在新按钮',d=>{
    act(d,'open');act(d,'favorite');const button=find(d,'[data-act="favorite"]');
    check(!!modal(d),'收藏操作后操作面板仍打开');
    check(d.shadowRoot.activeElement===button,'同一模态重绘后恢复按钮焦点');
    check(!inertChain(button),'恢复的按钮位于可交互面板内');
  });
  await run('bottom-picker','同一模态选择输入重绘后保持输入焦点',d=>{
    act(d,'open');click(d,'[data-choice="selected"][value="1"]');const selected=find(d,'[data-choice="selected"][value="1"]');
    check(selected.checked&&d.state.selected===1,'选择输入正确更新');
    check(d.shadowRoot.activeElement===selected,'选择输入重绘后焦点仍在对应新输入');
    key(selected,'Escape');check(!modal(d)&&activeAction(d)==='open','取消选择面板后恢复入口焦点');
  });
  await run('nav-modal','异步提示移除重绘后保留编辑输入与光标',async d=>{
    act(d,'flow-nav-edit');edit(d,'flowNavName','');act(d,'flow-save-nav-name');check(!!modal(d)&&!!d.shadowRoot.querySelector('.floating-note'),'空昵称触发面板内校验提示');
    check(!inertChain(find(d,'.floating-note')),'模态内错误反馈的live-region没有被inert隐藏');
    const input=edit(d,'flowNavName','继续编辑中的昵称');input.setSelectionRange(2,2);
    await pause(2550);const after=find(d,'[data-bind="flowNavName"]');
    check(!d.shadowRoot.querySelector('.floating-note')&&!!modal(d),'提示计时结束发生同一模态重绘');
    check(d.shadowRoot.activeElement===after&&after.value==='继续编辑中的昵称','重绘保留焦点与实际输入');
    check(after.selectionStart===2&&after.selectionEnd===2,'重绘保留编辑光标位置');
  });
  const result={scope:'modal integration browser DOM, inert and keyboard checks',evidence_boundary:'通过实际DOM的inert祖先链、原生focus结果及Tab循环验证隔离；没有用程序click冒充真实指针阻拦。键盘事件为派发的本地演示事件，不代表VoiceOver/TalkBack真机验收。',scenarios:scenarios.length,passed_scenarios:scenarios.filter(x=>x.pass).length,checks:checks.length,passed:checks.filter(x=>x.pass).length,failed:scenarios.filter(x=>!x.pass),results:scenarios,assertions:checks};
  window.__modalIntegrationAudit=result;return JSON.stringify(result);
})()
