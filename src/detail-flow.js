import {pageJourneys} from './terms-pages.js';
import {getTerm} from './data.js';
import {flowWorkTerms} from './work-terms.js';
import {esc} from './demo-utils.js';

// Pinning is an explicit choice for this browsing session; fresh visits start collapsed.
const state={selected:null,pinned:false,open:false};
let removeOutsideListener;
export const relatedFlows=termId=>pageJourneys.filter(j=>j.steps.some(s=>s.term===termId)||(flowWorkTerms[j.id]||[]).some(([,parent])=>parent===termId));
export const flowHref=(termId,flowId)=>`#/term/${termId}?flow=${encodeURIComponent(flowId)}`;
const flowIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3" y="3" width="4" height="4" rx="1"/><rect x="3" y="10" width="4" height="4" rx="1"/><rect x="3" y="17" width="4" height="4" rx="1"/><path d="M11 5h10M11 12h10M11 19h10M5 7v3m0 4v3"/></svg>';
const pinIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m8 3 8 0-1 6 4 4v2H5v-2l4-4-1-6ZM12 15v7"/></svg>';

export function renderDetailFlow(term,requested){
  const flows=relatedFlows(term.id);
  if(!flows.length)return '';
  const selected=flows.find(j=>j.id===requested)||flows.find(j=>j.id===state.selected)||flows[0];
  state.selected=selected.id;
  if(!state.pinned)state.open=false;
  const index=selected.steps.findIndex(s=>s.term===term.id);
  const progress=index<0?'相关词条':`第 ${index+1} / ${selected.steps.length} 步`;
  return `<nav class="detail-flow ${state.pinned?'is-pinned':''}" aria-label="相关学习流程" data-flow-term="${term.id}" data-expanded="${state.open}"><button type="button" class="detail-flow-toggle" data-flow-toggle aria-controls="detail-flow-panel" aria-expanded="${state.open}" aria-label="学习流程：${esc(selected.name)}，${progress}" title="学习流程 · ${esc(selected.name)}">${flowIcon}</button><div class="detail-flow-panel" id="detail-flow-panel" ${state.open?'':'hidden'}><div class="detail-flow-heading"><div class="detail-flow-title-group"><small class="detail-flow-progress">学习流程 · ${progress}</small>${flows.length>1?`<select class="detail-flow-choice" aria-label="切换学习流程">${flows.map(j=>`<option value="${j.id}" ${j.id===selected.id?'selected':''}>${esc(j.name)}</option>`).join('')}</select>`:`<strong class="detail-flow-name">${esc(selected.name)}</strong>`}</div><button type="button" class="detail-flow-pin" data-flow-pin aria-pressed="${state.pinned}" title="${state.pinned?'取消固定流程':'固定展开流程'}">${pinIcon}<span>${state.pinned?'取消固定流程':'固定展开流程'}</span></button></div><ol class="detail-flow-steps">${selected.steps.map((s,i)=>`<li><a href="${flowHref(s.term,selected.id)}" ${s.term===term.id?'aria-current="step"':''}><span class="flow-step-number" aria-hidden="true">${i+1}</span><span><strong>${esc(s.label)}</strong><small>${esc(getTerm(s.term).name)}</small></span>${s.term===term.id?'<em>当前</em>':''}</a></li>`).join('')}</ol></div></nav>`;
}

export function bindDetailFlow(){
  removeOutsideListener?.();removeOutsideListener=null;
  const nav=document.querySelector('.detail-flow'),main=document.querySelector('#main');
  main.style.removeProperty('--flow-clearance');
  if(!nav)return;
  const panel=nav.querySelector('.detail-flow-panel'),toggle=nav.querySelector('[data-flow-toggle]'),pin=nav.querySelector('[data-flow-pin]');
  let hover=false,suppressed=false;
  const show=open=>{panel.hidden=!open;toggle.setAttribute('aria-expanded',String(open));nav.dataset.expanded=String(open)};
  nav.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!suppressed){hover=true;show(true)}});
  nav.addEventListener('pointerleave',()=>{hover=false;suppressed=false;if(!state.open&&!nav.contains(document.activeElement))show(false)});
  nav.addEventListener('focusout',e=>{if(!nav.contains(e.relatedTarget)&&!state.open&&!hover)show(false)});
  toggle.addEventListener('click',()=>{state.open=panel.hidden;hover=false;suppressed=!state.open;show(state.open)});
  pin.addEventListener('click',()=>{
    state.pinned=!state.pinned;state.open=state.pinned;hover=false;suppressed=!state.pinned;
    nav.classList.toggle('is-pinned',state.pinned);pin.setAttribute('aria-pressed',String(state.pinned));
    pin.querySelector('span').textContent=state.pinned?'取消固定流程':'固定展开流程';pin.title=pin.querySelector('span').textContent;show(state.open);
  });
  nav.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();state.open=false;hover=false;suppressed=true;show(false);toggle.focus()}});
  nav.querySelector('select')?.addEventListener('change',e=>{
    const params=new URLSearchParams(location.hash.split('?')[1]||'');params.set('flow',e.target.value);
    history.replaceState(null,'',`#/term/${nav.dataset.flowTerm}?${params}`);
    const focused=document.activeElement===e.target,open=!panel.hidden;
    nav.outerHTML=renderDetailFlow(getTerm(nav.dataset.flowTerm),e.target.value);bindDetailFlow();
    if(open){const next=document.querySelector('.detail-flow');next.querySelector('.detail-flow-panel').hidden=false;next.querySelector('[data-flow-toggle]').setAttribute('aria-expanded','true');next.dataset.expanded='true'}
    if(focused)document.querySelector('.detail-flow-choice')?.focus({preventScroll:true});
  });
  const outside=e=>{if(!state.pinned&&!nav.contains(e.target)){state.open=false;hover=false;show(false)}};
  document.addEventListener('pointerdown',outside);
  removeOutsideListener=()=>document.removeEventListener('pointerdown',outside);
}
