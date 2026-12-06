import {esc,icon,btn,field,row,art} from './demo-utils.js';

const LOAD_TYPES=new Set(['spinner','skeleton','shimmer','circular','load-more','infinite']);
const EMPTY_TYPES=new Set(['empty','no-results','error','offline','permission-denied','session','unavailable']);
const RESTORE_KEY='wj-demo-state-restoration';
const places=['山间咖啡','海边散步','城市书店'];
const recordsFor=type=>type==='infinite'?['山间咖啡','海边散步','古城漫步','街角小店','湖边长椅','周末市集','小路散步','城市展馆','森林步道','公园野餐','午后书屋','河边骑行','旧城小巷','山顶日落']:['山间咖啡','海边散步'];
const page=(title,html,bottom='')=>({header:false,html:`<div class="spaced" style="margin-bottom:14px"><strong>${title}</strong><span class="tag">本地模拟</span></div>${html}`,bottom,caption:'界面与状态教学模拟，不连接外部系统。'});
const act=(text,action,cls='',attrs='')=>btn(text,'state-'+action,cls,attrs);
const note=(text,error=false)=>`<div class="notice ${error?'error':''}" role="status" aria-live="polite">${text}</div>`;
const list=items=>`<div class="group">${items.map((title,index)=>row(esc(title),'示例目的地','›',`data-act="state-place-detail" data-index="${index}" data-label="${esc(title)}"`)).join('')}</div>`;
const ownedInput=new Set(['chatMessage','emptyQuery','emptyDraft','loginName','loginCode','manualCity','locationSearch','locationManual','bioCode','keyboardMessage','restoreDraft','conversationSearch']);
const panel=(title,body)=>`<div class="scrim" data-dismiss><section class="sheet" role="dialog" aria-label="${title}"><div class="handle"></div><h3>${title}</h3>${body}</section></div>`;

