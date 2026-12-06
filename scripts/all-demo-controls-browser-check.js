/*
 * Run this expression in an already loaded Word Journey page. It returns a
 * Promise<string>; the string is the complete report, including every term,
 * every inventoried control and every attempted path. No console output is a
 * test result. The runner mounts real app-demo elements and dispatches DOM
 * events, but does not produce trusted hardware events or semantic assertions.
 *
 * Optional before execution:
 * window.__wjControlAuditOptions={maxDepth:2,maxStatesPerType:7,
 *   maxActionsPerType:28,maxActionsPerState:9,types:['sheet']};
 */
(async()=>{
  const startedAt=new Date().toISOString();
  const provided=window.__wjControlAuditOptions||{};
  const limit=(key,fallback,min,max)=>Math.max(min,Math.min(max,Number(provided[key])||fallback));
  const options={maxDepth:limit('maxDepth',2,1,2),maxStatesPerType:limit('maxStatesPerType',7,1,10),maxActionsPerType:limit('maxActionsPerType',28,1,60),maxActionsPerState:limit('maxActionsPerState',9,1,20)};
  const {terms}=await import('/data.js');
  if(!customElements.get('app-demo'))throw Error('Load the application and its app-demo custom element before running this audit.');
  const groups=new Map();
  for(const term of terms){if(!groups.has(term.demo))groups.set(term.demo,[]);groups.get(term.demo).push(term)}
  const selectedTypes=Array.isArray(provided.types)?new Set(provided.types):null;
  const reports=[],errors=[],storageBackup=new Map(),mounted=new Set(),clipboardCalls=[];
  let activeContext=null,storageAvailable=true,storageSnapshotComplete=false,storageRestored=false,clipboardInstalled=false,restoreClipboard=()=>{};
  const initialFocus=document.activeElement,initialScroll={x:window.scrollX,y:window.scrollY};
  const flush=async()=>{await Promise.resolve();await Promise.resolve();await Promise.resolve()};
  const yieldTurn=()=>new Promise(resolve=>setTimeout(resolve,0));
  const tidy=value=>String(value??'').replace(/\s+/g,' ').trim();
  const hash=value=>{let n=2166136261;for(const char of String(value)){n^=char.charCodeAt(0);n=Math.imul(n,16777619)}return(n>>>0).toString(16)};
  const stable=value=>{const seen=new WeakSet();return JSON.stringify(value,(key,item)=>{if(item&&typeof item==='object'){if(seen.has(item))return'[cycle]';seen.add(item);if(!Array.isArray(item))return Object.fromEntries(Object.keys(item).sort().map(name=>[name,item[name]]))}return item})};
  const listDemoStorage=()=>{const keys=[];for(let i=0;i<localStorage.length;i++){const key=localStorage.key(i);if(key?.startsWith('wj-demo-'))keys.push(key)}return keys};
  const clearDemoStorage=()=>{if(!storageAvailable)return;try{for(const key of listDemoStorage())localStorage.removeItem(key)}catch{storageAvailable=false}};
  try{for(const key of listDemoStorage())storageBackup.set(key,localStorage.getItem(key));storageSnapshotComplete=true}catch{storageAvailable=false}
  const onError=event=>errors.push({context:activeContext?{...activeContext}:null,message:String(event.message||event.reason?.stack||event.reason||'Unknown browser error'),source:event.filename||null,kind:event.type});
  window.addEventListener('error',onError);window.addEventListener('unhandledrejection',onError);
  try{
    const stub=async value=>{clipboardCalls.push({context:activeContext?{...activeContext}:null,length:String(value).length,hash:hash(value)});};
    if(navigator.clipboard){
      const original=navigator.clipboard,descriptor=Object.getOwnPropertyDescriptor(original,'writeText');
      Object.defineProperty(original,'writeText',{configurable:true,value:stub});clipboardInstalled=true;
      restoreClipboard=()=>{if(descriptor)Object.defineProperty(original,'writeText',descriptor);else delete original.writeText};
    }else{
      const descriptor=Object.getOwnPropertyDescriptor(navigator,'clipboard');
      Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:stub}});clipboardInstalled=true;
      restoreClipboard=()=>{if(descriptor)Object.defineProperty(navigator,'clipboard',descriptor);else delete navigator.clipboard};
    }
  }catch{clipboardInstalled=false}
  const selector='button,input:not([type="hidden"]),textarea,select,summary,a[href],[role="button"],[role="tab"],[role="checkbox"],[role="radio"],[contenteditable="true"],[data-act],[data-set],[data-count],[data-multi-button]';
  const dataKeys=['act','set','count','multiButton','bind','choice','multi','id','index','label','value','day','person','tier','category','item'];
  const identity=el=>{
    const attrs={};for(const key of dataKeys)if(el.dataset?.[key]!=null)attrs[key]=el.dataset[key];
    if(el.name)attrs.name=el.name;if(el.id)attrs.id=el.id;
    if(['checkbox','radio'].includes(el.type))attrs.option=el.value;
    const anchored=Object.keys(attrs).length>0;
    return{tag:el.tagName.toLowerCase(),inputType:el.tagName==='INPUT'?el.type:undefined,role:el.getAttribute('role')||undefined,attrs,...(!anchored?{accessible:el.getAttribute('aria-label')||el.getAttribute('title')||tidy(el.textContent).slice(0,80)}:{})};
  };
  const keyFor=el=>JSON.stringify(identity(el));
  const labelFor=el=>tidy(el.getAttribute('aria-label')||el.getAttribute('title')||el.labels?.[0]?.textContent||((el.tagName==='INPUT'||el.tagName==='TEXTAREA'||el.isContentEditable)?el.getAttribute('placeholder')||el.name||el.dataset.bind||el.type:el.textContent)).slice(0,100);
  const hiddenReason=(el,root)=>{
    for(let node=el;node&&node!==root;node=node.parentElement){const style=getComputedStyle(node);if(node.hidden||node.inert||node.getAttribute('aria-hidden')==='true')return'hidden-or-inert';if(style.display==='none'||style.visibility==='hidden'||style.visibility==='collapse')return'css-hidden'}
    const rect=el.getBoundingClientRect();if(rect.width<=0||rect.height<=0)return'zero-size';
    return null;
  };
  const clipped=(el,root)=>{
    const target=el.getBoundingClientRect();let scrollReachable=false;
    for(let node=el.parentElement;node&&node!==root;node=node.parentElement){
      const style=getComputedStyle(node),box=node.getBoundingClientRect();
      for(const [axis,start,end,size,scrollSize]of[['Y','top','bottom','clientHeight','scrollHeight'],['X','left','right','clientWidth','scrollWidth']]){
        const overflow=style['overflow'+axis];if(!/(auto|scroll|hidden|clip)/.test(overflow))continue;
        if(target[end]<=box[start]||target[start]>=box[end]){
          if(/auto|scroll/.test(overflow)&&node[scrollSize]>node[size]+1)scrollReachable=true;
          else return{locallyVisible:false,reachable:false,reason:'clipped-by-nonscrolling-container'};
        }
      }
    }
    return{locallyVisible:!scrollReachable,reachable:true,reason:scrollReachable?'reachable-by-internal-scroll':null};
  };
  const methodFor=el=>{
    if(el.matches(':disabled')||el.getAttribute('aria-disabled')==='true')return{method:null,excluded:'disabled'};
    if(el.readOnly)return{method:null,excluded:'readonly'};
    if(el.tagName==='A'&&!el.matches('[data-act],[data-set],[data-count],[data-multi-button]'))return{method:null,excluded:'navigation-link-not-followed'};
    if(el.type==='file')return{method:null,excluded:'device-file-picker-not-opened'};
    const copy=/copy|clipboard|^toast$/.test(el.dataset.act||'')||/复制|copy/i.test(labelFor(el));
    if(copy&&!clipboardInstalled)return{method:null,excluded:'clipboard-stub-unavailable'};
    if(el.tagName==='SELECT')return{method:'select'};
    if(el.matches('input:not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]),textarea')||el.isContentEditable)return{method:'input'};
    return{method:'click'};
  };
  const inventory=host=>{
    const root=host.shadowRoot,counts=new Map();
    return[...root.querySelectorAll(selector)].map(el=>{
      const signature=keyFor(el),ordinal=counts.get(signature)||0;counts.set(signature,ordinal+1);
      const reason=hiddenReason(el,root),reach=reason?{locallyVisible:false,reachable:false,reason}:clipped(el,root);
      const method=methodFor(el);
      return{key:hash(signature)+'-'+ordinal,locator:{...identity(el),ordinal},label:labelFor(el),...reach,...method,selected:el.checked||el.getAttribute('aria-selected')==='true'||undefined};
    });
  };
  const locate=(host,item)=>{
    const signature=JSON.stringify(Object.fromEntries(Object.entries(item.locator).filter(([key])=>key!=='ordinal')));
    return[...host.shadowRoot.querySelectorAll(selector)].filter(el=>keyFor(el)===signature)[item.locator.ordinal];
  };
  const reachInternally=el=>{
    for(let parent=el.parentElement;parent;parent=parent.parentElement){
      const style=getComputedStyle(parent),box=parent.getBoundingClientRect(),target=el.getBoundingClientRect();
      if(/auto|scroll/.test(style.overflowY)&&parent.scrollHeight>parent.clientHeight){if(target.top<box.top)parent.scrollTop-=box.top-target.top+4;else if(target.bottom>box.bottom)parent.scrollTop+=target.bottom-box.bottom+4}
      if(/auto|scroll/.test(style.overflowX)&&parent.scrollWidth>parent.clientWidth){if(target.left<box.left)parent.scrollLeft-=box.left-target.left+4;else if(target.right>box.right)parent.scrollLeft+=target.right-box.right+4}
    }
  };
  const mount=(type,platform='ios')=>{
    clearDemoStorage();const host=document.createElement('app-demo');host.setAttribute('type',type);host.setAttribute('platform',platform);host.style.cssText='position:fixed;left:-10000px;top:0;width:360px;height:720px;z-index:-1;';
    document.body.append(host);mounted.add(host);
    // Let delegated local handlers receive events while preventing navigation
    // and browser-native submission from changing the surrounding application.
    host.shadowRoot.addEventListener('submit',event=>event.preventDefault(),true);
    host.shadowRoot.addEventListener('click',event=>{if(event.target.closest('a[href]'))event.preventDefault()},true);
    return host;
  };
  const unmount=host=>{host?.remove();mounted.delete(host)};
  const plainText=root=>tidy(root?.innerText||[...root?.childNodes||[]].filter(node=>node.nodeName!=='STYLE'&&node.nodeName!=='SCRIPT').map(node=>node.textContent).join(' '));
  const dimensions=el=>el?{width:Math.round(el.getBoundingClientRect().width),height:Math.round(el.getBoundingClientRect().height),clientWidth:el.clientWidth,clientHeight:el.clientHeight,scrollWidth:el.scrollWidth,scrollHeight:el.scrollHeight}:null;
  const inspect=host=>{
    const root=host.shadowRoot,screen=root.querySelector('.screen'),frame=root.querySelector('.demo-root');
    const text=plainText(screen),visual=screen?.querySelector('svg,img,canvas,.art,[role="img"],video,audio,.map,.progress');
    const meaningful=!!text||!!visual||!!screen?.querySelector(selector);
    const frameSize=dimensions(frame),screenSize=dimensions(screen),issues=[];
    if(!screen||!frame||!frameSize?.width||!frameSize?.height)issues.push('missing-or-zero-size-app-frame');
    if(!meaningful)issues.push('blank-phone-content');if(text.includes('示例暂不可用'))issues.push('renderer-fallback');
    // Vertical scroll is normal app content. Horizontal scrollers are listed
    // separately; an overflowing .screen itself is a review item, not auto-fail.
    const horizontalScrollers=[...root.querySelectorAll('*')].filter(el=>el.clientWidth>0&&el.scrollWidth>el.clientWidth+2&&/auto|scroll/.test(getComputedStyle(el).overflowX)).map(el=>({tag:el.tagName.toLowerCase(),className:el.className?.baseVal??String(el.className||''),...dimensions(el)})).slice(0,12);
    const overflow=[];
    if(screen&&screen.scrollWidth>screen.clientWidth+2)overflow.push({kind:'phone-content-horizontal-overflow',pixels:screen.scrollWidth-screen.clientWidth,mayBeIntentional:horizontalScrollers.some(el=>el.className.split(' ').includes('screen'))});
    if(frame&&frame.scrollWidth>frame.clientWidth+2)overflow.push({kind:'app-frame-horizontal-overflow',pixels:frame.scrollWidth-frame.clientWidth});
    return{issues,frame:frameSize,screen:screenSize,overflow,horizontalScrollers,dialogs:root.querySelectorAll('[role="dialog"],[role="alertdialog"]').length};
  };
  const snapshot=host=>{
    const root=host.shadowRoot,state=host.state||{},stateKeys=Object.fromEntries(Object.entries(state).map(([key,value])=>[key,hash(stable(value))]));
    const screen=root.querySelector('.screen'),text=plainText(screen),controls=[...root.querySelectorAll(selector)].map(el=>[keyFor(el),el.value,el.checked,el.disabled,el.getAttribute('aria-selected'),el.getAttribute('aria-pressed'),el.getAttribute('aria-expanded'),el.getAttribute('aria-invalid'),el.open]);
    const nonValue=[...root.querySelectorAll('[role],[aria-selected],[aria-pressed],[aria-expanded],[aria-invalid],.art,.zoom-box>div')].map(el=>[el.tagName,el.getAttribute('role'),el.getAttribute('aria-selected'),el.getAttribute('aria-pressed'),el.getAttribute('aria-expanded'),el.getAttribute('aria-invalid'),el.getAttribute('style')]);
    return{stateKeys,stateHash:hash(stable(state)),domHash:hash(stable([text,controls,nonValue])),nonNativeHash:hash(stable([text,nonValue])),focus:root.activeElement?hash(keyFor(root.activeElement)):null,scroll:screen?[screen.scrollLeft,screen.scrollTop]:null,timerCount:host.timers?.size||0,clipboardCount:clipboardCalls.length};
  };
  const fixtureFor=el=>{
    const old=el.value;
    if(el.isContentEditable)return'本地学习示例';
    const type=el.type||'';
    if(type==='range'||type==='number'){
      const min=Number(el.min||0),max=Number(el.max||(type==='range'?100:9)),step=el.step==='any'?1:Number(el.step||1);
      const proposal=Math.min(max,Math.max(min,min+Math.max(step,Math.round((max-min)/4/step)*step)));
      return Number(old)===proposal?Math.min(max,proposal+step):proposal;
    }
    if(type==='date'||type==='month'||type==='datetime-local'||type==='time'){
      const bases={date:'2026-12-12',month:'2026-12','datetime-local':'2026-12-12T10:30',time:'10:30'};let value=bases[type];
      if(el.min&&value<el.min)value=el.min;if(el.max&&value>el.max)value=el.max;return value;
    }
    if(type==='color')return old==='#6574a8'?'#415577':'#6574a8';
    let value=type==='email'?'qa@example.com':type==='tel'?'13800001234':type==='password'?'Demo_1234':type==='url'?'https://example.invalid/demo':type==='search'?'周末':/code|otp/i.test(el.dataset.bind||'')?'123456':'学习示例';
    if(old===value)value=type==='email'?'qa2@example.com':'另一个示例';
    const max=Number(el.getAttribute('maxlength'));if(el.hasAttribute('maxlength')&&max>=0)value=value.slice(0,max);return value;
  };
  const expectedIdempotence=(host,el)=>{
    if(el.type==='radio'&&el.checked)return'already-selected-radio';
    if(el.getAttribute('aria-selected')==='true')return'already-selected-tab-or-choice';
    if(el.dataset.set){const[key,...parts]=el.dataset.set.split(':'),raw=parts.join(':'),value=raw==='true'?true:raw==='false'?false:raw!==''&&!Number.isNaN(Number(raw))?Number(raw):raw;if(host.state?.[key]===value)return'already-set-to-this-value'}
    return null;
  };
  const execute=async(host,item)=>{
    let el=locate(host,item);if(!el)throw Error('Control disappeared before dispatch: '+item.key+' '+item.label);
    reachInternally(el);const before=snapshot(host),idempotent=expectedIdempotence(host,el);let fixtureKind=null;
    if(item.method==='select'){
      const option=[...el.options].find(option=>!option.disabled&&option.value!==el.value);if(!option)return{status:'excluded',reason:'no-alternative-enabled-option',before};
      fixtureKind='different-enabled-option';el.focus({preventScroll:true});el.value=option.value;el.dispatchEvent(new Event('input',{bubbles:true,composed:true}));
      // Input may render a replacement node. Dispatch change on that node so
      // replay follows the real event target through the current shadow tree.
      el=locate(host,item)||el;el.dispatchEvent(new Event('change',{bubbles:true,composed:true}));
    }else if(item.method==='input'){
      const value=fixtureFor(el);fixtureKind=el.isContentEditable?'contenteditable-local-text':el.type||'textarea';el.focus({preventScroll:true});
      if(el.isContentEditable)el.textContent=value;else el.value=value;
      el.dispatchEvent(new Event('input',{bubbles:true,composed:true}));
      el=locate(host,item)||el;el.dispatchEvent(new Event('change',{bubbles:true,composed:true}));
    }else if(item.method==='click'){
      el.focus?.({preventScroll:true});el.click?el.click():el.dispatchEvent(new MouseEvent('click',{bubbles:true,composed:true,cancelable:true}));
    }else return{status:'excluded',reason:item.excluded||'not-actionable',before};
    await flush();const after=snapshot(host),keys=[...new Set([...Object.keys(before.stateKeys),...Object.keys(after.stateKeys)])].filter(key=>before.stateKeys[key]!==after.stateKeys[key]);
    const signals={changedStateKeys:keys,domChanged:before.domHash!==after.domHash,nonNativeDomChanged:before.nonNativeHash!==after.nonNativeHash,focusChanged:before.focus!==after.focus,scrollChanged:stable(before.scroll)!==stable(after.scroll),clipboardStubCalls:after.clipboardCount-before.clipboardCount,timersAdded:Math.max(0,after.timerCount-before.timerCount)};
    // Focusing the very button we are about to click is a runner action, not an
    // application response. A focus button moving to another control counts.
    signals.focusMovedByApplication=signals.focusChanged&&after.focus!==hash(JSON.stringify(Object.fromEntries(Object.entries(item.locator).filter(([key])=>key!=='ordinal'))));
    const nativeControl=item.method==='input'||['checkbox','radio'].includes(item.locator.inputType);
    const nativeOnly=nativeControl&&!keys.length&&!signals.nonNativeDomChanged&&!signals.clipboardStubCalls&&!signals.timersAdded;
    const response=keys.length||signals.domChanged||signals.focusMovedByApplication||signals.scrollChanged||signals.clipboardStubCalls||signals.timersAdded;
    return{status:'dispatched',fixtureKind,idempotent,signals,response:response?(nativeOnly?'native-value-or-focus-only':'observed-change'):idempotent?'expected-idempotent':'no-immediate-response',before,after};
  };
  const family=item=>{
    const a=item.locator.attrs||{};
    // Representatives are only a bounded coverage choice. The report retains
    // all other options; it never asserts that same-family options work.
    return[item.locator.tag,item.locator.inputType,item.method,a.act||'',a.set?.split(':')[0]||'',a.count||'',a.multiButton?.split(':')[0]||'',a.bind||'',a.choice||'',a.multi||'',a.day!=null?'calendar-day':'',a.name||''].join('|');
  };
  const priority=item=>{
    if(item.method==='input'||item.method==='select')return 70;
    const label=item.label,act=item.locator.attrs?.act||'';
    if(/打开|展开|进入|详情|选择|编辑|开始|下一步|继续|重试/.test(label)||/open|detail|start|edit|next|resume/.test(act))return 90;
    if(/确认|提交|保存|发送|应用/.test(label))return 75;
    if(/取消|关闭|返回|重置|清除/.test(label))return 45;
    return item.selected?10:55;
  };
  const choose=items=>{
    const families=new Set(),chosen=[];
    for(const item of [...items].filter(item=>item.reachable&&item.method).sort((a,b)=>priority(b)-priority(a))){const group=family(item);if(families.has(group))continue;families.add(group);chosen.push(item)}
    return chosen.slice(0,options.maxActionsPerState);
  };
  const replay=async(type,path)=>{
    const host=mount(type);try{for(const item of path){const result=await execute(host,item);if(result.status!=='dispatched')throw Error('Replay control excluded: '+result.reason)}return host}catch(error){unmount(host);throw error}
  };
  const compactResult=result=>{const{before,after,...rest}=result;return{...rest,...(before&&after?{beforeState:before.stateHash,afterState:after.stateHash,afterDom:after.domHash,pendingTimers:after.timerCount}:{})}};
  const stageLabels=typeTerms=>typeTerms.map(t=>({id:t.id,name:t.name,demo:t.demo}));
  const allTermResults=[];
  try{
    for(const [type,typeTerms]of groups){
      if(selectedTypes&&!selectedTypes.has(type))continue;
      window.__wjControlAuditProgress={phase:'running',currentType:type,completedTypes:reports.length,totalTypes:selectedTypes?[...groups.keys()].filter(key=>selectedTypes.has(key)).length:groups.size};
      activeContext={type,phase:'baseline',path:[]};
      const report={type,terms:stageLabels(typeTerms),platformBaselines:[],states:[],actions:[],runtimeExceptions:[],noImmediateResponse:[],nativeOnlyResponse:[],unreachableControls:[],unexecutedControls:[],structuralIssues:[],overflowReview:[],gestureSurfaces:[],coverageBoundary:'Bounded DOM control graph only. Changed state/DOM is an observation, not a semantic pass. No trusted touch/keyboard, real media, async completion, focus-trap, visual correctness, or cancellation/persistence contract asserted by this generic runner.'};
      reports.push(report);
      if(!storageAvailable&&['draft','restore'].includes(type)){
        report.skipped='wj-demo-* storage could not be backed up safely; storage-writing example not exercised';
        for(const term of typeTerms)allTermResults.push({termId:term.id,demo:type,status:'skipped-storage-isolation',actionCount:0});continue;
      }
      // Android and iOS baseline geometry/control inventories are both read.
      // The bounded event graph uses iOS; shared state handlers are not invoked
      // twice merely to manufacture two semantic pass counts.
      for(const platform of ['ios','android']){
        let host;try{host=mount(type,platform);const structure=inspect(host),controls=inventory(host);report.platformBaselines.push({platform,...structure,controls});for(const issue of structure.issues)report.structuralIssues.push({platform,state:'baseline',issue});for(const issue of structure.overflow)report.overflowReview.push({platform,state:'baseline',...issue})}catch(error){report.runtimeExceptions.push({phase:'baseline',platform,message:error.stack||String(error)})}finally{unmount(host)}
      }
      const queue=[[]],seenStates=new Set();let actionCount=0;
      while(queue.length&&report.states.length<options.maxStatesPerType&&actionCount<options.maxActionsPerType){
        const path=queue.shift();activeContext={type,phase:'state-inventory',path:path.map(item=>item.key)};
        let host,state;try{
          host=await replay(type,path);const snap=snapshot(host),stateKey=snap.stateHash+'-'+snap.domHash;
          if(seenStates.has(stateKey)){unmount(host);continue}seenStates.add(stateKey);
          const controls=inventory(host),structure=inspect(host);state={id:report.states.length,path:path.map(item=>({key:item.key,label:item.label,method:item.method})),depth:path.length,snapshot:{state:snap.stateHash,dom:snap.domHash},structure,controls,scheduledActions:[]};report.states.push(state);
          for(const issue of structure.issues)report.structuralIssues.push({state:state.id,issue});for(const issue of structure.overflow)report.overflowReview.push({state:state.id,...issue});
          for(const item of controls.filter(item=>!item.reachable&&!item.excluded))report.unreachableControls.push({state:state.id,key:item.key,label:item.label,reason:item.reason});
          const gestures=[...host.shadowRoot.querySelectorAll('[data-gesture],[data-media-crop],[data-media-record-hold],[data-feed-viewport],[data-feed-carousel]')].filter(el=>!hiddenReason(el,host.shadowRoot)).map(el=>({mode:el.dataset.gesture||Object.keys(el.dataset).filter(key=>/mediaCrop|mediaRecord|feed/i.test(key)).join(','),label:labelFor(el),geometry:dimensions(el)}));
          if(gestures.length)report.gestureSurfaces.push({state:state.id,surfaces:gestures,exercised:false});
          const active=controls.filter(item=>item.reachable&&item.method);
          if(!active.length)state.noReachableActionableControls={kind:gestures.length?'gesture-only-needs-dedicated-scenario':'passive-or-missing-control-needs-spec-review',specMentionsInteraction:typeTerms.some(term=>/点击|拖动|输入|切换|选择|展开|取消|确认|滑动|长按/.test(term.spec||''))};
        }catch(error){report.runtimeExceptions.push({phase:'replay-or-inventory',path:path.map(item=>item.key),message:error.stack||String(error)});continue}finally{unmount(host)}
        if(path.length>=options.maxDepth){for(const item of state.controls.filter(item=>item.reachable&&item.method))report.unexecutedControls.push({state:state.id,key:item.key,label:item.label,reason:'max-depth'});continue}
        const chosen=choose(state.controls);state.scheduledActions=chosen.map(item=>item.key);
        const chosenKeys=new Set(chosen.map(item=>item.key));
        for(const item of state.controls.filter(item=>item.reachable&&item.method&&!chosenKeys.has(item.key)))report.unexecutedControls.push({state:state.id,key:item.key,label:item.label,family:family(item),reason:chosen.some(other=>family(other)===family(item))?'same-family-option-not-exercised':'per-state-action-budget'});
        for(const item of chosen){
          if(actionCount>=options.maxActionsPerType){report.unexecutedControls.push({state:state.id,key:item.key,label:item.label,reason:'per-type-action-budget'});continue}
          actionCount++;let fresh;
          activeContext={type,phase:'dispatch',path:[...path,item].map(step=>step.key)};
          try{
            fresh=await replay(type,path);const errorStart=errors.length,result=await execute(fresh,item),afterStructure=inspect(fresh),outcome={fromState:state.id,path:[...path,item].map(step=>({key:step.key,label:step.label,method:step.method,locator:step.locator})),control:item.key,label:item.label,...compactResult(result),structureAfter:afterStructure,raisedBrowserErrors:errors.slice(errorStart)};
            report.actions.push(outcome);
            for(const issue of afterStructure.issues)report.structuralIssues.push({action:report.actions.length-1,issue});for(const issue of afterStructure.overflow)report.overflowReview.push({action:report.actions.length-1,...issue});
            if(result.response==='no-immediate-response')report.noImmediateResponse.push({action:report.actions.length-1,state:state.id,key:item.key,label:item.label,locator:item.locator});
            if(result.response==='native-value-or-focus-only')report.nativeOnlyResponse.push({action:report.actions.length-1,state:state.id,key:item.key,label:item.label,declaresBinding:!!(item.locator.attrs.bind||item.locator.attrs.choice||item.locator.attrs.multi)});
            if(result.status==='dispatched'&&path.length+1<=options.maxDepth&&queue.length+report.states.length<options.maxStatesPerType&&result.after){const newKey=result.after.stateHash+'-'+result.after.domHash;if(!seenStates.has(newKey))queue.push([...path,item])}
          }catch(error){report.runtimeExceptions.push({phase:'dispatch',path:[...path,item].map(step=>step.key),message:error.stack||String(error)})}finally{unmount(fresh)}
        }
      }
      report.remainingQueuedStates=queue.map(path=>path.map(item=>item.key));
      report.summary={statesVisited:report.states.length,actionsAttempted:actionCount,actionsDispatched:report.actions.filter(item=>item.status==='dispatched').length,noImmediateResponse:report.noImmediateResponse.length,nativeOnlyResponse:report.nativeOnlyResponse.length,unexecutedControls:report.unexecutedControls.length,structuralIssues:report.structuralIssues.length,runtimeExceptions:report.runtimeExceptions.length,semanticAssertions:0};
      for(const term of typeTerms)allTermResults.push({termId:term.id,name:term.name,demo:type,status:report.runtimeExceptions.length||report.structuralIssues.length?'structural-or-runtime-issue':report.noImmediateResponse.length||report.nativeOnlyResponse.length?'entry-exercised-needs-response-review':'bounded-entry-coverage-only',actionCount:report.summary.actionsDispatched,statesVisited:report.states.length,semanticAssertions:0});
      activeContext=null;
      if(reports.length%6===0)await yieldTurn();
    }
  }finally{
    activeContext=null;for(const host of mounted)unmount(host);
    try{if(storageSnapshotComplete){for(const key of listDemoStorage())localStorage.removeItem(key);for(const[key,value]of storageBackup)localStorage.setItem(key,value);const restoredKeys=listDemoStorage();storageRestored=restoredKeys.length===storageBackup.size&&restoredKeys.every(key=>storageBackup.get(key)===localStorage.getItem(key));if(!storageRestored)throw Error('wj-demo-* storage readback did not match the original snapshot')}}catch(error){errors.push({kind:'storage-restore-error',message:String(error),context:null})}
    try{restoreClipboard()}catch(error){errors.push({kind:'clipboard-restore-error',message:String(error),context:null})}
    window.removeEventListener('error',onError);window.removeEventListener('unhandledrejection',onError);
    if(initialFocus?.isConnected)initialFocus.focus?.({preventScroll:true});if(window.scrollX!==initialScroll.x||window.scrollY!==initialScroll.y)window.scrollTo(initialScroll.x,initialScroll.y);
    window.__wjControlAuditProgress={phase:'complete',completedTypes:reports.length,totalTypes:reports.length};
  }
  return JSON.stringify({
    runner:'all-demo-controls-browser-check',version:1,startedAt,finishedAt:new Date().toISOString(),options,
    scope:{actualDomEvents:true,trustedHardwareEvents:false,semanticAssertions:0,android:'baseline geometry and control inventory',ios:'baseline plus bounded event graph',clipboard:clipboardInstalled?'writeText stubbed; hashes and lengths only':'copy controls skipped',localStorage:{keys:'wj-demo-* only',backedUp:storageBackup.size,available:storageAvailable,snapshotComplete:storageSnapshotComplete,restored:storageRestored,otherKeysTouched:false},timers:'Only immediate microtask completion; scheduled timers listed, not awaited.',noResponse:'Listed for human inspection; unchanged state or a changed UI never establishes semantic correctness.'},
    summary:{sourceTermCount:terms.length,sourceDemoTypeCount:groups.size,auditedTermCount:allTermResults.length,auditedDemoTypeCount:reports.length,actionsDispatched:reports.reduce((sum,report)=>sum+(report.summary?.actionsDispatched||0),0),runtimeExceptions:reports.reduce((sum,report)=>sum+report.runtimeExceptions.length,0),browserErrors:errors.length,structuralIssues:reports.reduce((sum,report)=>sum+report.structuralIssues.length,0),noImmediateResponse:reports.reduce((sum,report)=>sum+report.noImmediateResponse.length,0),nativeOnlyResponse:reports.reduce((sum,report)=>sum+report.nativeOnlyResponse.length,0),semanticAssertions:0},
    review:{noImmediateResponse:reports.flatMap(report=>report.noImmediateResponse.map(item=>({type:report.type,...item}))),nativeOnlyResponse:reports.flatMap(report=>report.nativeOnlyResponse.map(item=>({type:report.type,...item}))),noReachableControls:reports.flatMap(report=>report.states.filter(state=>state.noReachableActionableControls).map(state=>({type:report.type,state:state.id,...state.noReachableActionableControls}))),overflow:reports.flatMap(report=>report.overflowReview.map(item=>({type:report.type,...item})))},
    termCoverage:allTermResults,demoTypes:reports,errors
  });
})()
