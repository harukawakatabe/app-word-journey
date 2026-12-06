(async()=>{
  const {route}=await import('/app.js');
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  await document.fonts.ready;
  const paths=['/','/stage/start','/stage/guide','/stage/dialogue','/stage/respond','/stage/present','/stage/arrive','/lexicon?q=PDP','/lexicon?q=RTE','/lexicon?q=3DS'];
  const routes=[];
  for(const path of paths){
    history.replaceState(null,'','#'+path);route();await wait(65);
    const extras=[...document.querySelectorAll('[data-extra-alias]')],visible=extras.filter(e=>!e.hidden),groups=[...new Set(extras.map(e=>e.parentElement))];
    const cards=[...document.querySelectorAll('.vocab-card')],before=cards.map(c=>c.getBoundingClientRect().height);
    const oneLine=visible.every(e=>e.parentElement.getBoundingClientRect().height<=parseFloat(getComputedStyle(e.parentElement).lineHeight)+.5);
    const singleCandidate=groups.every(g=>[...g.querySelectorAll('[data-extra-alias]')].filter(e=>!e.hidden).length<=1);
    visible.forEach(e=>e.hidden=true);
    const grew=cards.filter((c,i)=>before[i]>c.getBoundingClientRect().height+.5).map(c=>c.id);
    visible.forEach(e=>e.hidden=false);
    routes.push({path,candidates:extras.length,visible:visible.length,oneLine,singleCandidate,cardHeightIncreased:grew,pageOverflow:document.documentElement.scrollWidth>innerWidth+1});
  }
  return {width:innerWidth,routes,passed:routes.every(r=>r.oneLine&&r.singleCandidate&&!r.cardHeightIncreased.length&&!r.pageOverflow)};
})()
