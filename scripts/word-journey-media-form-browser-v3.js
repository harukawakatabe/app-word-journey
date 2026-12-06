(async()=>{
  const results=[];
  const check=(name,pass,detail='')=>results.push({name,pass:!!pass,...(!pass?{detail}: {})});
  const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
  const until=async(test,timeout=8000)=>{const start=Date.now();while(!test()&&Date.now()-start<timeout)await wait(100);return test()};
  const mount=type=>{const d=document.createElement('app-demo');d.setAttribute('type',type);d.style.cssText='position:fixed;left:-9000px;top:0;width:320px;height:650px';document.body.append(d);return d};
  const run=async(type,fn)=>{const d=mount(type);try{await fn(d)}catch(e){check(type+' scenario execution',false,e.stack||String(e))}finally{d.remove()}};
  const click=(d,selector)=>{const el=d.shadowRoot.querySelector(selector);if(!el)throw Error('Missing '+selector);el.click();return el};
  const act=(d,name,extra='')=>click(d,`[data-act="${name}"]${extra}`);
  const input=(d,key,value)=>{const el=d.shadowRoot.querySelector(`[data-bind="${key}"]`);if(!el)throw Error('Missing input '+key);el.value=value;el.dispatchEvent(new Event('input',{bubbles:true}));return el};
  const pointer=(el,type,x,y)=>el.dispatchEvent(new PointerEvent(type,{bubbles:true,pointerId:7,pointerType:'touch',clientX:x,clientY:y,buttons:type==='pointerup'?0:1}));
  await run('photo-picker',d=>{
    act(d,'media-photo-toggle','[data-index="0"]');act(d,'media-photo-cancel');check('photo picker cancel does not commit',!d.state.mediaCommittedPhotos?.length);
    act(d,'media-photo-open');act(d,'media-photo-toggle','[data-index="0"]');act(d,'media-photo-toggle','[data-index="2"]');act(d,'media-photo-confirm');check('photo picker confirms selected set',d.state.mediaCommittedPhotos?.join(',')==='0,2');
    act(d,'media-photo-open');act(d,'media-photo-toggle','[data-index="0"]');act(d,'media-photo-cancel');check('photo cancel preserves previous confirmation',d.state.mediaCommittedPhotos?.join(',')==='0,2');
  });
  await run('camera',d=>{
    act(d,'media-camera-capture');check('camera waits for explicit use',d.state.mediaCameraStage==='captured'&&!d.state.mediaCameraCommitted);
    act(d,'media-camera-retake');check('camera retakes in viewfinder',d.state.mediaCameraStage==='viewfinder');act(d,'media-camera-capture');act(d,'media-camera-use');check('camera use confirms local picture',d.state.mediaCameraCommitted&&d.state.mediaCameraStage==='used');act(d,'media-camera-open');act(d,'media-camera-cancel');check('camera cancel preserves earlier picture',d.state.mediaCameraCommitted);
  });
  await run('scanner',d=>{
    act(d,'media-scan-fail');check('scanner exposes failure and manual alternative',d.state.mediaScanStage==='error'&&!!d.shadowRoot.querySelector('[data-act="media-scan-manual"]'));
    act(d,'media-scan-manual');input(d,'mediaManualCode','WEEKEND-42');act(d,'media-scan-confirm');check('manual scanner input is a pending result',d.state.mediaScanStage==='success'&&d.state.mediaScanCode==='WEEKEND-42');act(d,'media-scan-use');check('scan result needs explicit use',d.state.mediaScanStage==='used');
  });
  await run('file-picker',d=>{
    act(d,'media-file-select','[data-index="0"]');act(d,'media-file-confirm');check('first file can be confirmed',d.state.mediaCommittedFile===0);act(d,'media-file-open');act(d,'media-file-select','[data-index="1"]');act(d,'media-file-cancel');check('file cancellation retains original attachment',d.state.mediaCommittedFile===0&&d.state.mediaDraftFile===0);
  });
  await run('crop',d=>{
    act(d,'media-crop-ratio','[data-value="4:3"]');const zone=d.shadowRoot.querySelector('[data-media-crop]');pointer(zone,'pointerdown',60,60);pointer(zone,'pointermove',90,80);pointer(zone,'pointerup',90,80);check('crop pointer drag changes draft',d.state.mediaCropX===30&&d.state.mediaCropY===20);
    act(d,'media-crop-confirm');const previous={...d.state.mediaCropCommitted};act(d,'media-crop-open');act(d,'media-crop-move','[data-dx="-10"]');act(d,'media-crop-cancel');check('crop cancel restores confirmed crop',d.state.mediaCropCommitted?.x===previous.x&&d.state.mediaCropX===previous.x&&d.state.mediaCropRatio==='4:3');
  });
  for(const type of ['gallery','lightbox'])await run(type,d=>{
    act(d,'media-view-open','[data-index="2"]');const viewer=d.shadowRoot.querySelector('.media-full'),screen=d.shadowRoot.querySelector('.screen');const rect=viewer.getBoundingClientRect(),content=screen.getBoundingClientRect();check(type+' viewer fills phone content area',Math.abs(rect.width-content.width)<3&&Math.abs(rect.height-content.height)<3&&rect.height>200);
    act(d,'media-view-next');check(type+' next changes image',d.state.mediaPhotoIndex===3);act(d,'media-view-zoom-in');check(type+' zoom changes image scale',d.state.zoom===1.5);
    d.shadowRoot.querySelector('.media-full').dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));check(type+' Escape closes viewer',!d.state.open&&!d.shadowRoot.querySelector('.media-full'));check(type+' focus returns to grid trigger',d.shadowRoot.activeElement?.dataset.index==='3'||d.shadowRoot.activeElement?.dataset.index==='2');
  });
  await run('recording',async d=>{
    const hold=d.shadowRoot.querySelector('[data-media-record-hold]');pointer(hold,'pointerdown',30,100);check('hold begins recording without destroying hold target',d.state.mediaRecordStage==='recording'&&hold.isConnected);pointer(hold,'pointermove',30,20);pointer(hold,'pointerup',30,20);check('upward release cancels recording',d.state.mediaRecordStage==='idle'&&!d.state.mediaSentRecordings?.length);
    act(d,'media-record-start');await wait(150);act(d,'media-record-stop');check('recording stops in preview state without sending',d.state.mediaRecordStage==='recorded'&&d.state.mediaRecordedMs>0&&!d.state.mediaSentRecordings?.length);act(d,'media-record-preview');check('recording has an explicit preview state',d.state.mediaRecordStage==='playing');await until(()=>d.state.mediaRecordStage==='recorded',4000);act(d,'media-record-send');check('recording sends only on explicit action',d.state.mediaSentRecordings?.length===1);
  });
  await run('upload',async d=>{
    act(d,'media-upload-start');check('upload starts one file and queues another',d.state.mediaUploads?.[0].status==='uploading'&&d.state.mediaUploads?.[1].status==='waiting');act(d,'media-upload-fail','[data-id="landscape"]');await until(()=>d.state.mediaUploads?.[1].status==='success',8000);check('single failure does not become fake all-success',d.state.mediaUploads?.[0].status==='failed'&&d.state.mediaUploads?.[1].status==='success');await until(()=>!d.state.mediaUploadRunning,2000);act(d,'media-upload-retry','[data-id="landscape"]');await until(()=>d.state.mediaUploads?.every(x=>x.status==='success'),8000);check('failed upload retries independently',d.state.mediaUploads?.every(x=>x.status==='success'));act(d,'media-upload-remove','[data-id="group"]');check('upload removal affects only requested row',d.state.mediaUploads?.length===1&&d.state.mediaUploads[0].id==='landscape');
  });
  for(const type of ['video','audio'])await run(type,async d=>{
    input(d,'mediaPlaybackPosition',179);act(d,'media-playback-toggle');await until(()=>d.state.mediaPlaybackPosition===180,4000);check(type+' stops at its declared duration',d.state.mediaPlaybackPosition===180&&!d.state.mediaPlaybackPlaying);act(d,'media-playback-reset');act(d,'media-playback-toggle');await until(()=>d.state.mediaPlaybackPosition>0,4000);act(d,'media-playback-toggle');const position=d.state.mediaPlaybackPosition;await wait(200);check(type+' pause preserves progress',!d.state.mediaPlaybackPlaying&&d.state.mediaPlaybackPosition===position);
  });
  for(const type of ['outlined-input','filled-input'])await run(type,d=>{
    act(d,'form-validate-name');check(type+' blank field shows accessible error',d.state.formNameError&&d.shadowRoot.querySelector('[data-bind="formName"]').getAttribute('aria-invalid')==='true');input(d,'formName','旅人');check(type+' correction clears error',!d.state.formNameError);act(d,'form-toggle-disabled');check(type+' disabled demo disables input',d.shadowRoot.querySelector('[data-bind="formName"]').disabled);
  });
  await run('textarea',d=>{
    input(d,'text','字'.repeat(81));check('textarea keeps pasted text beyond limit',d.state.text.length===81&&d.shadowRoot.querySelector('textarea').value.length===81);check('textarea blocks over-limit submit with explanation',d.shadowRoot.querySelector('[data-act="form-submit-text"]').disabled&&d.shadowRoot.textContent.includes('已超出 1 字'));input(d,'text','删减好了');check('textarea re-enables submit after correction',!d.shadowRoot.querySelector('[data-act="form-submit-text"]').disabled);
  });
  await run('phone',d=>{
    input(d,'formCountry','+1');input(d,'formPhone','1234567890');act(d,'form-validate-phone');check('phone binds selected prefix to national number',d.state.formPhoneAccepted==='+1 1234567890');input(d,'formCountry','+86');act(d,'form-validate-phone');check('phone validates according to selected example rule',!!d.state.formPhoneError&&!d.state.formPhoneAccepted);
  });
  await run('validation',d=>{
    input(d,'email','bad');act(d,'validate');check('validation displays error',d.state.error);input(d,'email','a@example.com');check('correcting email clears error without another submit',!d.state.error&&d.shadowRoot.querySelector('[data-bind="email"]').getAttribute('aria-invalid')==='false');
  });
  await run('wheel',d=>{
    input(d,'formWheelDraft','4 人');check('wheel does not commit tentative value',!d.state.formWheelCommitted);act(d,'form-wheel-cancel');check('wheel cancel restores value',d.state.formWheelDraft==='2 人');input(d,'formWheelDraft','3 人');act(d,'form-wheel-confirm');check('wheel confirmation writes back',d.state.formWheelCommitted==='3 人');
  });
  await run('filter-chips',d=>{
    check('filter chips initially show all local records',d.shadowRoot.querySelectorAll('.form-filter-result').length===4);for(const i of [0,1,2])act(d,'form-filter-toggle',`[data-index="${i}"]`);check('chips update actual result set',d.shadowRoot.querySelectorAll('.form-filter-result').length===1&&d.shadowRoot.querySelector('.form-filter-result').textContent.includes('林间漫步'));act(d,'form-filter-clear');check('clear filters restores results',d.shadowRoot.querySelectorAll('.form-filter-result').length===4);
  });
  await run('range-slider',d=>{
    check('two thumbs share one visible track',d.shadowRoot.querySelectorAll('.form-range-track').length===1&&d.shadowRoot.querySelectorAll('.form-dual-range input').length===2);const low=input(d,'low',490);check('lower thumb cannot cross upper thumb',d.state.low===400);check('range input node survives movement',low.isConnected);input(d,'high',100);check('upper thumb cannot cross lower thumb',d.state.high===400);check('range summary reflects clamped values',d.shadowRoot.querySelector('[data-form-range-summary]').textContent.includes('¥400 — ¥400'));
  });
  await run('time-slots',d=>{
    check('time slot starts with no implicit selection',![...d.shadowRoot.querySelectorAll('.form-slot')].some(x=>x.getAttribute('aria-pressed')==='true'));act(d,'form-slot-select','[data-index="3"]');act(d,'form-slot-select','[data-index="0"]');check('zero-index slot clearly replaces later selection',d.state.slot===0&&d.shadowRoot.querySelector('[data-index="0"]').getAttribute('aria-pressed')==='true');check('sold-out slot is disabled',d.shadowRoot.querySelector('[data-index="2"]').disabled);
  });
  await run('interactive-card',d=>{
    act(d,'form-card-favorite');check('internal favorite does not open detail',d.state.formSaved&&!d.state.formDetail);act(d,'form-card-open');check('whole-card action opens intended detail',d.state.formDetail&&d.state.formDetailTitle==='山间咖啡');act(d,'form-card-return');check('return preserves favorite',!d.state.formDetail&&d.state.formSaved);
  });
  await run('media-card',d=>{act(d,'form-image-fail');check('media card retains content and image placeholder',!!d.shadowRoot.querySelector('.form-image-placeholder')&&d.shadowRoot.textContent.includes('把周末留给山野'));act(d,'form-image-retry');check('media card retry restores image',!d.shadowRoot.querySelector('.form-image-placeholder'))});
  await run('horizontal-card',d=>{act(d,'form-card-open');check('horizontal card opens detail',d.state.formDetail&&d.shadowRoot.textContent.includes('山间咖啡'));act(d,'form-card-return');check('horizontal card returns to original layout',!!d.shadowRoot.querySelector('.form-horizontal-card'))});
  await run('membership',d=>{check('membership includes tier',d.shadowRoot.textContent.includes('银卡会员'));act(d,'form-member-benefits');check('membership opens benefits',d.state.formBenefits&&d.shadowRoot.textContent.includes('精选路线提前浏览'))});
  await run('address',d=>{
    act(d,'form-address-edit','[data-index="0"]');const previous=d.state.formAddresses[0].address;input(d,'formAddressText','新的示例地址');act(d,'form-address-cancel');check('address cancel retains original record',d.state.formAddresses[0].address===previous);act(d,'form-address-edit','[data-index="0"]');input(d,'formAddressText','新的示例地址');act(d,'form-address-save');check('address save changes only edited record',d.state.formAddresses[0].address==='新的示例地址'&&d.state.formAddresses[1].name==='小林');
  });
  await run('reorder',d=>{
    check('reorder starts outside editing mode',!d.shadowRoot.querySelector('[data-drag]'));act(d,'form-reorder-toggle');check('edit mode exposes drag handles',d.shadowRoot.querySelectorAll('[data-drag]').length===3);act(d,'move-up','[data-index="1"]');check('visible move-up changes list order',d.state.order?.[0]==='海边散步');act(d,'form-reorder-toggle');check('done preserves order and hides handles',!d.shadowRoot.querySelector('[data-drag]')&&d.state.order?.[0]==='海边散步');
  });
  return JSON.stringify({checks:results.length,passed:results.filter(x=>x.pass).length,failed:results.filter(x=>!x.pass),results,scope:'browser DOM, pointer-event and local state checks; no real device media or network services'});
})()
