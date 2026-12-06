import {esc,icon,btn,art} from './demo-utils.js';

const act=(label,name,cls='',attrs='')=>btn(label,'misc-'+name,cls,attrs);
const status=(text,error=false)=>`<p class="notice ${error?'error':''}" role="status" aria-live="polite">${esc(text)}</p>`;
const styles=`<style>
.misc-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}.misc-actions .btn{flex:1}.misc-months{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:15px 0}.misc-month{min-height:58px;border:1px solid var(--line);border-radius:10px;background:var(--surface);color:inherit;padding:8px}.misc-month[aria-pressed=true]{background:var(--soft);border:2px solid var(--accent);padding:7px}.misc-month small{display:block;font-size:9px;color:var(--muted)}.misc-month.is-current small{color:var(--accent);font-weight:700}.misc-long-card{touch-action:pan-y;user-select:none;width:100%;padding:0;border:1px solid var(--line);background:var(--surface);border-radius:12px;overflow:hidden;text-align:left;color:inherit}.misc-long-card:active{filter:brightness(.96)}.misc-reply{margin:8px 0 8px 18px;border-left:2px solid var(--line);padding-left:10px}.misc-comment{padding:10px 0;border-bottom:1px solid var(--line)}.misc-comment p{font-size:12px;margin:5px 0;line-height:1.7}.misc-chart{margin-top:15px}.misc-chart svg{display:block;width:100%;height:auto;overflow:visible}.misc-chart text{font-size:9px;fill:var(--muted)}.misc-chart circle{cursor:pointer;fill:var(--accent);stroke:var(--surface);stroke-width:2}.misc-chart circle[aria-pressed=true]{fill:var(--danger);stroke:var(--accent);stroke-width:3}.misc-bars{display:grid;grid-template-columns:28px 1fr;gap:6px}.misc-bars-y{height:130px;display:flex;flex-direction:column;justify-content:space-between;font-size:9px;color:var(--muted);padding-top:3px}.misc-bars-plot{display:flex;gap:7px;height:155px;align-items:flex-end;border-bottom:1px solid var(--line)}.misc-bar-item{display:flex;flex-direction:column;justify-content:flex-end;align-items:stretch;flex:1;height:100%;min-width:0}.misc-bar-item button{width:100%;background:var(--accent);border:0;border-radius:5px 5px 0 0;min-height:10px}.misc-bar-item button[aria-pressed=true]{background:var(--danger)}.misc-bar-item small{font-size:8px;color:var(--muted);text-align:center;min-height:22px;padding-top:5px;white-space:nowrap}.misc-adaptive{container-type:inline-size;width:100%;min-width:0}.misc-adaptive-inner{display:grid;grid-template-columns:1fr;gap:12px}.misc-adaptive .misc-wide-label{display:none}.misc-adaptive-list{border:1px solid var(--line);border-radius:10px;overflow:hidden}.misc-adaptive-list button{width:100%;border:0;border-bottom:1px solid var(--line);background:var(--surface);color:inherit;padding:13px;text-align:left;font-size:12px}.misc-adaptive-list button[aria-pressed=true]{background:var(--soft);font-weight:650}.misc-adaptive-detail{padding:12px;border:1px solid var(--line);border-radius:10px;background:var(--surface)}.misc-adaptive-detail h3{font-size:16px;margin:10px 0}.misc-adaptive-detail textarea{margin-top:6px}.misc-adaptive[data-show-detail=true] .misc-adaptive-list{display:none}.misc-adaptive[data-show-detail=false] .misc-adaptive-detail{display:none}
@container(min-width:480px){.misc-adaptive-inner{grid-template-columns:minmax(145px,.8fr) minmax(0,1.2fr)}.misc-adaptive[data-show-detail] .misc-adaptive-list,.misc-adaptive[data-show-detail] .misc-adaptive-detail{display:block}.misc-adaptive .misc-wide-label{display:inline}.misc-adaptive .misc-narrow-label,.misc-adaptive .misc-back{display:none}}
</style>`;
const output=(html,caption='本地教学模拟，不提交真实预约、评论或其他外部操作。')=>({html:styles+html,caption});
const places=['山间咖啡','海边散步','城市书店'];

