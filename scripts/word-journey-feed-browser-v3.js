(async()=>{
  const results=[];
  const check=(name,pass,detail='')=>results.push({name,pass:!!pass,...(!pass?{detail}: {})});
  const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
  const until=async(test,timeout=6500)=>{const started=Date.now();while(!test()&&Date.now()-started<timeout)await wait(100);return test()};
  const mount=type=>{const d=document.createElement('app-demo');d.setAttribute('type',type);d.style.cssText='position:fixed;left:-9000px;top:0;width:320px;height:650px';document.body.append(d);return d};
  const act=(d,name,extra='')=>{const el=d.shadowRoot.querySelector(`[data-act="${name}"]${extra}`);if(!el)throw Error('Missing '+name+' '+extra);el.click();return el};
  const pointer=(el,type,x,y)=>el.dispatchEvent(new PointerEvent(type,{bubbles:true,pointerId:8,pointerType:'touch',clientX:x,clientY:y,buttons:type==='pointerup'?0:1}));
  const run=async(type,fn)=>{const d=mount(type);try{await fn(d)}catch(e){check(type+' scenario execution',false,e.stack||String(e))}finally{d.remove()}};
  await run('carousel',async d=>{
    let viewport=d.shadowRoot.querySelector('[data-feed-carousel]');const image=d.shadowRoot.querySelector('.feed-carousel-slide:not([inert]) .art');
    pointer(image,'pointerdown',220,150);pointer(image,'pointermove',90,150);check('carousel swipe physically moves horizontal viewport',viewport.scrollLeft>50);pointer(image,'pointerup',90,150);
    viewport=d.shadowRoot.querySelector('[data-feed-carousel]');check('carousel swipe selects next card',d.state.feedCarouselIndex===1);check('carousel lands at a full card boundary',Math.abs(viewport.scrollLeft-viewport.clientWidth)<3);
    const first=d.shadowRoot.querySelector('[data-feed-slide="0"]').getBoundingClientRect(),second=d.shadowRoot.querySelector('[data-feed-slide="1"]').getBoundingClientRect(),box=viewport.getBoundingClientRect();check('carousel second card is visibly at viewport origin',Math.abs(second.left-box.left)<3&&first.left<box.left-20);
    act(d,'feed-carousel-next');check('carousel visible next control works',d.state.feedCarouselIndex===2);await wait(400);act(d,'feed-open-detail','[data-id="bookshop"]');check('carousel card enters correct detail',d.state.feedDetail==='bookshop'&&d.shadowRoot.textContent.includes('藏在街角的书店'));act(d,'feed-close-detail');check('carousel return retains selected card',!d.state.feedDetail&&d.state.feedCarouselIndex===2);
    viewport=d.shadowRoot.querySelector('[data-feed-carousel]');viewport.scrollLeft=0;viewport.dispatchEvent(new Event('scroll'));check('native horizontal scroll updates selection',d.state.feedCarouselIndex===0);
  });
  await run('feed',d=>{
    const screen=d.shadowRoot.querySelector('.screen');screen.scrollTop=320;const before=screen.scrollTop;act(d,'feed-open-detail','[data-id="bookshop"]');check('feed item opens matching detail',d.state.feedDetail==='bookshop'&&d.shadowRoot.textContent.includes('藏在街角的书店'));act(d,'feed-close-detail');check('feed back preserves browsing scroll',Math.abs(d.shadowRoot.querySelector('.screen').scrollTop-before)<3);act(d,'feed-like','[data-id="coast"]');check('feed favorite stays independent of navigation',d.state.feedLiked.includes('coast')&&!d.state.feedDetail);
  });
  await run('stories',async d=>{
    check('stories expose three avatar entries',d.shadowRoot.querySelectorAll('.feed-story-avatar').length===3);act(d,'feed-story-open','[data-person="0"]');check('avatar opens first unseen story',d.state.open&&d.state.feedStoryIndex===0&&!!d.shadowRoot.querySelector('.feed-story-view'));
    await until(()=>d.state.feedStoryProgress>0,2500);act(d,'feed-story-toggle');const progress=d.state.feedStoryProgress,index=d.state.feedStoryIndex;await wait(500);check('story pause freezes timer and panel',d.state.feedStoryPaused&&d.state.feedStoryProgress===progress&&d.state.feedStoryIndex===index);act(d,'feed-story-toggle');await until(()=>d.state.feedStoryIndex===1,6500);check('story resume advances automatically',d.state.feedStoryIndex===1&&d.state.feedSeenStories.includes(0)&&d.state.feedSeenStories.includes(1));
    d.shadowRoot.querySelector('.feed-story-view').dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));check('story Escape closes view',!d.state.open&&!d.shadowRoot.querySelector('.feed-story-view'));check('seen avatar state is retained',d.shadowRoot.querySelector('[data-person="0"]').classList.contains('is-seen'));check('story close returns focus to avatar',d.shadowRoot.activeElement?.dataset.person==='0');
  });
  await run('fullscreen-feed',async d=>{
    let viewport=d.shadowRoot.querySelector('[data-feed-vertical]');const items=[...d.shadowRoot.querySelectorAll('.feed-full-item')],height=viewport.clientHeight;check('fullscreen feed has three true viewport-height pages',items.length===3&&height>200&&items.every(item=>Math.abs(item.getBoundingClientRect().height-height)<3));check('fullscreen page offsets are exactly one viewport apart',Math.abs(items[1].getBoundingClientRect().top-items[0].getBoundingClientRect().top-height)<3);
    act(d,'feed-video-toggle','[data-index="0"]');await until(()=>d.state.feedVideoSeconds?.[0]>0,2500);check('current full-page content can play',d.state.feedPlaybackByIndex?.[0]===true&&d.state.feedVideoSeconds?.[0]>0);
    const image=d.shadowRoot.querySelector('[data-feed-full-item="0"]>.art');pointer(image,'pointerdown',150,430);pointer(image,'pointermove',150,250);pointer(image,'pointerup',150,250);check('upward swipe advances entire page',d.state.feedFullscreenIndex===1);
    viewport=d.shadowRoot.querySelector('[data-feed-vertical]');check('full-page swipe lands one viewport down',Math.abs(viewport.scrollTop-viewport.clientHeight)<3);check('leaving content stops previous playback',d.state.feedPlaybackByIndex?.[0]===false&&d.state.feedPlaybackByIndex?.[1]===false);
    const old=d.state.feedVideoSeconds[0];await wait(400);check('off-screen playback counter remains stopped',d.state.feedVideoSeconds[0]===old);act(d,'feed-video-toggle','[data-index="1"]');check('only the new current item may play',d.state.feedPlaybackByIndex[1]&&!d.state.feedPlaybackByIndex[0]);
    viewport=d.shadowRoot.querySelector('[data-feed-vertical]');viewport.scrollTop=2*viewport.clientHeight;viewport.dispatchEvent(new Event('scroll'));check('native vertical scroll updates active full page',d.state.feedFullscreenIndex===2);check('native scroll also stops previous item',d.state.feedPlaybackByIndex[1]===false);d.shadowRoot.querySelector('[data-active="true"] [data-act="feed-full-previous"]').click();check('visible previous control remains available',d.state.feedFullscreenIndex===1);
  });
  return JSON.stringify({checks:results.length,passed:results.filter(x=>x.pass).length,failed:results.filter(x=>!x.pass),results,scope:'real browser DOM, synthetic pointer-event paths, native scroll events and local timers; no real media streams'});
})()
