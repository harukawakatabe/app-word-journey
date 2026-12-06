(async()=>{
  const {terms,promptFor}=await import('/data.js'),{pageJourneys}=await import('/terms-pages.js'),{relatedFlows}=await import('/detail-flow.js'),{route}=await import('/app.js');
  const results=[],errors=[];
  const check=(name,pass,detail='')=>results.push({name,pass:!!pass,...(!pass?{detail}:{})});
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const visit=async p=>{history.replaceState(null,'','#'+p);route();await wait(65)};
  const nav=()=>document.querySelector('.detail-flow'),panel=()=>nav()?.querySelector('.detail-flow-panel');
  const onError=e=>errors.push(e.message||String(e.reason));
  window.addEventListener('error',onError);window.addEventListener('unhandledrejection',onError);
  for(const j of pageJourneys){
    for(const [i,s] of j.steps.entries()){
      await visit(`/term/${s.term}?flow=${j.id}`);
      check(j.id+' step '+(i+1)+' starts collapsed',panel()?.hidden&&nav().querySelector('[data-flow-toggle]').getAttribute('aria-expanded')==='false');
      check(j.id+' current step '+(i+1),nav().querySelector('[aria-current=step]')?.getAttribute('href')===`#/term/${s.term}?flow=${j.id}`);
      check(j.id+' sequence '+(i+1),[...nav().querySelectorAll('.detail-flow-steps a')].every((a,n)=>a.getAttribute('href')===`#/term/${j.steps[n].term}?flow=${j.id}`));
    }
  }
  for(const t of terms){await visit('/term/'+t.id);check(t.id+' related flow presence is correct',!!nav()===!!relatedFlows(t.id).length);check(t.id+' detail Prompt defaults expanded',!document.querySelector('#detail-prompt-body').hidden&&document.querySelector('[data-detail-prompt-toggle]').getAttribute('aria-expanded')==='true')}
  await visit('/term/login-page?flow=identity');
  let n=nav(),body=panel(),gridTop=document.querySelector('.term-detail-grid').getBoundingClientRect().top;
  n.dispatchEvent(new PointerEvent('pointerenter',{pointerType:'mouse'}));
  check('mouse hover previews complete flow',!body.hidden&&n.querySelector('[data-flow-toggle]').getAttribute('aria-expanded')==='true');
  check('hover preview does not push detail content',Math.abs(gridTop-document.querySelector('.term-detail-grid').getBoundingClientRect().top)<1);
  n.dispatchEvent(new PointerEvent('pointerleave',{pointerType:'mouse'}));check('leaving preview collapses it',body.hidden);
  n.querySelector('[data-flow-toggle]').click();document.body.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,pointerType:'mouse'}));check('outside click closes an unpinned popover',body.hidden);
  n.dispatchEvent(new PointerEvent('pointerenter',{pointerType:'touch'}));check('touch hover does not consume first tap',body.hidden);
  n.querySelector('[data-flow-toggle]').click();check('explicit toggle opens flow',!body.hidden);
  n.dispatchEvent(new PointerEvent('pointerleave',{pointerType:'mouse'}));check('explicitly opened flow survives pointer leave',!body.hidden);
  n.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));check('Escape dismisses flow and restores focus',body.hidden&&document.activeElement===n.querySelector('[data-flow-toggle]'));
  n.querySelector('[data-flow-toggle]').click();n.querySelector('[data-flow-pin]').click();n.dispatchEvent(new PointerEvent('pointerleave',{pointerType:'mouse'}));
  document.body.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,pointerType:'mouse'}));check('pinned popover survives outside click',!body.hidden);
  check('pin holds flow open',!body.hidden&&n.classList.contains('is-pinned')&&n.querySelector('[data-flow-pin]').getAttribute('aria-pressed')==='true');
  window.scrollTo({top:800,behavior:'instant'});await wait(80);
  check('pinned flow sticks below site header',Math.abs(n.getBoundingClientRect().top-(document.querySelector('.site-header').getBoundingClientRect().bottom+8))<2,String(n.getBoundingClientRect().top));
  n.querySelectorAll('.detail-flow-steps a')[2].click();await wait(100);
  check('next term retains selected identity flow',location.hash==='#/term/otp-input?flow=identity'&&nav().querySelector('[aria-current=step]')?.textContent.includes('验证码输入'));
  check('pin survives next term navigation',nav().classList.contains('is-pinned')&&!panel().hidden);
  nav().querySelector('[data-flow-toggle]').click();check('pinned flow can collapse while staying sticky',panel().hidden&&nav().classList.contains('is-pinned'));
  nav().querySelector('[data-flow-toggle]').click();nav().querySelector('[data-flow-pin]').click();check('unpin returns to icon',panel().hidden&&!nav().classList.contains('is-pinned'));
  await visit('/term/cashier-page?flow=orders');
  check('shared term honors incoming flow',nav().querySelector('select').value==='orders'&&nav().querySelector('[aria-current=step] .flow-step-number').textContent==='3');
  const demo=document.querySelector('app-demo'),prompt=document.querySelector('#prompt-text');
  nav().querySelector('[data-flow-toggle]').click();
  const select=nav().querySelector('select');select.value='commerce';select.dispatchEvent(new Event('change',{bubbles:true}));
  check('flow switch changes current position and URL',nav().querySelector('[aria-current=step] .flow-step-number').textContent==='4'&&new URLSearchParams(location.hash.split('?')[1]).get('flow')==='commerce');
  check('flow switch preserves demo and Prompt nodes',document.querySelector('app-demo')===demo&&document.querySelector('#prompt-text')===prompt);
  await visit('/term/cashier-page?flow=orders');nav().querySelector('[data-flow-toggle]').click();nav().querySelector('.detail-flow-steps a').click();await wait(100);
  check('step link retains alternate orders context',location.hash==='#/term/order-list-page?flow=orders');
  await visit('/term/rich-text-editor?flow=creation');check('related component is not a fabricated numbered step',!!nav()&&!nav().querySelector('[aria-current=step]')&&nav().querySelector('.detail-flow-progress').textContent.includes('相关词条'));
  await visit('/term/login-page?flow=not-a-flow');check('invalid flow gracefully chooses relevant flow',nav().querySelector('.detail-flow-name').textContent==='注册与登录');
  await visit('/term/safe-area');check('unrelated term has no flow navigator',!nav());
  const button=document.querySelector('[data-detail-prompt-toggle]'),text=document.querySelector('#prompt-text').textContent;
  button.click();check('Prompt collapses including platform and language controls',document.querySelector('#detail-prompt-body').hidden&&button.getAttribute('aria-expanded')==='false');
  check('copy icon stays visible when Prompt is collapsed',document.querySelector('[data-copy-current]').getBoundingClientRect().height>0);
  let copied='';const descriptor=Object.getOwnPropertyDescriptor(navigator.clipboard,'writeText');Object.defineProperty(navigator.clipboard,'writeText',{configurable:true,value:async v=>{copied=v}});
  document.querySelector('[data-copy-current]').click();await wait(20);check('collapsed Prompt copies full content',copied===text);
  button.click();check('Prompt reopens without losing content',!document.querySelector('#detail-prompt-body').hidden&&document.querySelector('#prompt-text').textContent===text);
  const language=document.querySelector('#prompt-language');language.value='en';language.dispatchEvent(new Event('change',{bubbles:true}));const scope=document.querySelector('#prompt-scope');scope.value='android';scope.dispatchEvent(new Event('change',{bubbles:true}));
  button.click();document.querySelector('[data-copy-current]').click();await wait(20);
  check('collapsed copy respects current platform and language',copied===promptFor(terms.find(t=>t.id==='safe-area'),'android','en')&&!/[\u4e00-\u9fff]/.test(copied));
  if(descriptor)Object.defineProperty(navigator.clipboard,'writeText',descriptor);else delete navigator.clipboard.writeText;
  await visit('/term/otp-input?flow=identity');check('new detail resets Prompt to default expanded',!document.querySelector('#detail-prompt-body').hidden&&document.querySelector('#prompt-language').value==='zh');
  await visit('/pages');check('hub step links carry their flow context',[...document.querySelectorAll('.journey-guide')].every((el,i)=>[...el.querySelectorAll('ol a')].every(a=>new URLSearchParams(a.getAttribute('href').split('?')[1]).get('flow')===pageJourneys[i].id)));
  check('no uncaught browser errors',errors.length===0,errors.join(';'));
  window.removeEventListener('error',onError);window.removeEventListener('unhandledrejection',onError);
  return {checks:results.length,passed:results.filter(r=>r.pass).length,failed:results.filter(r=>!r.pass),errors,relatedTermCount:terms.filter(t=>relatedFlows(t.id).length).length};
})()
