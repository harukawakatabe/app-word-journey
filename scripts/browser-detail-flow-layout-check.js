(async()=>{
  const {route}=await import('/app.js');
  const wait=ms=>new Promise(r=>setTimeout(r,ms)),results=[];
  const check=(name,pass,detail='')=>results.push({name,pass:!!pass,...(!pass?{detail}:{})});
  const visit=async p=>{history.replaceState(null,'','#'+p);route();await wait(90)};
  await document.fonts.ready;
  await visit('/term/login-page?flow=identity');
  let nav=document.querySelector('.detail-flow');
  check('collapsed flow is compact',nav.getBoundingClientRect().height<110);
  check('default flow does not cover term title',document.querySelector('.term-title').getBoundingClientRect().top>nav.getBoundingClientRect().bottom);
  nav.querySelector('[data-flow-toggle]').click();
  check('expanded flow has no horizontal overflow',nav.querySelector('.detail-flow-panel').scrollWidth<=nav.querySelector('.detail-flow-panel').clientWidth+1);
  nav.querySelector('[data-flow-pin]').click();window.scrollTo({top:850,behavior:'instant'});await wait(90);
  const bounds=nav.getBoundingClientRect(),header=document.querySelector('.site-header').getBoundingClientRect();
  check('pinned flow stays below header',Math.abs(bounds.top-header.bottom-8)<2);
  check('pinned flow leaves reading space',bounds.bottom<innerHeight-70,String(bounds.bottom));
  await visit('/term/cashier-page?flow=orders&jargon=3ds');nav=document.querySelector('.detail-flow');
  const target=document.getElementById('work-term-3ds').getBoundingClientRect();
  check('jargon target is not covered by pinned flow',target.top>=nav.getBoundingClientRect().bottom-1&&target.top<innerHeight,String(target.top));
  check('all content fits viewport width',document.documentElement.scrollWidth<=innerWidth+1);
  nav.querySelector('[data-flow-pin]').click();
  await visit('/term/safe-area');const body=document.querySelector('#detail-prompt-body'),before=document.querySelector('.prompt-panel').getBoundingClientRect().height;
  document.querySelector('[data-detail-prompt-toggle]').click();
  check('Prompt fold reduces occupied height',body.hidden&&document.querySelector('.prompt-panel').getBoundingClientRect().height<before-50);
  check('copy remains available in compact Prompt header',document.querySelector('[data-copy-current]').getBoundingClientRect().width>0&&document.documentElement.scrollWidth<=innerWidth+1);
  return {width:innerWidth,height:innerHeight,checks:results.length,passed:results.filter(r=>r.pass).length,failed:results.filter(r=>!r.pass),results};
})()