function loadView(s,type){
  const paged=type==='load-more'||type==='infinite';
  const status=s.loadStatus||(paged?'idle':type==='circular'?'idle':'loading');
  const records=s.loadRecords||recordsFor(type);
  let html=paged?list(records):'';
  if(status==='failed')html+=note(paged?'下一批加载失败，已显示的内容仍保留。':'这次加载失败，请重试。',true);
  else if(status==='loading'){
    if(type==='skeleton'||type==='shimmer')html+=`<div class="box ${type==='shimmer'?'shimmer':''}"><div class="skeleton" style="height:110px"></div><div class="skeleton" style="width:75%"></div><div class="skeleton" style="width:55%"></div></div>`;
    else if(type==='circular')html+=`<div class="center"><div class="circle-progress" style="--value:${s.loadProgress||0}"><span>${s.loadProgress||0}%</span></div><span class="hint">正在读取示例照片…</span></div>`;
    else html+='<div class="center"><div class="spinner"></div><span class="hint">正在读取目的地…</span></div>';
  }else if(status==='done')html+=paged?'<p class="hint">本次示例已加载到底。</p>':`<div class="box">${art('blue')}<strong>内容已加载完成</strong><p class="hint">现在可以继续浏览。</p></div>`;
  else if(paged)html+='<p class="hint">接近列表底部会加载下一批，也可以点按钮。</p>';
  else html+='<p class="hint">开始后可观察进度，也可以模拟一次失败。</p>';
  html+=`<div class="inline" style="margin-top:14px">${status==='failed'?act('重试加载','load-retry'):act(status==='loading'?'模拟完成':paged?'加载下一批':'开始模拟',status==='loading'?'load-complete':'load-start','',status==='done'&&paged?'disabled':'')}${act('模拟加载失败','load-fail','secondary')}${status!=='idle'?act('重置','load-reset','text'):''}</div>`;
  return page(paged?'目的地列表':'内容加载',html);
}
function emptyView(s,type){
  const phase=s.emptyPhase||'initial';
  let html='';
  if(type==='empty'){
    html=phase==='creating'?`${field('收藏名称','emptyDraft',s.emptyDraft||'','text','data-live placeholder="例如：山间咖啡"')}${act('保存第一条收藏','empty-add','full',!s.emptyDraft?.trim()?'disabled':'')}${act('取消','empty-reset','text full')}`:phase==='content'?list(s.createdItems||[]):`<div class="center"><strong>这里还没有收藏</strong><p class="hint">遇见喜欢的地方，就把它留在这里。</p>${act('添加第一条收藏','empty-continue')}</div>`;
  }else if(type==='no-results'){
    const query=s.emptyQuery??'火星咖啡';const hits=places.filter(x=>x.includes(query.trim()));
    html=`${field('搜索目的地','emptyQuery',query,'search','data-live')}${hits.length?list(hits):`<div class="center"><strong>没有找到「${esc(query)}」</strong><p class="hint">请求已成功，没有匹配结果。换个词或清空条件试试。</p>${act('清空条件','empty-continue')}</div>`}`;
  }else if(type==='error'){
    html=`${field('尚未提交的出行备注','emptyDraft',s.emptyDraft??'周六出发')}<div style="margin-top:12px">${phase==='loading'?note('正在重新加载，备注会保留。'):phase==='content'?list(places):note('请求没有成功，暂时不知道有多少结果。',true)}</div><div class="inline" style="margin-top:12px">${act(phase==='content'?'再次模拟失败':'重试加载',phase==='content'?'empty-reset':'empty-continue')}${act('保留备注继续编辑','empty-keep','secondary')}</div>`;
  }else if(type==='offline'){
    html=`${note(phase==='loading'?'正在重新连接，缓存内容仍可阅读。':phase==='content'?'连接已恢复 · 更新于刚刚':'当前离线 · 缓存更新于'+(s.offlineUpdated||'今天 09:30'))}${list(phase==='content'?places:s.cachedPlaces||['山间咖啡'])}<div style="margin-top:12px">${act(phase==='content'?'模拟再次离线':'模拟重连并刷新',phase==='content'?'empty-reset':'empty-continue','secondary',phase==='loading'?'disabled':'')}</div>`;
  }else if(type==='permission-denied'){
    html=phase==='manual'?`${note('无需开启定位，也可以手动选择。')}${field('出行城市','manualCity',s.manualCity||'','text','data-live placeholder="输入城市"')}${act('使用这个城市','empty-city-confirm','full',!s.manualCity?.trim()?'disabled':'')}`:phase==='content'?`${note('已使用手动选择：'+esc(s.manualCity))}${list(places)}${act('重新选择城市','empty-continue','text full')}`:`<div class="center"><strong>定位权限未开启</strong><p class="hint">查附近需要定位；你也可以自己填写城市。</p>${act('手动选择城市','empty-continue')}</div>`;
  }else if(type==='session'){
    html=phase==='login'?`${note('登录后会返回：山间咖啡 · 周六预约。')}${field('演示昵称','loginName',s.loginName||'','text','data-live placeholder="无需真实手机号"')}${field('演示验证码（123456）','loginCode',s.loginCode||'','text','data-live inputmode="numeric" maxlength="6"')}${s.loginError?note('验证码不匹配，输入内容已保留。',true):''}${act('模拟登录并继续预约','empty-login','full',!s.loginName?.trim()||!s.loginCode?'disabled':'')}`:phase==='content'?`${note('已恢复登录，回到原预约任务。')}<div class="box"><strong>山间咖啡 · 周六 10:00</strong><p class="hint">预约草稿仍在，可以继续填写。</p></div>${act('继续填写预约','empty-keep','full')}`:`<div class="center"><strong>登录已过期</strong><p class="hint">当前预约草稿已保留，登录后继续。</p>${act('模拟重新登录','empty-continue')}</div>`;
  }else{
    html=phase==='alternatives'?`${note('原内容暂不可用，可以查看其他目的地。')}${list(['城市书店','海边散步'])}`:`<div class="center"><strong>这个地点暂不可用</strong><p class="hint">内容可能已删除或下架。</p>${act('看看其他地点','empty-continue')}</div>`;
  }
  return page({empty:'我的收藏','no-results':'搜索结果',error:'网络异常',offline:'离线浏览','permission-denied':'选择出行城市',session:'继续预约',unavailable:'内容不可用'}[type],`<div class="stack">${html}</div>`);
}
function chatView(s){
  const messages=s.chatMessages||[];const input=s.chatMessage||'';
  const html=`<div class="stack"><div class="message-role">助手 · 示例</div><div class="bubble">想从哪个周末计划开始？</div>${messages.map(m=>`<div class="message-role">你 · 已发送</div><div class="bubble user">${esc(m)}</div>`).join('')}${s.chatError?note('消息没有发送成功。内容已保留，点“重试发送”即可。',true):''}${s.chatAttachment?`<span class="tag">${esc(s.chatAttachment)} ${act('移除','chat-attachment-remove','text')}</span>`:''}<label class="field">输入消息（回车换行）<textarea data-bind="chatMessage" data-live placeholder="写下你想问的内容…">${esc(input)}</textarea></label><div class="inline">${act('＋ 附件','chat-attach','secondary')}${act('模拟发送失败','chat-fail','text',!input.trim()?'disabled':'')}</div></div>${s.open?panel('选择示例附件',`${row('出行清单.pdf','本地示例，不访问文件系统','','data-act="state-chat-attach-file"')}${act('取消','chat-attach-cancel','secondary full')}`):''}`;
  return page('与助手聊一聊',html,`<div style="padding:10px 12px;background:var(--surface)">${act(s.chatError?'重试发送':'发送消息','chat-send','full',!input.trim()?'disabled':'')}</div>`);
}
function bubbleView(s){
  const status=s.messageStatus||'sent';const label={sent:'已发送',pending:'发送中',failed:'发送失败'}[status];
  return page('消息与状态',`<div class="stack"><div class="message-role">你 · ${label}</div><div class="bubble user">这个周末想出去走走。</div>${status==='failed'?note('这条消息还没送出。',true):''}<div class="message-role">助手 · 示例回答</div><div class="bubble">可以先看看附近的路线，选一个不用赶时间的地方。</div><div class="inline">${act('复制示例回答','message-copy','text')}${act('模拟发送中','message-pending','secondary')}${act('模拟失败','message-fail','secondary')}${status==='failed'?act('重试消息','message-retry'):''}</div></div>`);
}
function streamView(s){
  const status=s.streamStatus||'idle';
  const content=s.streamText==null?'尚未开始生成。':s.streamText;
  return page('流式回答',`<div class="stack"><div class="message-role">助手 · ${status==='streaming'?'正在输出':status==='completed'?'已完成':status==='stopped'?'已停止':'等待开始'}</div><div class="bubble" style="min-height:70px">${esc(content)||'<span aria-hidden="true">▍</span>'}</div><div class="inline">${status==='streaming'?act('停止生成','stream-stop'):act(status==='idle'?'开始流式演示':'重新开始','stream-start')}${act('重置','stream-reset','text')}</div>${note(status==='streaming'?'字符正在逐步到达。':status==='completed'?'示例回答已完整到达。':status==='stopped'?'已保留生成到这里的内容，不会继续追加。':'这段回答来自本地示例，不连接模型。')}</div>`);
}
function typingView(s){
  const status=s.typingStatus||'waiting';
  return page('等待回应',`<div class="stack"><div class="bubble">${status==='waiting'?'正在回应 · · ·':status==='cancelled'?'已取消等待':status==='failed'?'回应失败，尚未收到回答':'可以从附近的一段散步开始。'}</div><div class="inline">${status==='waiting'?`${act('取消等待','typing-cancel','secondary')}${act('模拟收到回答','typing-complete')}${act('模拟失败','typing-fail','text')}`:act('重试等待','typing-retry')}</div>${note(status==='waiting'?'等待状态不展示或虚构模型内部思维。':status==='cancelled'?'本次等待已结束，尚未执行外部操作。':'这里只演示等待、失败和恢复。',status==='failed')}</div>`);
}
function toolView(s){
  const status=s.toolStatus||'idle';return page('助手的工具任务',`<div class="box"><span class="tag">${{idle:'待执行',running:'执行中',done:'查询完成',failed:'执行失败'}[status]}</span><h3 style="font-size:16px;margin:12px 0">查询附近目的地</h3><p class="hint">${status==='done'?'返回 3 条示例记录。还需要你选择目的地，预约并未创建。':status==='failed'?'查询失败，尚未获得可用结果。':'只查询本地示例数据，不访问外部服务。'}</p>${status==='done'?list(places):''}<div class="inline">${act(status==='failed'?'重试查询':status==='done'?'重新查询':'开始查询','tool-start','',status==='running'?'disabled':'')}${act('模拟工具失败','tool-fail','secondary')}</div></div>`);
}
function confirmView(s){
  const status=s.aiPlanStatus||'prepared';return page('执行前，再确认一次',`<div class="box"><span class="tag">${{prepared:'需要你确认',executing:'正在创建本地示例',done:'本地示例已创建',cancelled:'计划已取消'}[status]}</span><h3 style="font-size:16px;margin-top:12px">为周六 10:00 创建出行提醒</h3><p class="hint">目标：当前示例记录。不会写入真实系统日历。</p>${status==='prepared'?`<div class="inline">${act('取消计划','ai-cancel','secondary')}${act('确认创建','ai-confirm')}</div>`:status==='cancelled'?`${note('已取消，没有执行此计划。')}${act('重新准备计划','ai-prepare','secondary full')}`:status==='done'?note('创建结果已写入本地演示状态，外部系统没有变化。'):'<div class="spinner"></div>'}</div>`);
}
const conversations=[{title:'周末出行建议',time:'昨天 10:30',question:'附近有什么适合散步的地方？',answer:'可以看看山间慢游，路线较轻松。'},{title:'海边散步清单',time:'昨天 16:20',question:'去海边要带些什么？',answer:'可以带饮水、防晒与一双舒适的鞋。'},{title:'咖啡店收藏',time:'今天 09:10',question:'把喜欢的咖啡店整理一下。',answer:'这份示例清单里有山间咖啡和城市咖啡。'}];
function conversationView(s){
  const selected=s.conversationSelected;
  if(selected!=null){const c=conversations[selected];return page(c.title,`${act('返回历史对话','conversation-back','text')}<div class="stack"><div class="message-role">你 · ${c.time}</div><div class="bubble user">${c.question}</div><div class="message-role">助手</div><div class="bubble">${c.answer}</div></div>`)}
  const query=s.conversationSearch||'';const hits=conversations.map((c,index)=>({...c,index})).filter(c=>c.title.includes(query));return page('历史对话',`${field('搜索历史对话','conversationSearch',query,'search','data-live')}<div class="group" style="margin-top:12px">${hits.length?hits.map(c=>row(c.title,c.time,'›',`data-act="state-conversation-open" data-index="${c.index}"`)).join(''):'<p class="hint">没有匹配的历史会话。</p>'}</div>`);
}
function locationView(s){
  const query=s.locationSearch||'';const hits=places.map((title,index)=>({title,index})).filter(p=>p.title.includes(query));
  return page('选择目的地',`<div class="stack">${s.locationFailed?note('定位暂时失败，搜索、选点和手动填写仍可使用。',true):''}<button class="map" style="position:relative;border:0;width:100%" data-act="state-location-map" aria-label="在示例地图上选择另一地点"><span class="pin" style="position:absolute;left:${[45,62,30][s.locationPoint||0]}%;top:40%"></span></button><p class="hint">地图选点：${places[s.locationPoint||0]}（点地图可换示例点）</p>${field('搜索地点','locationSearch',query,'search','data-live')}<div class="group">${hits.map(p=>row(p.title,'点击选中','',`data-act="state-location-select" data-index="${p.index}"`)).join('')||'<p class="hint">没有匹配地点，可手动输入。</p>'}</div>${field('或手动填写地址','locationManual',s.locationManual||'','text','data-live')}${s.locationConfirmed?note('已确认：'+esc(s.locationConfirmed)):''}<div class="inline">${act('模拟定位失败','location-fail','secondary')}${act('模拟当前定位','location-current','text')}</div></div>`,`<div style="padding:10px 12px;background:var(--surface)">${act('确认这个地点','location-confirm','full')}</div>`);
}
function biometricView(s){
  const phase=s.bioPhase||'idle';return page('身份验证',`<div class="stack">${note({idle:'准备使用系统生物识别（教学模拟）。',verifying:'正在模拟系统验证，可取消。',failed:'验证失败，可重试或改用演示口令。',alternative:'改用演示口令，不依赖生物识别。',verified:'本地模拟验证通过。',cancelled:'已取消，原任务仍然保留。'}[phase],phase==='failed')}${phase==='alternative'?`${field('演示口令（1234）','bioCode',s.bioCode||'','text','data-live inputmode="numeric"')}${s.bioError?note('口令不匹配，输入仍保留。',true):''}${act('验证演示口令','bio-code','full')}`:`<div class="inline">${act(phase==='failed'?'重新验证':'开始验证','bio-start','',phase==='verifying'?'disabled':'')}${act('模拟验证成功','bio-success','secondary')}${act('模拟验证失败','bio-fail','secondary')}${act('改用演示口令','bio-alternative','text')}</div>`}${act('取消验证','bio-cancel','text full')}<p class="hint">不会调用 Face ID、指纹硬件或真实账户验证。</p></div>`);
}
function handoffView(s){
  const phase=s.handoffPhase||'app';return page('外部应用与返回',`<div class="box"><strong>周六 10:00 · 山间咖啡预约</strong><p class="hint">任务草稿：${s.handoffContextSaved?'离开前已保存':'尚在当前页面'}</p>${note({app:'还没有离开当前 APP。',external:'正在外部应用（本地模拟）。',pending:'已返回 APP，外部结果待确认。',checking:'正在模拟查询外部结果…',success:'已通过模拟查询确认任务完成。',failed:'模拟查询确认外部任务未完成，可继续处理。'}[phase],phase==='failed')}<div class="inline" style="margin-top:12px">${phase==='app'?act('模拟跳转外部应用','handoff-leave'):phase==='external'?act('模拟返回 APP','handoff-return'):phase==='checking'?'':act('查询任务状态','handoff-query')}</div>${phase==='pending'||phase==='checking'?`<div class="inline" style="margin-top:10px">${act('模拟查询到成功','handoff-success','secondary')}${act('模拟查询到失败','handoff-fail','secondary')}</div>`:''}</div>`);
}
function keyboardView(s){
  const message=s.keyboardMessage||'';const html=`<div class="stack">${[1,2,3,4,5].map(i=>`<div class="bubble">这是一段用于观察键盘避让的示例消息 ${i}。</div>`).join('')}${s.keyboardSent?`<div class="bubble user">${esc(s.keyboardSent)}</div>`:''}<p class="hint">下面的输入和发送区域放在可滚动正文之外。模拟键盘出现时，正文可用空间会变小。</p></div>`;
  const keyboard=s.keyboardOpen?`<div class="keyboard" style="margin:8px 0 0">${'QWERTYUIOPASDFGHJKLZXCVBNM'.split('').map(x=>`<span class="key">${x}</span>`).join('')}</div>`:'';
  const bottom=`<div style="padding:10px 12px;background:var(--surface)"><div class="inline" style="flex-wrap:nowrap">${field('留言','keyboardMessage',message,'text','data-live placeholder="输入一条示例消息"')}${act('发送','keyboard-send','',!message.trim()?'disabled':'')}</div>${act(s.keyboardOpen?'收起模拟键盘':'模拟键盘出现','keyboard-toggle','text full')}${keyboard}</div>`;
  return page('键盘避让示例',html,bottom);
}
function restoreView(s){
  const phase=s.restorePhase||'list';
  if(phase==='suspended')return page('模拟应用被中断',`${note('当前页面、输入与列表位置已保存在本浏览器的示例存储。')}${act('恢复刚才的任务','restore-resume','full')}${act('清除示例状态','restore-clear','text full')}`);
  if(phase==='edit')return page(`编辑第 ${(s.restoreSelected||0)+1} 项`,`${act('返回原列表','restore-list','text')}<label class="field">保留你的输入<textarea data-bind="restoreDraft">${esc(s.restoreDraft||'')}</textarea></label><p class="hint">模拟离开后恢复，仍会回到这个编辑页。</p>`,`<div style="padding:10px 12px;background:var(--surface)">${act('保存状态并模拟离开','restore-leave','full')}</div>`);
  return page('旅行记录',`${note('先向下滚动，打开一条记录，再输入一些文字。')}<div class="group">${Array.from({length:16},(_,i)=>row(`周末记录 ${i+1}`,'点开编辑，返回后保留列表位置','›',`data-act="state-restore-edit" data-index="${i}"`)).join('')}</div>`,`<div style="padding:10px 12px;background:var(--surface)"><div class="inline">${act('模拟离开并保存列表位置','restore-leave','secondary')}${act('恢复已保存状态','restore-resume','text')}</div></div>`);
}
function readerView(s){return page('读屏语义示例',`<div class="box spaced"><strong>山间咖啡</strong>${act(icon('heart'),'reader-announce','secondary icon',`aria-label="${s.readerSaved?'取消收藏':'收藏'}山间咖啡" aria-pressed="${!!s.readerSaved}"`)}</div><p class="hint">图标具有名称和选中状态；点击后，在现有状态区域内更新播报文字。</p><div class="reader-output" role="status" aria-live="polite" aria-atomic="true">${esc(s.readerAnnouncement||'')}</div><p class="hint">VoiceOver 与 TalkBack 的最终体验仍须在目标设备验证。</p>`)}