function submitView(s,type){
  const phase=s.miscSubmitPhase||'idle',loading=phase==='loading';
  const label=loading?'正在提交…':phase==='done'?'已提交演示':phase==='failed'?'重试提交':'提交预约';
  return output(`<div class="box"><h3 style="margin-top:0">周六 10:00 · 山间慢游</h3><p class="hint">点主要动作后进入等待，同一次等待中只提交一次。</p>${phase==='failed'?status('提交失败，预约信息仍在。请重试。',true):phase==='done'?status('本地预约演示已完成。'):loading?status('正在处理本次演示请求…'):''}${act(label,'submit',`${type==='primary-button'?'':'full'}`,`aria-busy="${loading}" ${loading||phase==='done'?'disabled':''}`)}<div class="misc-actions">${act('模拟提交失败','submit-fail','secondary',phase==='done'?'disabled':'')}${act('重置演示','submit-reset','text')}</div></div>`);
}
function outlineView(s){
  const selected=s.miscOutlineDate??true;
  return output(`<div class="box"><label class="inline"><input type="checkbox" data-bind="miscOutlineDate" ${selected?'checked':''} data-live>已选择出行日期</label><p id="misc-outline-reason" class="hint">${selected?'日期：周六 10:00，可以继续查看预约说明。':'请先选择出行日期，才能查看对应预约说明。'}</p>${act('查看预约说明','outline-action','outline',`aria-describedby="misc-outline-reason" ${selected?'':'disabled'}`)}${s.miscOutlineOpened?status('预约说明：请在出发前十分钟到达集合点。'):''}</div>`);
}
function monthView(s){
  const now=new Date(),year=s.miscMonthYear??now.getFullYear(),selected=s.miscMonthSelected;
  return output(`<div class="spaced">${act('‹','month-previous','text','aria-label="上一年"')}<strong data-misc-month-year>${year} 年</strong>${act('›','month-next','text','aria-label="下一年"')}</div><div class="misc-months">${Array.from({length:12},(_,i)=>{const m=i+1,current=year===now.getFullYear()&&m===now.getMonth()+1,chosen=selected?.year===year&&selected?.month===m;return `<button class="misc-month ${current?'is-current':''}" data-act="misc-month-select" data-month="${m}" aria-pressed="${!!chosen}" aria-label="${year}年${m}月${current?'，本月':''}">${m} 月<small>${chosen?'已选':current?'本月':'　'}</small></button>`}).join('')}</div><p class="hint" role="status">已选：${selected?`${selected.year} 年 ${selected.month} 月`:'尚未选择月份'}</p>${act('回到今年','month-current','text full')}`);
}
function longPressView(s){
  if(s.miscLongDetail)return output(`${act('‹ 返回列表','content-back','text')}<h2 class="heading">山间咖啡</h2>${art('blue')}<p class="hint">轻点进入的内容详情。周末 10:00—18:00 开放。</p>`);
  return output(`<button class="misc-long-card" data-misc-long-press data-act="misc-content" aria-label="查看山间咖啡，长按可显示更多操作">${art()}<div class="media-copy"><strong>山间咖啡</strong><p>轻点看详情；按住显示次要操作。</p></div></button>${act('更多操作','menu-open','secondary full')}${s.miscLongSaved?status('已在本地示例中收藏。'):''}${s.open?`<div class="scrim" data-dismiss><section class="sheet" role="dialog" aria-label="山间咖啡的更多操作"><h3>更多操作</h3>${act(s.miscLongSaved?'取消收藏':'收藏','long-favorite','full')}${act('取消','menu-close','secondary full')}</section></div>`:''}`);
}
function commentsView(s){
  const pending=s.miscCommentPhase==='sending',failed=s.miscCommentPhase==='failed',draft=s.miscCommentDraft||'';
  return output(`<div class="misc-comment"><strong>阿宁</strong><p>这条路线走起来很舒服。</p>${act('回复阿宁','comment-reply','text','data-parent="阿宁"')}<div class="misc-reply"><strong style="font-size:12px">小林</strong><p>下次可以一起去。</p></div></div>${(s.miscComments||[]).map(c=>`<div class="misc-comment ${c.parent?'misc-reply':''}"><strong>我${c.parent?' · 回复'+esc(c.parent):''}</strong><p>${esc(c.text)}</p><span class="small">刚刚 · 已发送</span></div>`).join('')}${s.miscCommentReply?`<div class="spaced"><p class="hint">正在回复 ${esc(s.miscCommentReply)}</p>${act('取消回复','comment-cancel-reply','text')}</div>`:''}<label class="field" style="margin-top:14px">写评论<textarea data-bind="miscCommentDraft" data-live placeholder="说说你的想法" ${pending?'disabled':''}>${esc(draft)}</textarea></label>${failed?status('发送失败，输入与回复对象已保留。',true):pending?status('正在发送本地示例评论…'):''}<div class="misc-actions">${act(pending?'发送中…':failed?'重试发送':'发送评论','comment-send','',pending||!draft.trim()?'disabled':'')}${act('模拟发送失败','comment-fail','secondary',!draft.trim()?'disabled':'')}</div>`);
}
const chartData=[{date:'11/30',value:3400},{date:'12/1',value:6000},{date:'12/2',value:4800},{date:'12/3',value:7600},{date:'12/4',value:5500},{date:'12/5',value:8200},{date:'12/6',value:6400}];
function chartView(s,type){
  const selected=s.miscChartSelected,point=selected==null?null:chartData[selected],max=10000;
  const summary=`11 月 30 日—12 月 6 日，合计 ${chartData.reduce((n,p)=>n+p.value,0).toLocaleString('en-US')} 步。`;
  let graph='';
  if(type==='chart'){
    const x=i=>32+i*40,y=value=>135-value/max*110;
    graph=`<div class="misc-chart"><svg viewBox="0 0 290 165" role="group" aria-label="最近七天步数折线图，单位为步"><text x="2" y="12">步</text>${[0,5000,10000].map(value=>`<line x1="30" x2="280" y1="${y(value)}" y2="${y(value)}" stroke="var(--line)"/><text x="2" y="${y(value)+3}">${value===10000?'1万':value}</text>`).join('')}<polyline fill="none" stroke="var(--accent)" stroke-width="2" points="${chartData.map((p,i)=>`${x(i)},${y(p.value)}`).join(' ')}"/>${chartData.map((p,i)=>`<circle cx="${x(i)}" cy="${y(p.value)}" r="5" role="button" tabindex="0" data-act="misc-chart-point" data-index="${i}" aria-label="${p.date}，${p.value}步" aria-pressed="${selected===i}"/><text x="${x(i)}" y="157" text-anchor="middle">${p.date}</text>`).join('')}</svg></div>`;
  }else graph=`<p class="small">单位：步</p><div class="misc-bars"><div class="misc-bars-y"><span>1万</span><span>5000</span><span>0</span></div><div class="misc-bars-plot">${chartData.map((p,i)=>`<div class="misc-bar-item"><button data-act="misc-chart-point" data-index="${i}" style="height:${p.value/max*130}px" aria-label="${p.date}，${p.value}步" aria-pressed="${selected===i}"></button><small>${p.date}</small></div>`).join('')}</div></div>`;
  return output(`<h3 style="margin:0">最近七天步数</h3>${graph}<p class="hint">${summary}</p><div class="notice" role="status" aria-live="polite">${point?`${point.date}：${point.value.toLocaleString('en-US')} 步`:'点击数据点或柱子，查看当天步数。'}</div>`);
}
function badgeView(s){
  const count=s.miscUnread??3,label=count?`消息，${count}条未读`:'消息，没有未读消息';
  return output(`<div class="center"><button class="btn secondary" data-act="misc-read-messages" aria-label="${label}">${icon('message')} 消息 ${count?`<span class="badge" aria-hidden="true">${count>99?'99+':count}</span>`:''}</button><p class="hint" role="status">${count?`实际未读 ${count} 条`:'全部消息已读'}</p></div><div class="misc-actions">${[0,3,108].map(n=>act(`模拟 ${n} 条`,'badge-count','text',`data-unread="${n}"`)).join('')}</div>`);
}
function adaptiveView(s){
  const selected=s.miscAdaptiveSelected??0;
  return output(`<div class="misc-adaptive" data-show-detail="${!!s.miscAdaptiveShowDetail}"><p class="hint"><span class="misc-narrow-label">窄窗口：先选择，再进入详情。</span><span class="misc-wide-label">宽窗口：列表与详情并排。</span></p><div class="misc-adaptive-inner"><div class="misc-adaptive-list">${places.map((name,index)=>`<button data-act="misc-adaptive-select" data-index="${index}" aria-pressed="${selected===index}">${name} ›</button>`).join('')}</div><section class="misc-adaptive-detail">${act('‹ 返回列表','adaptive-back','text misc-back')}<h3>${places[selected]}</h3>${art(selected?'blue':'')}<label class="field" style="margin-top:12px">保留你的备注<textarea data-bind="miscAdaptiveDraft">${esc(s.miscAdaptiveDraft||'')}</textarea></label></section></div></div>`,'依据实际可用宽度自动切换布局；选中内容和输入保持不变。');
}
export function installMiscRefinements(views){
  for(const type of ['primary-button','loading-button'])views[type]=s=>submitView(s,type);
  Object.assign(views,{'outline-button':outlineView,month:monthView,'long-press':longPressView,comments:commentsView,badge:badgeView,adaptive:adaptiveView});
  for(const type of ['chart','bars'])views[type]=s=>chartView(s,type);
}
export function handleMiscAction(host,action,el){
  if(!action?.startsWith('misc-'))return false;
  const s=host.state;
  switch(action){
    case 'misc-submit':{if(['loading','done'].includes(s.miscSubmitPhase))return true;const run=s.miscSubmitRun=(s.miscSubmitRun||0)+1;s.miscSubmitPhase='loading';s.miscSubmitRequests=(s.miscSubmitRequests||0)+1;host.later(()=>{if(s.miscSubmitRun===run&&s.miscSubmitPhase==='loading'){s.miscSubmitPhase='done';host.render()}},700);break;}
    case 'misc-submit-fail':s.miscSubmitRun=(s.miscSubmitRun||0)+1;s.miscSubmitPhase='failed';break;
    case 'misc-submit-reset':s.miscSubmitRun=(s.miscSubmitRun||0)+1;s.miscSubmitPhase='idle';s.miscSubmitRequests=0;break;
    case 'misc-outline-action':if(s.miscOutlineDate===false)return true;s.miscOutlineOpened=true;break;
    case 'misc-month-previous':s.miscMonthYear=(s.miscMonthYear??new Date().getFullYear())-1;break;
    case 'misc-month-next':s.miscMonthYear=(s.miscMonthYear??new Date().getFullYear())+1;break;
    case 'misc-month-current':s.miscMonthYear=new Date().getFullYear();break;
    case 'misc-month-select':s.miscMonthSelected={year:s.miscMonthYear??new Date().getFullYear(),month:Number(el.dataset.month)};break;
    case 'misc-content':if(host.miscLongPress?.fired&&s.open)return true;host.miscLongPress=null;s.miscLongDetail=true;break;
    case 'misc-content-back':s.miscLongDetail=false;break;
    case 'misc-menu-open':host.open();return true;
    case 'misc-menu-close':host.miscLongPress=null;host.close();return true;
    case 'misc-long-favorite':s.miscLongSaved=!s.miscLongSaved;s.open=false;break;
    case 'misc-comment-reply':s.miscCommentReply=el.dataset.parent;break;
    case 'misc-comment-cancel-reply':s.miscCommentReply='';break;
    case 'misc-comment-fail':if(!s.miscCommentDraft?.trim())return true;s.miscCommentRun=(s.miscCommentRun||0)+1;s.miscCommentPhase='failed';break;
    case 'misc-comment-send':{if(s.miscCommentPhase==='sending'||!s.miscCommentDraft?.trim())return true;const run=s.miscCommentRun=(s.miscCommentRun||0)+1,text=s.miscCommentDraft.trim(),parent=s.miscCommentReply||'';s.miscCommentPhase='sending';host.later(()=>{if(s.miscCommentRun!==run||s.miscCommentPhase!=='sending')return;s.miscComments=[...(s.miscComments||[]),{text,parent}];s.miscCommentDraft='';s.miscCommentReply='';s.miscCommentPhase='sent';host.render()},600);break;}
    case 'misc-chart-point':s.miscChartSelected=Number(el.dataset.index);break;
    case 'misc-badge-count':s.miscUnread=Number(el.dataset.unread);break;
    case 'misc-read-messages':s.miscUnread=0;break;
    case 'misc-adaptive-select':s.miscAdaptiveSelected=Number(el.dataset.index);s.miscAdaptiveShowDetail=true;break;
    case 'misc-adaptive-back':s.miscAdaptiveShowDetail=false;break;
    default:return false;
  }
  host.render();return true;
}
export function handleMiscInput(host,event){
  const el=event.target,key=el.dataset?.bind;
  if(!['miscOutlineDate','miscCommentDraft','miscAdaptiveDraft'].includes(key))return false;
  host.state[key]=el.type==='checkbox'?el.checked:el.value;
  if(key==='miscOutlineDate')host.state.miscOutlineOpened=false;
  if(el.hasAttribute('data-live'))host.render(true);
  return true;
}
export function handleMiscPointer(host,phase,event){
  const target=event.target.closest?.('[data-misc-long-press]');
  if(!target&& !host.miscLongPress?.active)return false;
  if(phase==='pointerdown'){
    const press=host.miscLongPress={x:event.clientX,y:event.clientY,active:true,fired:false};
    host.later(()=>{if(host.miscLongPress!==press||!press.active)return;press.fired=true;host.open()},500);
  }else if(phase==='pointermove'){
    const press=host.miscLongPress;if(press&&Math.hypot(event.clientX-press.x,event.clientY-press.y)>12)press.active=false;
  }else if(phase==='pointerup'){if(host.miscLongPress)host.miscLongPress.active=false;}
  else if(phase==='pointercancel')host.miscLongPress=null;
  return true;
}
