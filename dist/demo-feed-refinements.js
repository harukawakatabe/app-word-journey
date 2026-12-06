import {esc,art,btn,icon} from './demo-utils.js';

const posts=[
  {id:'mountain',title:'在山间，慢慢走',kind:'blue',author:'阿宁',summary:'沿着树影走两小时，把周末留给自己。'},
  {id:'coast',title:'等一场海边日落',kind:'',author:'小林',summary:'不必赶路，在海风里坐一会儿。'},
  {id:'bookshop',title:'藏在街角的书店',kind:'clay',author:'北北',summary:'翻几页书，再找一家喜欢的小店。'},
  {id:'lake',title:'湖边的傍晚',kind:'blue',author:'阿宁',summary:'一段不赶时间的路，和一片刚好的风景。'},
  {id:'market',title:'周末去逛市集',kind:'clay',author:'小林',summary:'从一杯咖啡开始，慢慢看完这一条街。'}
];
const stories=[
  {person:0,name:'阿宁',title:'山间第一站',text:'树影落在小路上。',kind:'blue'},
  {person:0,name:'阿宁',title:'走到湖边休息',text:'今天没有一定要赶到的地方。',kind:''},
  {person:1,name:'小林',title:'城市咖啡时刻',text:'从一杯咖啡开始周末。',kind:'clay'},
  {person:1,name:'小林',title:'等一场日落',text:'看海，也是在休息。',kind:'blue'},
  {person:2,name:'北北',title:'街角的书店',text:'翻几页书，再慢慢走。',kind:'clay'},
  {person:2,name:'北北',title:'把风景留下',text:'下次想来，还能找到这里。',kind:''}
];
const storyDuration=4000;
const styles=`<style>
.feed-page-top{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px}.feed-page-top h3{font-size:19px;margin:0}.feed-page-top .small{font-size:10px}.feed-post{border:1px solid var(--line);border-radius:13px;background:var(--surface);overflow:hidden;min-width:0}.feed-post-main{display:block;width:100%;padding:0;background:transparent;color:inherit;text-align:left;border:0}.feed-post-main .art{height:165px;border-radius:0}.feed-post-main .media-copy{padding:12px}.feed-post-main .media-copy strong{display:block;font-size:15px}.feed-post-main .media-copy p{font-size:12px;line-height:1.8;margin:5px 0}.feed-post-bottom{padding:0 11px 9px;display:flex;align-items:center;justify-content:space-between;gap:8px}.feed-post-bottom .btn{font-size:11px;min-height:30px;padding:5px 8px}.feed-post-bottom .small{font-size:10px}.feed-post-list{display:flex;flex-direction:column;gap:16px}.feed-detail h3{font-size:21px;margin:10px 0}.feed-detail .art{height:190px}.feed-detail p{font-size:13px;line-height:1.9}.feed-detail .small{font-size:11px}.feed-carousel-viewport{display:flex;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior-x:contain;touch-action:pan-y;border-radius:14px;min-width:0}.feed-carousel-viewport::-webkit-scrollbar{display:none}.feed-carousel-slide{flex:0 0 100%;width:100%;min-width:0;scroll-snap-align:start;padding:3px}.feed-carousel-slide .feed-post-main .art{height:180px}.feed-carousel-controls{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:12px}.feed-carousel-controls .btn{font-size:11px}.feed-carousel-dots{display:flex;gap:6px}.feed-carousel-dot{border:0;width:7px;height:7px;border-radius:8px;background:#c7d2e7;padding:0}.feed-carousel-dot[aria-current=true]{width:20px;background:var(--accent)}.feed-help{font-size:11px;line-height:1.7;color:var(--muted);margin:10px 0}.feed-story-tray{display:flex;gap:12px;overflow-x:auto;padding:5px 0 12px}.feed-story-avatar{border:0;background:transparent;padding:2px;min-width:64px;display:flex;flex-direction:column;align-items:center;gap:7px;font-size:11px;color:var(--accent)}.feed-story-avatar .feed-avatar-ring{display:grid;place-items:center;width:59px;height:59px;border:2px solid var(--accent);border-radius:50%;padding:4px}.feed-story-avatar.is-seen .feed-avatar-ring{border-color:#c7d0e1}.feed-avatar-ring>span{display:grid;place-items:center;width:100%;height:100%;border-radius:50%;background:var(--soft);font-size:18px}.feed-story-avatar small{font-size:9px;color:var(--muted)}.feed-story-view{position:absolute;inset:0;display:flex;flex-direction:column;background:#22334f;color:#fff;padding:11px;z-index:7;overflow:hidden}.feed-story-view .btn{background:#ffffff24;color:#fff}.feed-story-view .small{color:#d5e0f5}.feed-story-progress{display:flex;gap:4px;flex:none}.feed-story-progress>span{height:3px;flex:1;background:#ffffff40;border-radius:5px;overflow:hidden}.feed-story-progress i{display:block;height:100%;background:#fff;width:0}.feed-story-toolbar{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:11px 0;flex:none}.feed-story-image{position:relative;flex:1;min-height:150px;border-radius:12px;overflow:hidden;background:#31486d;touch-action:pan-y}.feed-story-image>.art{position:absolute;inset:0;height:100%;border-radius:0}.feed-story-caption{position:absolute;left:15px;right:15px;bottom:20px;text-shadow:0 1px 6px #14223c88}.feed-story-caption strong{display:block;font-size:20px;line-height:1.5;margin-bottom:8px}.feed-story-caption p{font-size:13px;line-height:1.8;margin:0}.feed-story-buttons{display:flex;gap:7px;justify-content:space-between;margin-top:11px;flex:none}.feed-story-buttons .btn{min-height:36px;font-size:11px}.feed-story-notice{font-size:10px;color:#d5e0f5;text-align:center;margin:7px 0 0}.demo-root:has(.feed-story-view)>.top,.demo-root:has(.feed-story-view)>.caption{display:none}.demo-root:has(.feed-story-view)>.screen{padding:0;overflow:hidden}.screen.feed-full-screen{padding:0;overflow:hidden;display:flex}.demo-root:has(.feed-vertical-viewport)>.caption{display:none}.feed-vertical-viewport{height:100%;width:100%;flex:1;min-height:0;overflow-y:auto;overflow-x:hidden;scroll-snap-type:y mandatory;scrollbar-width:none;overscroll-behavior:contain;touch-action:none;background:#1b2942}.feed-vertical-viewport::-webkit-scrollbar{display:none}.feed-full-item{position:relative;width:100%;height:100%;min-height:100%;overflow:hidden;scroll-snap-align:start;color:#fff;background:#243750;box-sizing:border-box}.feed-full-item>.art{position:absolute;inset:0;height:100%;border-radius:0;filter:brightness(.75)}.feed-full-top{position:absolute;top:14px;left:13px;right:13px;display:flex;justify-content:space-between;gap:8px;align-items:center;z-index:1;font-size:11px}.feed-full-label{padding:4px 8px;border-radius:8px;background:#12223b70}.feed-full-play{position:absolute;left:50%;top:43%;transform:translate(-50%,-50%);z-index:1}.feed-full-play .btn{min-width:58px;min-height:58px;border-radius:50%;background:#ffffff30;color:#fff;border:1px solid #ffffff80}.feed-full-copy{position:absolute;left:15px;right:15px;bottom:95px;z-index:1;text-shadow:0 1px 5px #14223caa}.feed-full-copy strong{font-size:22px;line-height:1.4;display:block;margin-bottom:9px}.feed-full-copy p{font-size:12px;line-height:1.8;margin:0 0 5px}.feed-full-controls{position:absolute;left:12px;right:12px;bottom:20px;z-index:1;display:flex;justify-content:space-between;gap:8px}.feed-full-controls .btn{font-size:11px;background:#ffffff26;color:white;min-height:36px}.feed-full-stop-note{font-size:10px;color:#dfebff;margin-top:7px}.feed-top-tabs{display:flex;gap:10px;margin:0 0 12px;font-size:13px;color:var(--muted)}.feed-top-tabs strong{color:var(--accent)}
</style>`;
const output=(html,extra={})=>({header:false,html:styles+html,caption:'本地界面与计时模拟；不请求真实图片或音视频流。',...extra});
const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));
const getType=host=>host.getAttribute?.('type')||host.type;
const postById=id=>posts.find(p=>p.id===id)||posts[0];
function postCard(post,s,index){return `<article class="feed-post"><button type="button" class="feed-post-main" data-act="feed-open-detail" data-id="${post.id}" data-index="${index}" aria-label="查看${post.title}详情">${art(post.kind)}<div class="media-copy"><strong>${post.title}</strong><p>${post.summary}</p></div></button><div class="feed-post-bottom"><span class="small">${post.author} · 周末手记</span>${btn((s.feedLiked||[]).includes(post.id)?'♥ 已收藏':'♡ 收藏','feed-like','text',`data-id="${post.id}" aria-pressed="${(s.feedLiked||[]).includes(post.id)}"`)}</div></article>`;}
function detailView(s){const post=postById(s.feedDetail);return output(`<article class="feed-detail">${btn('返回浏览','feed-close-detail','text')}<span class="small">${post.author} · 周末手记</span><h3>${post.title}</h3>${art(post.kind)}<p>${post.summary}</p><p>早一点出发，或者晚一点再走。把喜欢的风景留在眼前，不用赶去下一个目的地。</p><p>返回后保留浏览位置${s.feedDetailSource==='carousel'?'与当前轮播卡片':''}。</p>${btn((s.feedLiked||[]).includes(post.id)?'♥ 已收藏':'♡ 收藏','feed-like','secondary',`data-id="${post.id}" aria-pressed="${(s.feedLiked||[]).includes(post.id)}"`)}</article>`);}
function feed(s){if(s.feedDetail)return detailView(s);return output(`<div class="feed-page-top"><h3>周末发现</h3><span class="small">图文信息流</span></div><div class="feed-top-tabs"><strong>推荐</strong><span>按时间浏览</span></div><div class="feed-post-list">${posts.map((post,i)=>postCard(post,s,i)).join('')}</div><p class="feed-help">本次示例已到底。点卡片看详情，再返回试试原来的位置。</p>`);}
function carousel(s){
  if(s.feedDetail)return detailView(s);
  const index=clamp(Number(s.feedCarouselIndex)||0,0,2);
  return output(`<div class="feed-page-top"><h3>本周精选</h3><span class="small">${index+1} / 3</span></div><p class="feed-help">左右滑动卡片，也可点下方按钮切换。</p><div class="feed-carousel-viewport" data-feed-carousel data-feed-swipe="horizontal" aria-label="横向精选轮播">${posts.slice(0,3).map((post,i)=>`<div class="feed-carousel-slide" data-feed-slide="${i}" ${i===index?'':'inert'} aria-hidden="${i!==index}">${postCard(post,s,i)}</div>`).join('')}</div><div class="feed-carousel-controls">${btn('上一张','feed-carousel-previous','secondary',index===0?'disabled':'')}<div class="feed-carousel-dots">${[0,1,2].map(i=>`<button type="button" class="feed-carousel-dot" data-act="feed-carousel-select" data-index="${i}" aria-label="查看第 ${i+1} 张精选" aria-current="${i===index}"></button>`).join('')}</div>${btn('下一张','feed-carousel-next','secondary',index===2?'disabled':'')}</div><div class="box" style="margin-top:18px"><strong style="font-size:14px">一次只看一个主题</strong><p class="hint">卡片保持完整宽度，滑动揭示下一张。点进详情不会改掉轮播位置。</p></div>`);
}
const seenStories=s=>s.feedSeenStories||[];
const storyIsSeen=(s,person)=>stories.every((item,index)=>item.person!==person||seenStories(s).includes(index));
function storyTray(s){return `<div class="feed-page-top"><h3>朋友的周末</h3><span class="small">每人 2 条动态</span></div><div class="feed-story-tray">${['阿宁','小林','北北'].map((name,person)=>{const count=stories.filter((item,index)=>item.person===person&&!seenStories(s).includes(index)).length;return `<button type="button" class="feed-story-avatar ${storyIsSeen(s,person)?'is-seen':''}" data-act="feed-story-open" data-person="${person}" aria-label="查看${name}的动态，${count?'还有 '+count+' 条未看':'全部已看'}"><span class="feed-avatar-ring"><span>${name.slice(-1)}</span></span><span>${name}</span><small>${count?count+' 条未看':'已看'}</small></button>`}).join('')}</div><p class="feed-help">点头像连续浏览。蓝色外圈表示还有未看的动态，全部看过后外圈变淡。</p><div class="box">${art('blue')}<p class="hint">这是动态入口，不是普通图片轮播。打开后可以暂停、上一条、下一条和关闭。</p></div>`;}
function storyView(s){
  if(!s.open)return '';
  const index=clamp(Number(s.feedStoryIndex)||0,0,stories.length-1),item=stories[index];
  return `<section class="feed-story-view" role="dialog" aria-modal="true" aria-label="限时动态浏览" tabindex="-1"><div class="feed-story-progress">${stories.map((_,i)=>`<span><i data-feed-story-fill="${i}" style="width:${i<index?100:i===index?(s.feedStoryProgress||0):0}%"></i></span>`).join('')}</div><div class="feed-story-toolbar"><span class="small">${item.name} · 第 ${index%2+1} / 2 条</span>${btn('关闭','feed-story-close','text')}</div><div class="feed-story-image" data-feed-swipe="story-horizontal">${art(item.kind)}<div class="feed-story-caption"><strong>${item.title}</strong><p>${item.text}</p></div></div><div class="feed-story-buttons">${btn('上一条','feed-story-previous','secondary',index===0?'disabled':'')}${btn(s.feedStoryPaused?'继续':'暂停','feed-story-toggle','secondary')}${btn('下一条','feed-story-next','secondary',index===stories.length-1?'disabled':'')}</div><p class="feed-story-notice">${s.feedStoryEnded?'全部示例动态已看完。可以关闭或回看。':s.feedStoryPaused?'计时已暂停，内容不会自动前进。':'本地计时：每条 4 秒，可随时暂停或关闭。'}</p></section>`;
}
function storiesPage(s){return output(storyTray(s)+storyView(s));}
const playbackState=(s,index)=>!!s.feedPlaybackByIndex?.[index];
function fullscreenFeed(s){
  const active=clamp(Number(s.feedFullscreenIndex)||0,0,2);
  return output(`<div class="feed-vertical-viewport" data-feed-vertical data-feed-swipe="vertical" tabindex="0" aria-label="上下滑动的整屏内容">${posts.slice(0,3).map((post,index)=>`<article class="feed-full-item" data-feed-full-item="${index}" data-active="${index===active}" aria-hidden="${index!==active}" ${index===active?'':'inert'}>${art(post.kind)}<div class="feed-full-top"><span class="feed-full-label">周末片刻 · ${index+1} / 3</span><span class="feed-full-label">无真实视频</span></div><div class="feed-full-play">${btn(icon(playbackState(s,index)?'pause':'play'),'feed-video-toggle','icon',`data-index="${index}" aria-label="${playbackState(s,index)?'暂停':'播放'}当前模拟内容" aria-pressed="${playbackState(s,index)}"`)}</div><div class="feed-full-copy"><strong>${post.title}</strong><p>${post.summary}</p><p><span data-feed-video-status="${index}">${playbackState(s,index)?'模拟播放中':'已暂停'}</span> · <span data-feed-video-time="${index}">${s.feedVideoSeconds?.[index]||0}</span> 秒</p>${s.feedLastStoppedIndex!=null&&s.feedLastStoppedIndex!==index?'<p class="feed-full-stop-note">上一条已停止，新内容由你决定是否播放。</p>':''}</div><div class="feed-full-controls">${btn('上一条','feed-full-previous','secondary',index===0?'disabled':'')}<span class="small" style="align-self:center;color:white">上下滑动切换整屏</span>${btn('下一条','feed-full-next','secondary',index===2?'disabled':'')}</div></article>`).join('')}</div>`,{screenClass:'feed-full-screen',caption:''});
}