export function installStateRefinements(views){
  for(const type of LOAD_TYPES)views[type]=s=>loadView(s,type);
  for(const type of EMPTY_TYPES)views[type]=s=>emptyView(s,type);
  Object.assign(views,{chat:chatView,bubbles:bubbleView,stream:streamView,typing:typingView,'tool-card':toolView,'ai-confirm':confirmView,'conversation-list':conversationView,location:locationView,biometric:biometricView,handoff:handoffView,keyboard:keyboardView,restore:restoreView,reader:readerView});
}
function loadStart(host){const s=host.state;const run=s.loadRun=(s.loadRun||0)+1;s.loadStatus='loading';s.loadProgress=0;s.loading=true;const tick=()=>{if(s.loadRun!==run||s.loadStatus!=='loading')return;s.loadProgress=Math.min(100,(s.loadProgress||0)+20);if(s.loadProgress===100){s.loadStatus='done';s.loading=false;s.done=true;if(host.type==='load-more'||host.type==='infinite'){s.loadRecords=[...new Set([...(s.loadRecords||recordsFor(host.type)),'城市书店'])];s.more=true}}host.render();if(s.loadStatus==='loading')host.later(tick,140)};host.render();host.later(tick,140)}
function saveRestore(host){const s=host.state;const sc=host.shadowRoot.querySelector('[data-app-scroll],.screen');const phase=s.restorePhase||'list';if(phase==='list')s.restoreListScroll=sc?.scrollTop||0;const value={phase,selected:s.restoreSelected??0,draft:s.restoreDraft||'',scroll:s.restoreListScroll||0};try{localStorage.setItem(RESTORE_KEY,JSON.stringify(value));return true}catch{host.notify('当前浏览器不允许保存示例状态。');return false}}
function streamStart(host){const s=host.state;const run=s.streamRun=(s.streamRun||0)+1;const answer='可以先选好出行时间，再看看附近适合慢慢走的地方。';s.streamText='';s.streamStatus='streaming';s.streaming=true;let index=0;const tick=()=>{if(s.streamRun!==run||s.streamStatus!=='streaming')return;s.streamText=answer.slice(0,++index);if(index===answer.length){s.streamStatus='completed';s.streaming=false}host.render();if(s.streaming)host.later(tick,65)};host.render();host.later(tick,65)}

