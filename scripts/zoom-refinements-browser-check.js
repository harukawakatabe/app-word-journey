(async()=>{
  const results=[];
  const check=(name,pass,detail='')=>results.push({name,pass:!!pass,...(!pass?{detail}: {})});
  const d=document.createElement('app-demo');d.setAttribute('type','zoom');d.style.cssText='position:fixed;left:-9000px;top:0;width:320px;height:360px';document.body.append(d);
  const click=selector=>{const el=d.shadowRoot.querySelector(selector);if(!el)throw Error('Missing '+selector);el.click();return el};
  const pointer=(type,id,x,y)=>{const el=d.shadowRoot.querySelector('.media-full .zoom-box');if(!el)throw Error('Missing full viewer gesture surface');el.dispatchEvent(new PointerEvent(type,{bubbles:true,pointerId:id,pointerType:'touch',clientX:x,clientY:y,buttons:type==='pointerup'?0:1}))};
  try{
    click('[data-set="zoom:1.5"]');check('legacy preview zoom entry remains usable',d.state.zoom===1.5);
    click('[data-set="zoom:1"]');check('legacy preview reset remains usable',d.state.zoom===1);
    let screen=d.shadowRoot.querySelector('.screen');screen.scrollTop=screen.scrollHeight;const previousScroll=screen.scrollTop;
    const opener=d.shadowRoot.querySelector('[data-act="media-view-open"]');opener.focus({preventScroll:true});opener.click();
    check('zoom opens full-screen dialog instead of inline-only transform',d.state.open&&!!d.shadowRoot.querySelector('.media-full[role="dialog"]'));
    const viewer=d.shadowRoot.querySelector('.media-full').getBoundingClientRect();screen=d.shadowRoot.querySelector('.screen');const box=screen.getBoundingClientRect();
    check('viewer fills the phone content area',Math.abs(viewer.width-box.width)<3&&Math.abs(viewer.height-box.height)<3&&viewer.height>200);
    check('single-image zoom viewer omits unrelated gallery pagination',!d.shadowRoot.querySelector('[data-act="media-view-next"]'));
    click('[data-act="media-view-zoom-in"]');check('full-screen button enlarges image',d.state.zoom===1.5);
    pointer('pointerdown',7,100,110);pointer('pointermove',7,135,130);pointer('pointerup',7,135,130);
    check('dragging enlarged image changes pan and rendered transform',d.state.panX===35&&d.state.panY===20&&d.shadowRoot.querySelector('.media-full .zoom-box>div').style.transform.includes('35px'));
    click('[data-act="media-view-reset"]');check('reset restores original zoom and pan',d.state.zoom===1&&d.state.panX===0&&d.state.panY===0);
    pointer('pointerdown',11,100,110);pointer('pointerdown',12,200,110);pointer('pointermove',12,250,110);pointer('pointerup',12,250,110);pointer('pointerup',11,100,110);
    check('two-pointer gesture enlarges the full-screen image',d.state.zoom===1.5);
    d.shadowRoot.querySelector('.media-full .zoom-box').dispatchEvent(new MouseEvent('dblclick',{bubbles:true}));check('double-click resets enlarged image',d.state.zoom===1);
    click('[data-act="media-view-close"]');check('close returns to preview context',!d.state.open&&!d.shadowRoot.querySelector('.media-full'));
    check('close restores original scroll position',Math.abs(d.shadowRoot.querySelector('.screen').scrollTop-previousScroll)<2);
    check('close restores focus to original image trigger',d.shadowRoot.activeElement?.dataset.act==='media-view-open'&&d.shadowRoot.activeElement?.dataset.index==='1');
    click('[data-act="media-view-open"]');d.shadowRoot.querySelector('.media-full').dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));check('Escape returns to same image trigger',!d.state.open&&d.shadowRoot.activeElement?.dataset.act==='media-view-open');
  }catch(error){check('zoom scenario execution',false,error.stack||String(error))}finally{d.remove()}
  return JSON.stringify({checks:results.length,passed:results.filter(x=>x.pass).length,failed:results.filter(x=>!x.pass),results,scope:'Actual DOM, geometry and synthetic pointer/double-click events; no real image or device capability.'});
})()
