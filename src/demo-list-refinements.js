import {esc,btn,art} from './demo-utils.js';
const defaults=['山间咖啡','海边散步','城市书店'];
const messages=[
  {name:'阿宁',summary:'这个周末，我们去海边散步，再找一家可以坐很久的咖啡店，好不好？顺便把上次没走完的那条小路也走完。'},
  {name:'北北',summary:'把喜欢的地方留在周末。下次出发前，记得看看天气，再带一瓶饮水。'},
  {name:'小林',summary:'城市书店新开了一个安静的阅读角，我们可以午后在那里碰面。'}
];
const styles=`<style>.list-two-summary{overflow:hidden;white-space:nowrap;text-overflow:ellipsis;max-width:100%;margin:4px 0 0;font-size:11px;color:var(--muted)}.list-full-summary{white-space:normal;overflow-wrap:anywhere;line-height:1.9;font-size:14px}.list-reorder-row{position:relative;transition:background .12s;gap:6px}.list-reorder-row .grow{font-size:12px}.list-reorder-row .btn{padding:4px 7px;min-height:30px;font-size:10px}.list-reorder-row.is-dragging{opacity:.45;background:var(--soft);z-index:2}.list-reorder-row.is-drop-target{outline:2px solid var(--accent);outline-offset:-2px}.list-drop-marker{min-height:38px;display:flex;align-items:center;padding:8px;border:2px dashed var(--accent);background:var(--soft);color:var(--accent);font-size:11px}.list-reorder-handle{touch-action:none;cursor:grab;user-select:none;min-width:24px;min-height:36px;display:grid;place-items:center;font-size:20px;color:var(--muted)}.list-reorder-handle:active{cursor:grabbing}</style>`;
const output=html=>({html:styles+html,caption:'本地列表交互示例。拖动、取消或返回不会向外部服务写入内容。'});
function twoLineView(s){
  if(s.listDetailIndex!=null){const m=messages[s.listDetailIndex];return output(`${btn('‹ 返回消息列表','list-detail-back','text')}<h2 class="heading" tabindex="-1">${m.name}的消息</h2>${art('blue')}<p class="list-full-summary">${esc(m.summary)}</p>`)}
  return output(`<div class="group">${messages.map((m,index)=>`<button class="row" data-act="list-detail-open" data-index="${index}"><span class="grow"><strong>${m.name}</strong><p class="list-two-summary">${esc(m.summary)}</p></span><span class="end">›</span></button>`).join('')}</div><p class="hint">列表里摘要只占一行；轻点后在详情里阅读完整内容。</p>`);
}
function reorderView(s){
  const order=s.order||defaults,editing=!!s.formReorderEditing;
  return output(`<div class="spaced"><strong style="font-size:15px">我的收藏顺序</strong>${btn(editing?'完成':'编辑顺序','form-reorder-toggle','text')}</div><div class="group list-reorder-list" style="margin-top:10px">${order.map((name,index)=>`<div class="row form-reorder-row list-reorder-row" ${editing?`draggable="true" data-drag="${index}"`:''}>${editing?`<span class="drag-handle list-reorder-handle" data-list-drag-handle data-gesture="reorder" aria-hidden="true">⠿</span>`:`<span class="small">${index+1}</span>`}<span class="grow">${esc(name)}</span>${editing?btn('上移','move-up','text',`data-index="${index}" aria-label="上移${esc(name)}" ${index===0?'disabled':''}`)+btn('下移','form-reorder-down','text',`data-index="${index}" aria-label="下移${esc(name)}" ${index===order.length-1?'disabled':''}`):''}</div>`).join('')}</div><p class="hint">${editing?'拖动手柄时显示虚线占位与目标位置；松手后才保存新顺序。也可使用上移、下移。':'先点编辑，再调整顺序。'}</p><p class="small" aria-live="polite">当前顺序：${order.map(esc).join(' → ')}</p>`);
}
export function installListRefinements(views){Object.assign(views,{'two-line':twoLineView,reorder:reorderView})}
export function handleListAction(host,action,el){
  const s=host.state;
  if(action==='list-detail-open'){host.listDetailScroll=host.shadowRoot.querySelector('.screen')?.scrollTop||0;s.listDetailIndex=Number(el.dataset.index);host.nextScrollTop=0;host.render();host.shadowRoot.querySelector('h2')?.focus?.({preventScroll:true});return true}
  if(action==='list-detail-back'){const selected=s.listDetailIndex;s.listDetailIndex=null;host.nextScrollTop=host.listDetailScroll||0;host.render();host.shadowRoot.querySelector(`[data-act="list-detail-open"][data-index="${selected}"]`)?.focus?.({preventScroll:true});return true}
  return false;
}
export function moveListItem(items,from,to){const order=[...items];const [item]=order.splice(from,1);order.splice(to,0,item);return order}
function preview(host,to){
  const drag=host.listDrag,root=host.shadowRoot;if(!drag)return;
  drag.to=Math.max(0,Math.min(drag.order.length-1,to));
  const rows=[...root.querySelectorAll('.list-reorder-list [data-drag]')];
  rows.forEach((row,index)=>row.classList.toggle('is-drop-target',index===drag.to&&index!==drag.from));
  rows[drag.from]?.classList.add('is-dragging');
  let marker=root.querySelector('[data-list-drop]');if(!marker){marker=document.createElement('div');marker.className='list-drop-marker';marker.setAttribute('data-list-drop','');marker.setAttribute('role','status');marker.setAttribute('aria-live','polite')}
  marker.dataset.to=String(drag.to);marker.textContent=`放到第 ${drag.to+1} 位 · ${drag.order[drag.from]}`;
  const target=rows[drag.to];if(drag.to>drag.from)target.after(marker);else target.before(marker);
}
function begin(host,row,kind,event){
  const order=host.state.order||defaults,from=Number(row.dataset.drag);
  host.listDrag={kind,from,to:from,order:[...order],startY:event.clientY||0,height:row.getBoundingClientRect().height||44};
  preview(host,from);
}
function finish(host,commit){const drag=host.listDrag;if(!drag)return;if(commit)host.state.order=moveListItem(drag.order,drag.from,drag.to);host.listDrag=null;host.render()}
export function handleListPointer(host,phase,event){
  const handle=event.target.closest?.('[data-list-drag-handle]'),drag=host.listDrag;
  if(!handle&&drag?.kind!=='pointer')return false;
  if(phase==='pointerdown'){
    if(!host.state.formReorderEditing||!handle)return false;
    event.preventDefault?.();begin(host,handle.closest('[data-drag]'),'pointer',event);try{handle.setPointerCapture(event.pointerId)}catch{}
  }else if(drag?.kind==='pointer'){
    event.preventDefault?.();
    if(phase==='pointermove'){const dy=event.clientY-drag.startY;preview(host,drag.from+Math.round(dy/drag.height));const row=host.shadowRoot.querySelector(`[data-drag="${drag.from}"]`);if(row)row.style.transform=`translateY(${dy}px)`}
    else if(phase==='pointerup')finish(host,true);
    else if(phase==='pointercancel')finish(host,false);
  }
  return true;
}
export function handleListDrag(host,phase,event){
  const row=event.target.closest?.('.list-reorder-list [data-drag]'),drag=host.listDrag;
  if(phase==='dragstart'){
    if(!row||!host.state.formReorderEditing)return false;
    begin(host,row,'native',event);event.dataTransfer?.setData('text/plain',row.dataset.drag);if(event.dataTransfer)event.dataTransfer.effectAllowed='move';return true;
  }
  if(drag?.kind!=='native')return false;
  if(phase==='dragover'){event.preventDefault();if(row)preview(host,Number(row.dataset.drag));return true}
  if(phase==='drop'){event.preventDefault();if(row)preview(host,Number(row.dataset.drag));finish(host,true);return true}
  if(phase==='dragend'){finish(host,false);return true}
  return false;
}