export function handleStateAction(host,action,el){
  if(!action?.startsWith('state-'))return false;
  const s=host.state;
  switch(action){
    case 'state-place-detail':s.cardDetail=el.dataset.label;break;
    case 'state-load-start':case 'state-load-retry':loadStart(host);return true;
    case 'state-load-fail':s.loadRun=(s.loadRun||0)+1;s.loadStatus='failed';s.loading=false;break;
    case 'state-load-complete':s.loadRun=(s.loadRun||0)+1;s.loadStatus='done';s.loadProgress=100;s.loading=false;s.done=true;if(host.type==='load-more'||host.type==='infinite'){s.loadRecords=[...new Set([...(s.loadRecords||recordsFor(host.type)),'城市书店'])];s.more=true}break;
    case 'state-load-reset':s.loadRun=(s.loadRun||0)+1;s.loadStatus='idle';s.loadProgress=0;s.loading=false;s.more=false;s.loadRecords=recordsFor(host.type);break;
    case 'state-empty-continue':{
      if(host.type==='empty')s.emptyPhase='creating';
      else if(host.type==='no-results'){s.emptyQuery='';s.emptyPhase='search'}
      else if(host.type==='permission-denied')s.emptyPhase='manual';
      else if(host.type==='session')s.emptyPhase='login';
      else if(host.type==='unavailable')s.emptyPhase='alternatives';
      else {s.emptyPhase='loading';host.later(()=>{s.emptyPhase='content';if(host.type==='offline'){s.cachedPlaces=[...places];s.offlineUpdated='刚刚'}host.render()},650)}
      break;
    }
    case 'state-empty-add':if(!s.emptyDraft?.trim()){host.notify('请先填写收藏名称。');return true}s.createdItems=[s.emptyDraft.trim()];s.emptyPhase='content';break;
    case 'state-empty-reset':s.emptyPhase='initial';break;
    case 'state-empty-keep':host.notify('当前输入和任务仍保留，可继续编辑。');return true;
    case 'state-empty-city-confirm':if(!s.manualCity?.trim()){host.notify('请先输入城市。');return true}s.emptyPhase='content';break;
    case 'state-empty-login':if(!s.loginName?.trim()||s.loginCode!=='123456'){s.loginError=true}else{s.loginError=false;s.emptyPhase='content'}break;
    case 'state-chat-send':if(!s.chatMessage?.trim()){host.notify('请输入消息。');return true}s.chatMessages=[...(s.chatMessages||[]),s.chatMessage.trim()];s.chatMessage='';s.chatError=false;host.render();{const sc=host.shadowRoot.querySelector('[data-app-scroll],.screen');if(sc)sc.scrollTop=sc.scrollHeight}return true;
    case 'state-chat-fail':s.chatError=true;break;
    case 'state-chat-attach':host.open();return true;
    case 'state-chat-attach-file':s.chatAttachment='出行清单.pdf';host.close();return true;
    case 'state-chat-attach-cancel':host.close();return true;
    case 'state-chat-attachment-remove':s.chatAttachment='';break;
    case 'state-message-copy':try{navigator.clipboard.writeText('可以先看看附近的路线，选一个不用赶时间的地方。').then(()=>host.notify('已复制示例回答。'),()=>host.notify('复制未获允许，可手动选取回答。'))}catch{host.notify('当前浏览器无法自动复制。')}return true;
    case 'state-message-pending':s.messageStatus='pending';break;
    case 'state-message-fail':s.messageStatus='failed';break;
    case 'state-message-retry':s.messageStatus='sent';break;
    case 'state-stream-start':streamStart(host);return true;
    case 'state-stream-stop':s.streamRun=(s.streamRun||0)+1;s.streamStatus='stopped';s.streaming=false;break;
    case 'state-stream-reset':s.streamRun=(s.streamRun||0)+1;s.streamStatus='idle';s.streamText=null;s.streaming=false;break;
    case 'state-typing-cancel':s.typingStatus='cancelled';break;
    case 'state-typing-retry':s.typingStatus='waiting';break;
    case 'state-typing-complete':s.typingStatus='done';break;
    case 'state-typing-fail':s.typingStatus='failed';break;
    case 'state-tool-start':{const run=s.toolRun=(s.toolRun||0)+1;s.toolStatus='running';host.later(()=>{if(s.toolRun===run&&s.toolStatus==='running'){s.toolStatus='done';host.render()}},750);break;}
    case 'state-tool-fail':s.toolRun=(s.toolRun||0)+1;s.toolStatus='failed';break;
    case 'state-ai-cancel':s.aiPlanRun=(s.aiPlanRun||0)+1;s.aiPlanStatus='cancelled';s.aiExecuted=false;break;
    case 'state-ai-prepare':s.aiPlanStatus='prepared';s.aiExecuted=false;break;
    case 'state-ai-confirm':{const run=s.aiPlanRun=(s.aiPlanRun||0)+1;s.aiPlanStatus='executing';host.later(()=>{if(s.aiPlanRun===run){s.aiPlanStatus='done';s.aiExecuted=true;host.render()}},400);break;}
    case 'state-conversation-open':s.conversationSelected=Number(el.dataset.index);break;
    case 'state-conversation-back':s.conversationSelected=null;break;
    case 'state-location-map':s.locationPoint=((s.locationPoint||0)+1)%places.length;s.locationManual='';s.locationConfirmed=null;break;
    case 'state-location-select':s.locationPoint=Number(el.dataset.index);s.locationManual='';s.locationConfirmed=null;break;
    case 'state-location-fail':s.locationFailed=true;break;
    case 'state-location-current':s.locationPoint=0;s.locationFailed=false;s.locationManual='';break;
    case 'state-location-confirm':s.locationConfirmed=s.locationManual?.trim()||places[s.locationPoint||0];break;
    case 'state-bio-start':s.bioPhase='verifying';s.bioError=false;break;
    case 'state-bio-success':s.bioPhase='verified';break;
    case 'state-bio-fail':s.bioPhase='failed';break;
    case 'state-bio-alternative':s.bioPhase='alternative';break;
    case 'state-bio-code':if(s.bioCode==='1234'){s.bioPhase='verified';s.bioError=false}else s.bioError=true;break;
    case 'state-bio-cancel':s.bioPhase='cancelled';break;
    case 'state-handoff-leave':s.handoffPhase='external';s.handoffContextSaved=true;break;
    case 'state-handoff-return':s.handoffPhase='pending';break;
    case 'state-handoff-query':s.handoffPhase='checking';break;
    case 'state-handoff-success':s.handoffPhase='success';break;
    case 'state-handoff-fail':s.handoffPhase='failed';break;
    case 'state-keyboard-toggle':s.keyboardOpen=!s.keyboardOpen;break;
    case 'state-keyboard-send':if(!s.keyboardMessage?.trim())return true;s.keyboardSent=s.keyboardMessage.trim();s.keyboardMessage='';break;
    case 'state-restore-edit':{const sc=host.shadowRoot.querySelector('[data-app-scroll],.screen');s.restoreListScroll=sc?.scrollTop||0;s.restoreSelected=Number(el.dataset.index);s.restorePhase='edit';break;}
    case 'state-restore-list':s.restorePhase='list';host.render();host.later(()=>{const sc=host.shadowRoot.querySelector('[data-app-scroll],.screen');if(sc)sc.scrollTop=s.restoreListScroll||0},0);return true;
    case 'state-restore-leave':if(saveRestore(host))s.restorePhase='suspended';break;
    case 'state-restore-resume':{try{const data=JSON.parse(localStorage.getItem(RESTORE_KEY)||'null');if(!data){host.notify('还没有保存过示例状态。');return true}s.restorePhase=data.phase;s.restoreSelected=data.selected;s.restoreDraft=data.draft;s.restoreListScroll=data.scroll;host.render();host.later(()=>{if(s.restorePhase==='list'){const sc=host.shadowRoot.querySelector('[data-app-scroll],.screen');if(sc)sc.scrollTop=s.restoreListScroll||0}},0);return true}catch{host.notify('示例状态无法恢复，请重新开始。');return true}}
    case 'state-restore-clear':try{localStorage.removeItem(RESTORE_KEY)}catch{}s.restorePhase='list';s.restoreDraft='';s.restoreListScroll=0;break;
    case 'state-reader-announce':{s.readerSaved=!s.readerSaved;s.readerAnnouncement=`${s.readerSaved?'已收藏':'已取消收藏'}山间咖啡。`;const output=host.shadowRoot.querySelector('[role="status"]');if(output)output.textContent=s.readerAnnouncement;el.setAttribute('aria-pressed',String(s.readerSaved));el.setAttribute('aria-label',(s.readerSaved?'取消收藏':'收藏')+'山间咖啡');return true;}
    default:return false;
  }
  host.render();return true;
}
export function handleStateInput(host,event){
  const el=event.target,key=el.dataset?.bind;if(!ownedInput.has(key))return false;
  host.state[key]=el.value;
  if(key==='loginCode')host.state.loginError=false;
  if(key==='bioCode')host.state.bioError=false;
  if(el.hasAttribute('data-live'))host.render(true);
  return true;
}
export function handleStateScroll(host,event){
  const sc=event.target;if(!sc?.matches?.('[data-app-scroll],.screen'))return false;
  if(host.type==='restore'){if((host.state.restorePhase||'list')==='list')host.state.restoreListScroll=sc.scrollTop;return true}
  if(host.type!=='infinite')return false;
  const s=host.state;if((!s.loadStatus||s.loadStatus==='idle')&&!s.more&&sc.scrollHeight>sc.clientHeight+20&&sc.scrollTop+sc.clientHeight>=sc.scrollHeight-30)loadStart(host);
  return true;
}
