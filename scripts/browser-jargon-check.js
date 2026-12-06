(async()=>{
  const {terms}=await import('/data.js');
  const {workTerms,termWorkTerms,flowWorkTerms}=await import('/work-terms.js');
  const {route}=await import('/app.js');
  const results=[],errors=[];
  const assert=(name,value,detail='')=>results.push({name,pass:!!value,...(!value?{detail}:{})});
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const visit=async path=>{history.replaceState(null,'','#'+path);route();await wait(30)};
  const onError=e=>errors.push(e.message||String(e.reason));
  window.addEventListener('error',onError);window.addEventListener('unhandledrejection',onError);
  for(const [id,words] of Object.entries(termWorkTerms)){
    await visit('/term/'+id);
    const facts=document.querySelector('.term-facts'),section=document.querySelector('.work-terms'),prompt=document.querySelector('.prompt-panel');
    assert(id+' related definitions and original four fields are present',section.querySelectorAll('.work-term').length===words.length&&facts.querySelectorAll('dt').length===4);
    assert(id+' order is facts, related terms, Prompt',!!(facts.compareDocumentPosition(section)&Node.DOCUMENT_POSITION_FOLLOWING)&&!!(section.compareDocumentPosition(prompt)&Node.DOCUMENT_POSITION_FOLLOWING));
    assert(id+' references are external HTTPS links',[...section.querySelectorAll('.work-term-source')].every(a=>a.protocol==='https:'&&a.target==='_blank'));
  }
  for(const [id,w] of Object.entries(workTerms)){
    const parent=Object.entries(termWorkTerms).find(([,words])=>words.includes(id))[0];
    await visit('/lexicon?q='+encodeURIComponent(w.label));
    const link=[...document.querySelectorAll('.card-work-match')].find(a=>a.getAttribute('href')===`#/term/${parent}?jargon=${id}`);
    assert(id+' can be found by its working name',!!link);
    if(link){link.click();await wait(35)}else await visit(`/term/${parent}?jargon=${id}`);
    const target=document.getElementById('work-term-'+id);
    assert(id+' contextual link focuses the matching definition',target?.classList.contains('highlighted')&&document.activeElement===target&&target.getBoundingClientRect().top>=70&&target.getBoundingClientRect().top<innerHeight);
  }
  await visit('/pages');
  const guides=[...document.querySelectorAll('.journey-guide')];
  assert('all eight flows expose contextual terms',guides.length===8&&guides.every(g=>g.querySelector('.flow-work-terms a')));
  const flowLinks=[...document.querySelectorAll('.flow-work-terms a')].map(a=>({href:a.getAttribute('href'),text:a.textContent}));
  assert('flow links include all curated terms',flowLinks.length===Object.values(flowWorkTerms).flat().length);
  for(const link of flowLinks){await visit(link.href.slice(1));assert('flow target '+link.text,!!document.querySelector('.work-term.highlighted')&&document.activeElement.classList.contains('work-term'))}
  for(const [query,parent,key] of [['POI','location-picker','poi'],['3DS','cashier-page','3ds'],['3DS2','cashier-page','3ds'],['PDP','product-detail-page','pdp'],['RTE','rich-text-editor','rte'],['i18n','text-overflow','i18n'],['OIDC','login-page','oidc'],['SSE','streaming-message','sse'],['QR','qr-scanner','qr'],['Meatballs','overflow-menu','overflow-names']]){
    document.querySelector('[data-search]').click();
    const input=document.querySelector('#global-search');input.value=query;input.dispatchEvent(new Event('input',{bubbles:true}));await wait(150);
    const a=document.querySelector(`#search-results a[href="#/term/${parent}?jargon=${key}"]`);
    assert('global search '+query+' labels contextual match',a?.querySelector('.search-work-match')?.textContent.includes(workTerms[key].label));
    if(a){a.click();await wait(40);assert('global search '+query+' opens specific definition',!document.querySelector('#search-dialog').open&&!!document.getElementById('work-term-'+key)?.classList.contains('highlighted'))}else document.querySelector('[data-close-search]').click();
  }
  for(const [query,parent] of [['OTP','otp-input'],['PDP','product-detail-page'],['RTE','rich-text-editor']]){await visit('/lexicon?q='+query);assert(query+' exact alias ranks first',document.querySelector('.vocab-card')?.id===parent)}
  const term=id=>terms.find(t=>t.id===id);
  assert('POI is explained as a place, not a picker alias',!term('location-picker').aliases.includes('POI')&&term('location-picker').workTermIds.includes('poi'));
  assert('3DS is explained as authentication, not a cashier alias',!term('cashier-page').aliases.includes('3DS')&&term('cashier-page').workTermIds.includes('3ds'));
  for(const [id,bad] of [['text-button','Ghost Button'],['filter-chips','Choice Chips'],['edge-back','Predictive Back']])assert(id+' removes misleading synonym while preserving lookup',!term(id).aliases.includes(bad)&&term(id).workTermIds.length>0);
  assert('no uncaught browser errors',errors.length===0,errors.join(';'));
  window.removeEventListener('error',onError);window.removeEventListener('unhandledrejection',onError);
  return {checks:results.length,passed:results.filter(r=>r.pass).length,failed:results.filter(r=>!r.pass),errors,definitions:Object.keys(workTerms).length,annotatedTerms:Object.keys(termWorkTerms).length,flowLinks:flowLinks.length};
})()