export function installFeedRefinements(views){Object.assign(views,{feed,carousel,stories:storiesPage,'fullscreen-feed':fullscreenFeed});}
function syncPosition(host){
  const type=getType(host),s=host.state;
  if(type==='carousel'&&!s.feedDetail){const viewport=host.shadowRoot?.querySelector('[data-feed-carousel]');if(viewport)viewport.scrollLeft=(s.feedCarouselIndex||0)*viewport.clientWidth;}
  if(type==='fullscreen-feed'){const viewport=host.shadowRoot?.querySelector('[data-feed-vertical]');if(viewport)viewport.scrollTop=(s.feedFullscreenIndex||0)*viewport.clientHeight;}
}
function render(host){host.render();syncPosition(host);return true;}
function markStorySeen(s,index){s.feedSeenStories=[...new Set([...(s.feedSeenStories||[]),index])];}
function runStoryClock(host){
  const s=host.state,token=(s.feedStoryToken||0)+1,index=s.feedStoryIndex||0,initial=s.feedStoryProgress||0,started=Date.now();
  s.feedStoryToken=token;s.feedStoryPaused=false;s.feedStoryEnded=false;
  const tick=()=>{
    if(s.feedStoryToken!==token||!s.open||s.feedStoryPaused||s.feedStoryIndex!==index)return;
    s.feedStoryProgress=Math.min(100,initial+(Date.now()-started)/storyDuration*100);
    const fill=host.shadowRoot?.querySelector(`[data-feed-story-fill="${index}"]`);if(fill)fill.style.width=s.feedStoryProgress+'%';
    if(s.feedStoryProgress>=100){if(index<stories.length-1){changeStory(host,index+1,false);return}s.feedStoryPaused=true;s.feedStoryEnded=true;render(host);return}
    host.later(tick,100);
  };
  host.later(tick,100);
}
function changeStory(host,index,paused=host.state.feedStoryPaused){
  const s=host.state;s.feedStoryToken=(s.feedStoryToken||0)+1;s.feedStoryIndex=clamp(index,0,stories.length-1);s.feedStoryProgress=0;s.feedStoryPaused=!!paused;s.feedStoryEnded=false;markStorySeen(s,s.feedStoryIndex);render(host);
  host.shadowRoot?.querySelector('.feed-story-view')?.focus({preventScroll:true});if(!paused)runStoryClock(host);return true;
}
function closeStories(host){
  const s=host.state;s.open=false;s.feedStoryToken=(s.feedStoryToken||0)+1;s.feedStoryPaused=true;
  host.nextScrollTop=host.feedStoryReturnScroll||0;render(host);
  host.shadowRoot?.querySelector(`[data-act="feed-story-open"][data-person="${s.feedStoryPerson||0}"]`)?.focus({preventScroll:true});return true;
}
function changeFullPage(host,index){
  const s=host.state,old=clamp(Number(s.feedFullscreenIndex)||0,0,2),next=clamp(index,0,2);
  if(old!==next){s.feedPlaybackByIndex={...(s.feedPlaybackByIndex||{}),[old]:false,[next]:false};s.feedVideoToken=(s.feedVideoToken||0)+1;s.feedLastStoppedIndex=old;s.feedFullscreenIndex=next;}
  return render(host);
}
function playFullItem(host){
  const s=host.state,index=clamp(Number(s.feedFullscreenIndex)||0,0,2),token=(s.feedVideoToken||0)+1;
  s.feedVideoToken=token;s.feedPlaybackByIndex={0:false,1:false,2:false,...s.feedPlaybackByIndex,[index]:true};
  for(const key of [0,1,2])if(key!==index)s.feedPlaybackByIndex[key]=false;
  render(host);
  const tick=()=>{if(s.feedVideoToken!==token||(s.feedFullscreenIndex||0)!==index||!playbackState(s,index))return;s.feedVideoSeconds={...(s.feedVideoSeconds||{}),[index]:(s.feedVideoSeconds?.[index]||0)+1};const time=host.shadowRoot?.querySelector(`[data-feed-video-time="${index}"]`);if(time)time.textContent=s.feedVideoSeconds[index];host.later(tick,1000)};
  host.later(tick,1000);
}
export function handleFeedAction(host,action,el){
  const s=host.state,type=getType(host);
  if(action==='close'&&type==='stories'&&s.open)return closeStories(host);
  if(!action?.startsWith('feed-'))return false;
  switch(action){
    case 'feed-open-detail':if(Date.now()<(host.feedSuppressDetailUntil||0))return true;host.feedReturnScroll=host.shadowRoot?.querySelector('.screen')?.scrollTop||0;s.feedDetail=el.dataset.id;s.feedDetailSource=type;host.nextScrollTop=0;return render(host);
    case 'feed-close-detail':{const id=s.feedDetail;s.feedDetail=null;host.nextScrollTop=host.feedReturnScroll||0;render(host);host.shadowRoot?.querySelector(`[data-act="feed-open-detail"][data-id="${id}"]`)?.focus({preventScroll:true});return true;}
    case 'feed-like':{const values=new Set(s.feedLiked||[]);values.has(el.dataset.id)?values.delete(el.dataset.id):values.add(el.dataset.id);s.feedLiked=[...values];break;}
    case 'feed-carousel-select':s.feedCarouselIndex=clamp(+el.dataset.index||0,0,2);break;
    case 'feed-carousel-next':s.feedCarouselIndex=clamp((s.feedCarouselIndex||0)+1,0,2);break;
    case 'feed-carousel-previous':s.feedCarouselIndex=clamp((s.feedCarouselIndex||0)-1,0,2);break;
    case 'feed-story-open':{const person=clamp(+el.dataset.person||0,0,2);host.feedStoryReturnScroll=host.shadowRoot?.querySelector('.screen')?.scrollTop||0;s.open=true;s.feedStoryPerson=person;const firstUnseen=stories.findIndex((story,index)=>story.person===person&&!seenStories(s).includes(index));return changeStory(host,firstUnseen>=0?firstUnseen:person*2,false);}
    case 'feed-story-close':return closeStories(host);
    case 'feed-story-next':return changeStory(host,(s.feedStoryIndex||0)+1);
    case 'feed-story-previous':return changeStory(host,(s.feedStoryIndex||0)-1);
    case 'feed-story-toggle':if(s.feedStoryPaused){if(s.feedStoryEnded)s.feedStoryProgress=0;runStoryClock(host);break}s.feedStoryPaused=true;s.feedStoryToken=(s.feedStoryToken||0)+1;break;
    case 'feed-full-next':return changeFullPage(host,(s.feedFullscreenIndex||0)+1);
    case 'feed-full-previous':return changeFullPage(host,(s.feedFullscreenIndex||0)-1);
    case 'feed-video-toggle':{const index=s.feedFullscreenIndex||0;if(+el.dataset.index!==index)return true;if(playbackState(s,index)){s.feedPlaybackByIndex={...s.feedPlaybackByIndex,[index]:false};s.feedVideoToken=(s.feedVideoToken||0)+1;break}playFullItem(host);return true;}
    default:return false;
  }
  return render(host);
}
export function handleFeedScroll(host,event){
  const el=event.target,type=getType(host);if(!el?.hasAttribute)return false;
  if(type==='carousel'&&el.hasAttribute('data-feed-carousel')){
    if(host.feedPointer)return true;
    const index=clamp(Math.round(el.scrollLeft/Math.max(1,el.clientWidth)),0,2);
    if(index!==(host.state.feedCarouselIndex||0)){host.state.feedCarouselIndex=index;render(host)}return true;
  }
  if(type==='fullscreen-feed'&&el.hasAttribute('data-feed-vertical')){
    if(host.feedPointer)return true;
    const index=clamp(Math.round(el.scrollTop/Math.max(1,el.clientHeight)),0,2);
    if(index!==(host.state.feedFullscreenIndex||0))changeFullPage(host,index);return true;
  }
  return false;
}
export function handleFeedPointer(host,eventType,event){
  if(eventType==='pointerdown'){
    const zone=event.target?.closest?.('[data-feed-swipe]');if(!zone)return false;
    const mode=zone.dataset.feedSwipe;
    const control=event.target.closest('button,input,select,textarea,a');
    if(control&&!(mode==='horizontal'&&control.matches('[data-act="feed-open-detail"]')))return false;
    const capture=control||zone;
    host.feedPointer={mode,target:zone,capture,pointerId:event.pointerId,x:event.clientX,y:event.clientY,left:zone.scrollLeft||0,top:zone.scrollTop||0,snap:zone.style.scrollSnapType,scrollBehavior:zone.style.scrollBehavior};
    if(mode==='horizontal'||mode==='vertical'){zone.style.scrollSnapType='none';zone.style.scrollBehavior='auto';}
    try{capture.setPointerCapture(event.pointerId)}catch{}
    return true;
  }
  const pointer=host.feedPointer;if(!pointer)return false;if(event.pointerId!=null&&event.pointerId!==pointer.pointerId)return false;
  const dx=event.clientX-pointer.x,dy=event.clientY-pointer.y;
  if(eventType==='pointermove'){
    if(pointer.mode==='horizontal'&&Math.abs(dx)>8){pointer.target.scrollLeft=pointer.left-dx;event.preventDefault?.();}
    else if(pointer.mode==='vertical'&&Math.abs(dy)>8){pointer.target.scrollTop=pointer.top-dy;event.preventDefault?.();}
    return true;
  }
  if(eventType==='pointerup'||eventType==='pointercancel'){
    host.feedPointer=null;try{pointer.capture.releasePointerCapture(pointer.pointerId)}catch{}
    if(pointer.mode==='horizontal'||pointer.mode==='vertical'){pointer.target.style.scrollSnapType=pointer.snap;pointer.target.style.scrollBehavior=pointer.scrollBehavior;}
    if(eventType==='pointercancel'){syncPosition(host);return true}
    if(pointer.mode==='horizontal'){
      if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){host.feedSuppressDetailUntil=Date.now()+350;host.state.feedCarouselIndex=clamp((host.state.feedCarouselIndex||0)+(dx<0?1:-1),0,2);render(host);event.preventDefault?.();return true}
      syncPosition(host);return true;
    }
    if(pointer.mode==='story-horizontal'){
      if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){changeStory(host,(host.state.feedStoryIndex||0)+(dx<0?1:-1));event.preventDefault?.();}return true;
    }
    if(pointer.mode==='vertical'){
      if(Math.abs(dy)>45&&Math.abs(dy)>Math.abs(dx)){changeFullPage(host,(host.state.feedFullscreenIndex||0)+(dy<0?1:-1));event.preventDefault?.();return true}
      syncPosition(host);return true;
    }
  }
  return false;
}
