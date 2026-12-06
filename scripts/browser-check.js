(async()=>{
  const {terms,stages,categories,promptFor}=await import('/data.js');
  const {lessons}=await import('/lessons.js');
  const {route:renderRoute}=await import('/app.js');
  const results=[],errors=[];
  const assert=(name,value,detail='')=>results.push({name,pass:!!value,...(!value?{detail}: {})});
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const onError=e=>errors.push(e.message||String(e.reason));
  window.addEventListener('error',onError);window.addEventListener('unhandledrejection',onError);
  const mount=type=>{const d=document.createElement('app-demo');d.setAttribute('type',type);d.style.cssText='position:fixed;left:-9000px;width:300px;height:450px';document.body.append(d);return d};
  const click=(d,selector)=>{const el=d.shadowRoot.querySelector(selector);if(!el)throw new Error(typeOf(d)+' missing '+selector);el.click()};
  const typeOf=d=>d.getAttribute('type');
  const input=(d,key,value)=>{const el=d.shadowRoot.querySelector(`[data-bind="${key}"]`);el.value=value;el.dispatchEvent(new Event('input',{bubbles:true}))};
  // Keep route navigation below Chromium's IPC flood threshold during the all-term sweep.
  const visit=async hash=>{history.replaceState(null,'','#'+hash);renderRoute();await wait(60)};
  for(const t of terms){for(const platform of ['ios','android']){const d=mount(t.demo);d.setAttribute('platform',platform);assert('render '+platform+' '+t.id,!!d.shadowRoot.querySelector('.screen')&&!d.shadowRoot.textContent.includes('示例暂不可用'));d.remove()}}
  let d=mount('bottom-nav');click(d,'[data-set="tab:2"]');assert('bottom navigation changes selected destination',d.state.tab===2&&d.shadowRoot.textContent.includes('消息'));d.remove();
  d=mount('bottom-picker');click(d,'[data-act="open"]');const choice=d.shadowRoot.querySelector('[value="1"]');choice.checked=true;choice.dispatchEvent(new Event('change',{bubbles:true}));click(d,'[data-act="close"]');assert('picker cancel preserves old value',d.state.selected===0);click(d,'[data-act="open"]');const c2=d.shadowRoot.querySelector('[value="2"]');c2.checked=true;c2.dispatchEvent(new Event('change',{bubbles:true}));click(d,'[data-act="confirm-overlay"]');assert('picker confirm commits selected value',d.state.selected===2);d.remove();
  d=mount('filter');click(d,'[data-act="open"]');let chk=d.shadowRoot.querySelector('[value="1"]');chk.checked=true;chk.dispatchEvent(new Event('change',{bubbles:true}));click(d,'[data-act="close"]');assert('filter cancel does not apply draft',!(d.state.appliedFilters||[]).length);click(d,'[data-act="open"]');chk=d.shadowRoot.querySelector('[value="0"]');chk.checked=true;chk.dispatchEvent(new Event('change',{bubbles:true}));click(d,'[data-act="apply-filters"]');assert('filter apply commits conditions',d.state.appliedFilters.length===1&&d.state.appliedFilters[0]===0);d.remove();
  d=mount('stepper');click(d,'[data-count="qty:1:1:9"]');assert('stepper increment',d.state.qty===2);click(d,'[data-count="qty:-1:1:9"]');assert('stepper minimum disables decrement',d.state.qty===1&&d.shadowRoot.querySelector('[data-count="qty:-1:1:9"]').disabled);d.remove();
  d=mount('range-slider');input(d,'low',490);assert('range bounds cannot cross',d.state.low<=400);d.remove();
  d=mount('validation');input(d,'email','bad-address');click(d,'[data-act="validate"]');assert('invalid email gives local field error',d.state.error);input(d,'email','a@example.com');click(d,'[data-act="validate"]');assert('valid email clears error',!d.state.error);d.remove();
  d=mount('date');assert('unavailable dates are disabled',d.shadowRoot.querySelector('[data-day="3"]').disabled);click(d,'[data-day="12"]');assert('date selection updates value',d.state.day===12);d.remove();
  d=mount('date-range');click(d,'[data-day="20"]');click(d,'[data-day="10"]');assert('reverse date selection produces ordered range',d.state.day===10&&d.state.end===20);d.remove();
  d=mount('inline-edit');click(d,'[data-act="edit"]');input(d,'nickname','新名字');click(d,'[data-act="cancel-edit"]');assert('inline edit cancellation preserves name',!d.state.savedName);click(d,'[data-act="edit"]');input(d,'nickname','新名字');click(d,'[data-act="save-edit"]');assert('inline edit saves on confirmation',d.state.savedName==='新名字');d.remove();
  d=mount('swipe');click(d,'[data-act="reveal"]');click(d,'[data-act="delete"]');assert('swipe delete removes row',d.state.deleted);click(d,'[data-act="undo"]');assert('undo restores removed row',!d.state.deleted);d.remove();
  d=mount('reorder');click(d,'[data-act="form-reorder-toggle"]');click(d,'[data-index="1"]');assert('accessible reorder changes order',d.state.order[0]==='海边散步');d.remove();
  d=mount('chat');input(d,'chatMessage','测试消息');click(d,'[data-act="state-chat-send"]');assert('chat sends local message and clears composer',d.state.chatMessages[0]==='测试消息'&&d.state.chatMessage==='');d.remove();
  d=mount('stream');click(d,'[data-act="state-stream-start"]');await wait(180);click(d,'[data-act="state-stream-stop"]');const stopped=d.state.streamText;await wait(140);assert('stop streaming freezes output',!d.state.streaming&&d.state.streamText===stopped);d.remove();
  d=mount('cancel-task');click(d,'[data-act="progress"]');await wait(180);click(d,'[data-act="cancel-task"]');const progress=d.state.progress;await wait(180);assert('cancel stops simulated task progress',d.state.canceled&&!d.state.running&&d.state.progress===progress);d.remove();
  d=mount('dark-mode');click(d,'[data-act="dark"]');assert('dark mode changes semantic surface',!!d.shadowRoot.querySelector('.demo-root.dark'));d.remove();
  d=mount('primary-button');d.remove();document.body.append(d);click(d,'[data-act="misc-submit"]');assert('reconnected demo remains usable',d.state.miscSubmitPhase==='loading');d.remove();
  let broken=[];
  for(const t of terms){await visit('/term/'+t.id);if(document.querySelector('h1')?.textContent!==t.name)broken.push(t.id);if(!document.querySelector('#prompt-text')?.textContent.includes(t.en))broken.push(t.id+' prompt')}
  assert('every term detail route resolves',!broken.length,broken.join(','));
  for(const s of stages){await visit('/stage/'+s.id);assert('stage '+s.id+' contains every assigned term',document.querySelectorAll('.vocab-card').length===terms.filter(t=>t.stage===s.id).length)}
  for(const stage of stages){
    await visit('/stage/'+stage.id);
    const cards=[...document.querySelectorAll('.vocab-card')];
    assert('stage '+stage.id+' prompts default to collapsed with correct content',cards.every(c=>c.querySelector('.card-prompt-body')?.hidden&&c.querySelector('.card-prompt-text')?.textContent===promptFor(terms.find(t=>t.id===c.id))));
    assert('stage '+stage.id+' card fields are present',cards.every(c=>[...c.querySelectorAll('.card-facts dt')].map(x=>x.textContent).join(',')==='常见别名,何时使用,怎么描述'));
    assert('stage '+stage.id+' copy controls are accessible icons',cards.every(c=>{const b=c.querySelector('[data-copy-term]');return b&&b.textContent.trim()===''&&b.querySelector('svg')&&b.getAttribute('aria-label')}));
  }
  await visit('/lexicon');
  const firstCard=document.querySelector('.vocab-card');
  const toggle=firstCard.querySelector('[data-toggle-prompt]');toggle.click();assert('prompt expands downwards',!firstCard.querySelector('.card-prompt-body').hidden&&toggle.getAttribute('aria-expanded')==='true');toggle.click();assert('prompt collapses while copy remains available',firstCard.querySelector('.card-prompt-body').hidden&&firstCard.querySelector('[data-copy-term]').getBoundingClientRect().height>0);
  const clipboardDescriptor=Object.getOwnPropertyDescriptor(navigator.clipboard,'writeText');
  let copiedPrompt='';
  Object.defineProperty(navigator.clipboard,'writeText',{configurable:true,value:async text=>{copiedPrompt=text}});
  firstCard.querySelector('[data-copy-term]').click();
  await Promise.resolve();await Promise.resolve();
  assert('card icon copies exactly the displayed prompt',copiedPrompt===firstCard.querySelector('.card-prompt-text').textContent);
  if(clipboardDescriptor)Object.defineProperty(navigator.clipboard,'writeText',clipboardDescriptor);else delete navigator.clipboard.writeText;
  assert('no text copy buttons remain',![...document.querySelectorAll('[data-copy-term],[data-copy-current],[data-copy-exercise]')].some(b=>b.textContent.trim()));
  for(const l of lessons){await visit('/lesson/'+l.id);assert('lesson '+l.id+' has complete sections and quiz',document.querySelectorAll('.lesson-section').length===4&&document.querySelectorAll('[data-quiz]').length===3);const b=document.querySelector(`[data-quiz="${l.quiz.answer}"]`);b.click();assert('lesson '+l.id+' quiz feedback',document.querySelector('#quiz-feedback').textContent.startsWith('答对了'))}
  await visit('/lexicon');let search=document.querySelector('#lexicon-search');search.value='OTP';search.dispatchEvent(new Event('input',{bubbles:true}));await wait(180);assert('lexicon prioritizes exact English alias over contextual mentions',document.querySelector('.vocab-card')?.id==='otp-input');
  await visit('/lexicon?category=overlays');assert('category filter only returns matching group',[...document.querySelectorAll('.vocab-card')].every(x=>terms.find(t=>t.id===x.id).category==='overlays'));
  await visit('/lexicon?page=2');assert('pagination shows next unique batch',document.querySelector('.vocab-card')?.id===terms[12].id);
  document.querySelector('[data-search]').click();let global=document.querySelector('#global-search');global.value='左滑';global.dispatchEvent(new Event('input',{bubbles:true}));await wait(140);assert('global search finds common Chinese aliases',!!document.querySelector('#search-results a[href="#/term/swipe-actions"]'));document.querySelector('[data-close-search]').click();
  await visit('/term/modal-sheet');document.querySelector('[data-platform="android"]').click();assert('Android teaching style switch',!!document.querySelector('app-demo').shadowRoot.querySelector('.android'));document.querySelector('#prompt-language').value='en';document.querySelector('#prompt-language').dispatchEvent(new Event('change',{bubbles:true}));assert('English prompt contains no untranslated Chinese',!/[\u4e00-\u9fff]/.test(document.querySelector('#prompt-text').textContent));
  assert('detail fields precede Prompt',!!(document.querySelector('.term-facts').compareDocumentPosition(document.querySelector('.prompt-panel'))&Node.DOCUMENT_POSITION_FOLLOWING));
  assert('all English templates are English',terms.every(t=>!/[\u4e00-\u9fff]/.test(promptFor(t,'both','en'))));
  assert('no uncaught browser exceptions',errors.length===0,errors.join(';'));
  await visit('/');
  window.removeEventListener('error',onError);window.removeEventListener('unhandledrejection',onError);
  return JSON.stringify({checks:results.length,passed:results.filter(x=>x.pass).length,failed:results.filter(x=>!x.pass),errors,terms:terms.length,categories:categories.length,lessons:lessons.length});
})()
