import {installPatternRefinements,handlePatternAction,handlePatternInput,handlePatternScroll} from './demo-pattern-refinements.js';
import {installListRefinements,handleListAction,handleListPointer,handleListDrag} from './demo-list-refinements.js';
import {installFeedRefinements,handleFeedAction,handleFeedPointer,handleFeedScroll} from './demo-feed-refinements.js';
import {installMiscRefinements,handleMiscAction,handleMiscInput,handleMiscPointer} from './demo-misc-refinements.js';
import { demoStyles } from './demo-styles.js';
import { views } from './demo-views.js';
import { esc } from './demo-utils.js';
import {installFormRefinements,handleFormAction,handleFormInput} from './demo-form-refinements.js';
import {installStateRefinements,handleStateAction,handleStateInput,handleStateScroll} from './demo-state-refinements.js';
import {installPageExamples,handlePageAction} from './page-examples.js';
import {coreStyles} from './demo-core-styles.js';
import {installCoreRefinements,handleCoreAction,handleCoreSet,handleCoreScroll,afterCoreRender,handleCoreGesture} from './demo-core-refinements.js';
import {installMediaRefinements,handleMediaAction,handleMediaPointer} from './demo-media-refinements.js';
installCoreRefinements(views);
installMediaRefinements(views);
installPageExamples(views);
installStateRefinements(views);
installFormRefinements(views);
installFeedRefinements(views);
installMiscRefinements(views);
installListRefinements(views);
installPatternRefinements(views);
export { views };
const numberOrString=v=>v==='true'?true:v==='false'?false:v!==''&&!Number.isNaN(Number(v))?Number(v):v;
class AppDemo extends HTMLElement {
  static observedAttributes=['type','platform'];
  constructor(){super();this.attachShadow({mode:'open'});this.state={};this.timers=new Set();this.pointers=new Map();}
  connectedCallback(){
    if(this.ready)return;this.ready=true;this.init();if(this.eventsBound)return;this.eventsBound=true;
    this.shadowRoot.addEventListener('click',e=>this.click(e));
    this.shadowRoot.addEventListener('input',e=>this.input(e));
    this.shadowRoot.addEventListener('change',e=>{if(e.target.matches('select,[data-choice],[data-multi]'))this.input(e)});
    this.shadowRoot.addEventListener('pointerdown',e=>this.pointerDown(e));
    this.shadowRoot.addEventListener('pointerup',e=>this.pointerUp(e));
    this.shadowRoot.addEventListener('pointercancel',e=>{handleListPointer(this,'pointercancel',e);handleFeedPointer(this,'pointercancel',e);handleMiscPointer(this,'pointercancel',e);handleMediaPointer(this,'pointercancel',e);this.pointers.clear();clearTimeout(this.longTimer)});
    this.shadowRoot.addEventListener('pointermove',e=>this.pointerMove(e));
    this.shadowRoot.addEventListener('dblclick',e=>{if(e.target.closest('[data-gesture="zoom"]')){this.state.zoom=(this.state.zoom||1)>1?1:2;this.render()}});
    this.shadowRoot.addEventListener('dragstart',e=>{if(handleListDrag(this,'dragstart',e))return;const row=e.target.closest('[data-drag]');if(row){this.dragIndex=+row.dataset.drag;e.dataTransfer?.setData('text/plain',row.dataset.drag)}});
    this.shadowRoot.addEventListener('dragover',e=>{if(handleListDrag(this,'dragover',e))return;if(e.target.closest('[data-drag]'))e.preventDefault()});
    this.shadowRoot.addEventListener('drop',e=>{if(handleListDrag(this,'drop',e))return;const row=e.target.closest('[data-drag]');if(row&&this.dragIndex!=null){e.preventDefault();const order=[...(this.state.order||['山间咖啡','海边散步','城市书店'])];const [item]=order.splice(this.dragIndex,1);order.splice(+row.dataset.drag,0,item);this.state.order=order;this.render()}});
    this.shadowRoot.addEventListener('dragend',e=>handleListDrag(this,'dragend',e));
    this.shadowRoot.addEventListener('keydown',e=>this.keydown(e));
    this.shadowRoot.addEventListener('scroll',e=>{if(handlePatternScroll(this,e)||handleFeedScroll(this,e)||handleStateScroll(this,e)||handleCoreScroll(this,e))return;const el=e.target;if(!el.classList?.contains('screen'))return;if(this.type==='infinite'&&!this.state.more&&!this.state.loading&&el.scrollTop+el.clientHeight>=el.scrollHeight-20){this.state.loading=true;this.render();this.later(()=>{this.state.loading=false;this.state.more=true;this.render()},400)}if(this.type==='anchors'){let active=0;for(const section of el.querySelectorAll('[id^="anchor-"]'))if(section.offsetTop-el.scrollTop<100)active=+section.id.split('-')[1];this.state.anchor=active;el.querySelectorAll('[role="tab"]').forEach((t,i)=>{t.classList.toggle('active',i===active);t.setAttribute('aria-selected',i===active)})}},true);
  }
  disconnectedCallback(){this.clearTimers();clearTimeout(this.longTimer);this.ready=false;}
  attributeChangedCallback(){if(this.ready)this.init()}
  init(){this.clearTimers();this.state={page:['backstack','edge-back','deep-link'].includes(this.type)?true:false};if(this.type==='draft')try{this.state.draft=localStorage.getItem('wj-demo-draft-draft')||'';this.state.restored=!!this.state.draft}catch{}if(this.hasAttribute('opened'))this.state.open=true;this.render();}
  get type(){return this.getAttribute('type')||'sheet'}
  clearTimers(){this.timers.forEach(clearTimeout);this.timers.clear()}
  later(fn,ms){const id=setTimeout(()=>{this.timers.delete(id);if(this.isConnected)fn()},ms);this.timers.add(id);return id}
  render(preserve=false){
    const active=this.shadowRoot.activeElement;
    const preserveInput=preserve||!!active?.closest?.('[role="dialog"],[role="alertdialog"]');
    const controlFocus=active?.matches?.('[data-act],[data-set]')?{...active.dataset}:null;
    const focus=preserveInput&&active?.matches?.('input,textarea,select')?{key:active.dataset.bind,choice:active.dataset.choice,multi:active.dataset.multi,value:active.value,start:active.selectionStart,end:active.selectionEnd}:null;
    const scroll=this.nextScrollTop??this.shadowRoot.querySelector('.screen')?.scrollTop??0;this.nextScrollTop=undefined;
    const output=views[this.type]?.(this.state)||{html:'<p>示例暂不可用。</p>',caption:''};
    if(this.type.startsWith('page-')||this.type.startsWith('nav-'))output.header=false;
    const title=this.getAttribute('label')||'周末 · 出去走走';
    const detail=this.state.cardDetail?`<div class="scrim" style="align-items:stretch;background:var(--surface)"><section class="sheet" role="dialog" aria-label="示例详情" style="border-radius:0"><button class="btn text" data-act="close-detail">‹ 返回列表</button><h3>${esc(this.state.cardDetail)}</h3><div class="art blue" role="img" aria-label="示例风景"></div><p class="hint">一段不赶时间的周末。返回后，原来的列表仍在。</p></section></div>`:'';
    this.shadowRoot.innerHTML=`<style>${demoStyles}${coreStyles}</style><div class="demo-root ${output.rootClass||''} ${this.getAttribute('platform')==='android'?'android':''} ${this.state.dark?'dark':''}"><div class="status" aria-hidden="true"><span>9:41</span><span class="signal">▮▮ ▰</span></div>${output.header===false?'':`<div class="top"><strong>${esc(title)}</strong><span class="small">APP 示例</span></div>`}<div class="screen ${output.screenClass||''}" data-app-scroll>${output.html}</div>${output.bottom?`<div class="demo-bottom">${output.bottom}</div>`:''}${output.floating?`<div class="demo-float">${output.floating}</div>`:''}<div class="caption">${esc(output.caption)}</div><div class="home" aria-hidden="true"></div>${detail}${this.state.notice?`<div class="floating-note" role="status">${esc(this.state.notice)}</div>`:''}</div>`;
    this.shadowRoot.querySelector('.screen').scrollTop=scroll;afterCoreRender(this);
    const modal=[...this.shadowRoot.querySelectorAll('[role="dialog"],[role="alertdialog"]')].at(-1);if(modal&&this.type!=='standard-sheet'){
      for(const child of this.shadowRoot.querySelector('.demo-root').children)if(!child.contains(modal)&&!child.matches('[role="status"]'))child.inert=true;
      for(const child of this.shadowRoot.querySelector('.screen').children)if(!child.contains(modal))child.inert=true;
      const label=modal.getAttribute('aria-label')||'dialog';
      if(!focus){const sameControl=label===this.modalLabel&&controlFocus?[...modal.querySelectorAll('[data-act],[data-set]')].find(el=>Object.entries(controlFocus).every(([k,v])=>el.dataset[k]===v)):null;modal.tabIndex=-1;(sameControl||modal).focus({preventScroll:true})}
      this.modalLabel=label;
    }else this.modalLabel=null;
    if(this.slideFrom!=null&&this.type==='sliding-tabs'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const line=this.shadowRoot.querySelector('.sliding-line');if(line)line.animate([{transform:`translateX(${(this.slideFrom-(this.state.tab||0))*100}%)`},{transform:'translateX(0)'}],{duration:180,easing:'ease-out'});this.slideFrom=null;}
    if(focus){const scope=modal&&this.type!=='standard-sheet'?modal:this.shadowRoot;const el=[...scope.querySelectorAll('input,textarea,select')].find(x=>!x.closest('[inert]')&&(focus.key?x.dataset.bind===focus.key:focus.choice?x.dataset.choice===focus.choice&&x.value===focus.value:focus.multi?x.dataset.multi===focus.multi&&x.value===focus.value:false));if(el){el.focus({preventScroll:true});try{el.setSelectionRange(focus.start,focus.end)}catch{}}else if(modal){modal.tabIndex=-1;modal.focus({preventScroll:true})}}
  }
  notify(text='已完成本地演示操作'){this.state.notice=text;this.render();this.later(()=>{delete this.state.notice;this.render()},2400)}
  open(){this.state.initialSelected=this.state.selected??0;this.state.initialFilters=[...(this.state.appliedFilters||[])];if(this.type==='filter')this.state.filters=[...(this.state.appliedFilters||[])];this.state.open=true;this.returnFocus=this.shadowRoot.activeElement?.dataset.act;this.render();const panel=this.shadowRoot.querySelector('[role="dialog"]');if(panel){panel.tabIndex=-1;panel.focus({preventScroll:true})}}
  close(){if(this.state.cardDetail){const label=this.state.cardDetail;this.state.cardDetail=null;this.render();const trigger=[...this.shadowRoot.querySelectorAll('[data-act="card-detail"],[data-act="state-place-detail"]')].find(x=>x.dataset.label===label)||this.shadowRoot.querySelector('[data-act="core-create"]');trigger?.focus({preventScroll:true});return;}if(this.state.open&&this.state.pageFlow?.modal){handlePageAction(this,'flow-close-modal',{});return;}if(handleFeedAction(this,'close')||handleMediaAction(this,'close'))return;if(['full-modal','unsaved'].includes(this.type)){handleCoreAction(this,'core-close-editor',{});return;}this.state.open=false;if(['sheet','bottom-picker'].includes(this.type))this.state.selected=this.state.initialSelected??0;if(this.type==='filter')this.state.filters=[...(this.state.initialFilters||[])];this.render();this.shadowRoot.querySelector(`[data-act="${this.returnFocus||'open'}"]`)?.focus({preventScroll:true})}
  input(e){
    const el=e.target,s=this.state;
    if(handlePatternInput(this,e)||handleMiscInput(this,e)||handleFormInput(this,e)||handleStateInput(this,e))return;
    if(el.dataset.choice){s[el.dataset.choice]=+el.value;this.render(true);return}
    if(el.dataset.multi){const key=el.dataset.multi;const selected=new Set(s[key]||[]);el.checked?selected.add(+el.value):selected.delete(+el.value);s[key]=[...selected];this.render(true);return}
    if(!el.dataset.bind)return;
    let value=el.type==='checkbox'?el.checked:['range','number'].includes(el.type)?Number(el.value):el.value;
    if(el.dataset.bind==='low')value=Math.min(value,s.high??400);
    if(el.dataset.bind==='high')value=Math.max(value,s.low??100);
    if(el.type==='number')value=Math.max(Number(el.min||0),Math.min(Number(el.max||100),value));
    s[el.dataset.bind]=value;
    if(el.dataset.persist){clearTimeout(this.draftTimer);this.draftTimer=this.later(()=>{try{localStorage.setItem('wj-demo-draft-'+this.type,s.draft||'')}catch{}},400)}
    if(el.hasAttribute('data-live')||el.tagName==='SELECT')this.render(true);
  }
  async click(e){
    if(this.state.open&&['pull-menu','popover'].includes(this.type)&&!e.target.closest('.core-menu-anchor')){this.close();return;}
    const el=e.target.closest('[data-act],[data-set],[data-count],[data-multi-button]');
    if(!el){if(e.target.matches('[data-dismiss]'))this.close();return}
    if(el.disabled)return;
    const s=this.state;
    if(el.dataset.set){const [key,...rest]=el.dataset.set.split(':');if(handleCoreSet(this,key,rest.join(':')))return;if(key==='filter'&&['backstack','edge-back'].includes(this.type))this.listScroll=0;if(key==='tab')this.slideFrom=s.tab||0;s[key]=numberOrString(rest.join(':'));if(key==='permission'){s.open=false;this.notify('已记录模拟选择：'+s.permission);return}if(key==='anchor'){this.render();this.shadowRoot.querySelector('#anchor-'+s.anchor)?.scrollIntoView({behavior:'smooth',block:'nearest'});return}this.render();return}
    if(el.dataset.count){const [key,delta,min,max]=el.dataset.count.split(':').map((x,i)=>i?Number(x):x);s[key]=Math.max(min,Math.min(max,(s[key]??min)+delta));this.render();return}
    if(el.dataset.multiButton){const [key,val]=el.dataset.multiButton.split(':');const selected=new Set(s[key]||[]);selected.has(+val)?selected.delete(+val):selected.add(+val);s[key]=[...selected];this.render();return}
    const action=el.dataset.act;
    if(handlePatternAction(this,action,el)||handleListAction(this,action,el)||handleFeedAction(this,action,el)||handleMiscAction(this,action,el)||handleFormAction(this,action,el)||handleStateAction(this,action,el)||handlePageAction(this,action,el)||handleMediaAction(this,action,el)||handleCoreAction(this,action,el))return;
    const toggles=['visible','expanded','device','wide','large','dark','reduced','online','high','keyboard','dismissed','done','playing','reply','bold'];
    if(toggles.includes(action)){s[action]=!s[action];this.render();return}
    switch(action){
      case 'open':this.open();return;
      case 'close':this.close();return;
      case 'detail':s.page=true;break;
      case 'back':s.page=false;break;
      case 'back-demo':this.notify('已返回上一级（演示）');return;
      case 'card-detail':s.cardDetail=el.dataset.label;break;
      case 'close-detail':this.close();return;
      case 'favorite':s.saved=!s.saved;this.notify(s.saved?'已加入本地示例收藏':'已取消示例收藏');return;
      case 'notify':this.notify();return;
      case 'menu-choice':s.open=false;this.notify('已选择：'+el.dataset.label);return;
      case 'index':this.notify('已定位到 '+el.dataset.label+' 分组（演示）');return;
      case 'reveal':s.revealed=!s.revealed;break;
      case 'delete':s.deleted=true;s.revealed=false;s.undoExpired=false;if(this.type==='snackbar')this.later(()=>{if(s.deleted){s.undoExpired=true;this.render()}},5000);break;
      case 'undo':s.deleted=false;s.undoExpired=false;break;
      case 'move-up':{const order=[...(s.order||['山间咖啡','海边散步','城市书店'])];const i=+el.dataset.index;if(i>0)[order[i],order[i-1]]=[order[i-1],order[i]];s.order=order;break;}
      case 'clear-search':s.query='';break;
      case 'onboarding-next':if(s.tab===2){this.notify('引导已完成，欢迎开始体验');return}s.tab=(s.tab||0)+1;break;
      case 'skip':this.notify('已跳过介绍，可直接开始体验');return;
      case 'previous-step':s.step=Math.max(0,(s.step||0)-1);break;
      case 'next-step':if(s.step===1&&!s.contact?.trim()){this.notify('请先填写联系人，再继续下一步');return}if(s.step===2){this.notify('三步预约流程演示已完成');return}s.step=(s.step||0)+1;break;
      case 'accordion':s.expandedIndex=s.expandedIndex===+el.dataset.index?null:+el.dataset.index;break;
      case 'hierarchy':if(s.level===2){this.notify('已选择：'+el.dataset.label);return}s.level=(s.level||0)+1;break;
      case 'level-back':s.level=Math.max(0,(s.level||0)-1);break;
      case 'confirm-delete':this.open();return;
      case 'confirm-delete-final':s.open=false;this.notify('示例收藏已删除，重置可恢复');return;
      case 'load-button':if(s.loading)return;s.loading=true;s.done=false;this.later(()=>{s.loading=false;s.done=true;this.render()},1000);break;
      case 'submit-text':this.notify('已保存输入的演示值');return;
      case 'send-code':s.countdown=30;this.notify('演示验证码：123456。不会发送短信。');this.countdown();return;
      case 'verify-code':this.notify(s.code==='123456'?'演示验证通过':'验证码不匹配，演示值为 123456');return;
      case 'validate':s.error=!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.email||'');if(!s.error){this.notify('邮箱格式检查通过（本地）');return}break;
      case 'edit':s.nickname=s.savedName||'周末旅人';s.editing=true;break;
      case 'save-edit':if(!s.nickname?.trim()){this.notify('昵称不能为空');return}s.savedName=s.nickname;s.editing=false;break;
      case 'cancel-edit':s.editing=false;s.nickname=s.savedName;break;
      case 'mention':s.text=(s.text||'').replace(/@[^\s]*$/, '@'+el.dataset.label+' ');break;
      case 'clear-filters':s.filters=[];break;
      case 'apply-filters':s.appliedFilters=[...(s.filters||[])];s.open=false;break;
      case 'clear-checks':s.checked=[];break;
      case 'date':s.day=+el.dataset.day;break;
      case 'date-range':{const day=+el.dataset.day;if(!s.day||s.end){s.day=day;s.end=null}else if(day<s.day){s.end=s.day;s.day=day}else s.end=day;break;}
      case 'gallery':s.open=true;s.photo=+el.dataset.index;break;
      case 'capture':s.captured=!s.captured;break;
      case 'upload':s.failed=false;this.progress();return;
      case 'fail-upload':this.clearTimers();s.running=false;s.failed=true;break;
      case 'record':s.recording=!s.recording;if(s.recording){s.seconds=0;s.recorded=false;this.recordTick()}else s.recorded=true;break;
      case 'cancel-record':s.recording=false;s.recorded=false;s.seconds=0;break;
      case 'refresh':if(s.loading)return;s.loading=true;this.later(()=>{s.loading=false;s.updated=true;this.render()},850);break;
      case 'confirm-overlay':s.open=false;s.initialSelected=s.selected;s.done=true;break;
      case 'save-modal':s.open=false;this.notify('已保存本次演示输入');return;
      case 'read-messages':s.read=true;break;
      case 'toast':try{await navigator.clipboard.writeText('山间咖啡');this.notify('已复制：山间咖啡')}catch{this.notify('复制未获允许，可手动复制：山间咖啡')}return;
      case 'check-contact':s.done=!!s.contact?.trim();break;
      case 'progress':this.progress();return;
      case 'cancel-task':this.clearTimers();s.running=false;s.canceled=true;break;
      case 'more':s.loading=true;this.later(()=>{s.loading=false;s.more=true;this.render()},500);break;
      case 'complete':s.done=true;break;
      case 'copy-id':try{await navigator.clipboard.writeText('WJ20261206001');this.notify('已复制示例预约编号')}catch{this.notify('示例编号：WJ20261206001')}return;
      case 'checkout':s.done=true;this.notify('仅完成本地结算演示，未生成订单或支付');return;
      case 'play':s.playing=!s.playing;if(s.playing)this.playTick();break;
      case 'send-comment':if(!s.comment?.trim()){this.notify('请先输入评论');return}s.lastComment=s.comment;s.comment='';s.sent=true;break;
      case 'locate':s.address='山间咖啡 · 示例位置';this.notify('已选择模拟坐标，不读取设备位置');return;
      case 'foreground':s.background=!s.background;if(!s.background)s.updated=true;break;
      case 'handoff':s.external=!s.external;if(!s.external)s.returned=true;break;
      case 'save-draft':this.writeDraft();return;
      case 'restore-draft':try{s.draft=localStorage.getItem('wj-demo-draft-'+this.type)||'';s.restored=true}catch{this.notify('当前浏览器不允许保存本地草稿');return}break;
      case 'clear-draft':try{localStorage.removeItem('wj-demo-draft-'+this.type)}catch{}s.draft='';s.restored=false;break;
      case 'send-chat':if(!s.message?.trim()){this.notify('请输入消息');return}s.messages=[...(s.messages||[]),s.message];s.message='';break;
      case 'copy-message':try{await navigator.clipboard.writeText('可以先把出行时间选好，再查看附近适合慢慢走的路线。');this.notify('已复制示例回答')}catch{this.notify('复制失败，可手动选取示例文字')}return;
      case 'stream':s.streamText='';s.streaming=true;s.stopped=false;this.streamTick(0);break;
      case 'stop-stream':s.streaming=false;s.stopped=true;break;
      case 'suggestion':s.messages=[...(s.messages||[]),el.dataset.label];break;
      case 'regenerate':s.loading=true;this.later(()=>{s.loading=false;s.answer=s.answer?'也可以先看看天气，再决定步行或室内活动。':'找一家附近的咖啡店，从一杯咖啡开始这段周末。';this.render()},700);break;
      case 'confirm-ai':s.done=true;this.notify('已确认本地示例，未写入系统日历');return;
      case 'cancel-ai':this.notify('已取消，没有执行外部操作');return;
      case 'read-label':s.readLabel=true;break;
      case 'clear-name':s.name='';break;
      case 'preview-rich':s.preview=true;break;
      case 'validate-amount':s.amountResult=/^\d+(\.\d{1,2})?$/.test(s.amount||'')?'示例金额格式有效：'+(s.currency||'CNY')+' '+Number(s.amount).toFixed(2):'请输入最多两位小数的非负金额，例如 128.50';break;
      case 'remove-chip':{const i=['阿宁','小林','北北'].indexOf(el.dataset.label);s.removed=[...(s.removed||[]),i];break;}
      case 'restore-chips':s.removed=[];break;
      case 'read-notice':s.read=true;break;
      case 'haptic':s.hapticResult=s.haptic?'示意：视觉确认，并计划触发轻量触觉。未调用硬件。':'示意：仅用视觉确认，触觉偏好已关闭。';break;
      case 'tool-query':s.running=true;s.done=false;this.later(()=>{s.running=false;s.done=true;this.render()},600);break;
      default:this.notify('本地演示状态已更新');return;
    }
    this.render();
  }
  writeDraft(){try{localStorage.setItem('wj-demo-draft-'+this.type,this.state.draft||'');this.notify('草稿已保存在当前浏览器')}catch{this.notify('保存失败，当前浏览器不允许本地存储')}}
  progress(){this.clearTimers();const s=this.state;s.progress=0;s.running=true;s.canceled=false;const tick=()=>{if(!s.running)return;s.progress=Math.min(100,s.progress+10);s.running=s.progress<100;this.render();if(s.running)this.later(tick,160)};this.render();this.later(tick,160)}
  countdown(){this.later(()=>{if(this.state.countdown>0){this.state.countdown--;this.render(true);this.countdown()}},1000)}
  recordTick(){this.later(()=>{if(this.state.recording){this.state.seconds++;this.render();this.recordTick()}},1000)}
  playTick(){this.later(()=>{if(this.state.playing){this.state.position=((this.state.position||0)+1)%4;this.render();this.playTick()}},1300)}
  streamTick(i){const text='可以先选好出行时间，再看看附近适合慢慢走的地方。';this.later(()=>{if(!this.state.streaming)return;this.state.streamText=text.slice(0,i+1);if(i>=text.length-1)this.state.streaming=false;this.render();if(this.state.streaming)this.streamTick(i+1)},80)}
  pointerDown(e){if(handleListPointer(this,'pointerdown',e)||handleFeedPointer(this,'pointerdown',e)||handleMiscPointer(this,'pointerdown',e)||handleMediaPointer(this,'pointerdown',e))return;const zone=e.target.closest('[data-gesture]');if(!zone)return;this.start={x:e.clientX,y:e.clientY,mode:zone.dataset.gesture,target:zone,panX:this.state.panX||0,panY:this.state.panY||0,index:+(zone.closest('[data-drag]')?.dataset.drag||0)};this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(zone.dataset.gesture==='reorder')try{zone.setPointerCapture(e.pointerId)}catch{}if(zone.dataset.gesture==='long-press'){this.longTimer=setTimeout(()=>{this.longFired=true;this.open()},500)}if(this.pointers.size===2){const p=[...this.pointers.values()];this.pinchStart=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y);this.pinchZoom=this.state.zoom||1}}
  pointerMove(e){if(handleListPointer(this,'pointermove',e)||handleFeedPointer(this,'pointermove',e)||handleMiscPointer(this,'pointermove',e)||handleMediaPointer(this,'pointermove',e))return;if(!this.start)return;const dx=e.clientX-this.start.x,dy=e.clientY-this.start.y;if(Math.abs(dx)+Math.abs(dy)>12)clearTimeout(this.longTimer);if(this.pointers.has(e.pointerId))this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(this.pointers.size===2&&this.start.mode==='zoom'){const p=[...this.pointers.values()];this.state.zoom=Math.max(1,Math.min(3,this.pinchZoom*Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y)/this.pinchStart));const image=this.shadowRoot.querySelector('.zoom-box>div');if(image)image.style.transform=`scale(${this.state.zoom})`}else if(this.start.mode==='zoom'&&(this.state.zoom||1)>1){this.state.panX=Math.max(-60,Math.min(60,this.start.panX+dx));this.state.panY=Math.max(-40,Math.min(40,this.start.panY+dy));const image=this.shadowRoot.querySelector('.zoom-box>div');if(image)image.style.transform=`translate(${this.state.panX}px,${this.state.panY}px) scale(${this.state.zoom})`}if(this.start.mode==='reorder'){this.start.target.closest('[data-drag]').style.transform=`translateY(${dy}px)`}}
  pointerUp(e){if(handleListPointer(this,'pointerup',e)||handleFeedPointer(this,'pointerup',e)||handleMiscPointer(this,'pointerup',e)||handleMediaPointer(this,'pointerup',e))return;clearTimeout(this.longTimer);this.pointers.delete(e.pointerId);if(!this.start)return;const {x,y,mode,index}=this.start,dx=e.clientX-x,dy=e.clientY-y;this.start=null;if(handleCoreGesture(this,{mode,dx,dy,index}))return;if(mode==='swipe'&&dx< -35)this.state.revealed=true;else if(mode==='back'&&dx>50)this.state.page=false;else if(mode==='pages'&&Math.abs(dx)>40)this.state.tab=((this.state.tab||0)+(dx<0?1:2))%3;else if(mode==='detents'&&Math.abs(dy)>20)this.state.high=dy<0;else if(mode==='refresh'&&dy>35){this.click({target:{closest:()=>({dataset:{act:'refresh'}})}});return}else if(mode==='reorder'){const order=[...(this.state.order||['山间咖啡','海边散步','城市书店'])],to=Math.max(0,Math.min(order.length-1,index+Math.round(dy/44)));const [item]=order.splice(index,1);order.splice(to,0,item);this.state.order=order;}else if(mode==='zoom'){if(this.pinchStart||Math.abs(dx)+Math.abs(dy)>6){this.pinchStart=null;this.render()}return}else return;this.render()}
  keydown(e){if(e.key==='Escape'&&this.state.confirmDiscard){this.state.confirmDiscard=false;this.render();e.stopPropagation();return;}if(e.key==='Escape'&&(this.state.open||this.shadowRoot.querySelector('[role="dialog"],[role="alertdialog"]'))){this.close();e.stopPropagation();return}if(e.key==='Tab'){const panel=[...this.shadowRoot.querySelectorAll('[role="dialog"],[role="alertdialog"]')].at(-1);if(!panel)return;const items=[...panel.querySelectorAll('button:not(:disabled),input,textarea,select,[tabindex="0"]')];const first=items[0],last=items.at(-1),active=this.shadowRoot.activeElement;if(e.shiftKey&&(active===first||active===panel)){e.preventDefault();last?.focus()}else if(!e.shiftKey&&active===last){e.preventDefault();first?.focus()}}if(['ArrowLeft','ArrowRight'].includes(e.key)&&e.target.matches('[role="tab"]')){const items=[...e.target.parentElement.querySelectorAll('[role="tab"]')];const i=(items.indexOf(e.target)+(e.key==='ArrowRight'?1:items.length-1))%items.length;e.preventDefault();items[i].click();this.shadowRoot.querySelectorAll('[role="tab"]')[i]?.focus()}if(['Enter',' '].includes(e.key)&&e.target.tagName.toLowerCase()==='circle'){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))}}
}
customElements.define('app-demo',AppDemo);
