(async()=>{
  const results=[],uncaughtErrors=[],mounted=new Set(),startedAt=new Date().toISOString();
  window.__patternRefinementsQA={running:true,startedAt,results,currentScenario:'初始化'};
  const onError=e=>uncaughtErrors.push(e.message||String(e.reason||e));
  window.addEventListener('error',onError);window.addEventListener('unhandledrejection',onError);
  const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
  const check=(name,pass,detail='')=>results.push({name,pass:!!pass,...(!pass?{detail}: {})});
  const all=(h,selector)=>[...h.shadowRoot.querySelectorAll(selector)];
  const text=(h,selector)=>h.shadowRoot.querySelector(selector)?.textContent.trim()||'';
  const find=(h,selector)=>{const el=h.shadowRoot.querySelector(selector);if(!el)throw new Error(`${h.type}: 找不到 ${selector}`);return el;};
  const click=(h,name,extra='')=>{const el=find(h,`[data-act="pattern-${name}"]${extra}`);if(el.matches(':disabled')||el.closest('[inert]'))throw new Error(`用户无法操作 pattern-${name}${extra}`);el.click();return el;};
  const type=(h,key,value,eventType='input')=>{const el=find(h,`[data-bind="${key}"]`);if(el.matches(':disabled')||el.closest('[inert]'))throw new Error(`用户无法输入 ${key}`);el.value=value;el.dispatchEvent(new Event(eventType,{bubbles:true,composed:true}));};
  const scroll=(el,top)=>{el.scrollTop=top;el.dispatchEvent(new Event('scroll',{bubbles:false,composed:true}));return el.scrollTop;};
  const mount=(demo,platform)=>{const h=document.createElement('app-demo');h.setAttribute('type',demo);h.setAttribute('platform',platform);h.style.cssText='position:fixed;left:-10000px;top:0;width:320px;height:680px;display:block;z-index:-1';document.body.append(h);mounted.add(h);return h;};
  const remove=h=>{h.remove();mounted.delete(h);};
  const until=async(predicate,label,timeout=5000)=>{const begin=performance.now();while(!predicate()){if(performance.now()-begin>timeout)throw new Error(`等待超时：${label}`);await wait(30);}};
  const geometry=(h,name)=>{const pane=find(h,'.screen'),r=pane.getBoundingClientRect();check(name+'：实际渲染手机内容',r.width>250&&r.height>200,JSON.stringify({width:r.width,height:r.height}));check(name+'：内容无横向溢出',pane.scrollWidth<=pane.clientWidth+1,JSON.stringify({scrollWidth:pane.scrollWidth,clientWidth:pane.clientWidth}));};
  const scenario=async(name,fn)=>{window.__patternRefinementsQA.currentScenario=name;const before=new Set(mounted);try{await fn();}catch(e){check(name+'：场景执行异常',false,e.stack||String(e));}finally{for(const h of [...mounted])if(!before.has(h))remove(h);}};
  const trackStates=h=>all(h,'[data-track-state]').map(el=>el.dataset.trackState);
  const playbackSeconds=h=>{const match=text(h,'[data-pattern-playback-state]').match(/(\d+):(\d+)/);return match?Number(match[1])*60+Number(match[2]):NaN;};

  try{
    const {terms}=await import('/data.js');await import('/app.js');await customElements.whenDefined('app-demo');
    const initial=[['search-field','search-input','搜索目的地'],['datetime-picker','datetime','选择预约日期与时间'],['popup-notice','promotion','周末发现'],['order-tracker','tracker','订单进度'],['list-detail','list-detail','我的收藏'],['landscape','landscape','窗口方向与状态']];
    for(const platform of ['ios','android']){
      for(const [id,demo,title] of initial)await scenario(platform+' / 初始 '+demo,async()=>{
        const term=terms.find(t=>t.id===id),h=mount(demo,platform),name=platform+' / '+demo;
        check(name+'：词条接入正确示例',term?.demo===demo,JSON.stringify({actual:term?.demo,expected:demo}));
        check(name+'：新示例已安装',text(h,'.pattern-app-header strong')===title,text(h,'.pattern-app-header strong'));
        check(name+'：没有重复通用顶栏',!h.shadowRoot.querySelector('.demo-root>.top'));
        geometry(h,name);
      });

      await scenario(platform+' / 搜索状态',async()=>{
        const h=mount('search-input',platform),name=platform+' / 搜索';
        check(name+'：初始建议三条',all(h,'[data-act="pattern-search-result"]').length===3);
        type(h,'patternSearchQuery','咖啡');
        check(name+'：输入实际过滤结果',all(h,'[data-act="pattern-search-result"]').length===1&&text(h,'.pattern-result-list').includes('山间咖啡'));
        click(h,'search-result');
        check(name+'：点击结果进入对应详情',text(h,'.pattern-app-header strong')==='山间咖啡'&&!h.shadowRoot.querySelector('[data-bind="patternSearchQuery"]'));
        click(h,'search-back');
        check(name+'：返回保留关键词和结果',find(h,'[data-bind="patternSearchQuery"]').value==='咖啡'&&all(h,'[data-act="pattern-search-result"]').length===1);
        click(h,'search-clear');
        check(name+'：清空保持搜索状态',find(h,'[data-bind="patternSearchQuery"]').value===''&&!!h.shadowRoot.querySelector('[data-act="pattern-search-cancel"]'));
        check(name+'：清空恢复建议',all(h,'[data-act="pattern-search-result"]').length===3);
        type(h,'patternSearchQuery','火星');
        check(name+'：无结果有清楚原因及清空入口',text(h,'.pattern-result-list').includes('没有匹配结果')&&!!h.shadowRoot.querySelector('[data-act="pattern-search-clear"]'));
        click(h,'search-cancel');
        check(name+'：取消退出搜索状态',text(h,'.pattern-app-header strong')==='周末发现'&&!h.shadowRoot.querySelector('[data-bind="patternSearchQuery"]')&&!h.shadowRoot.querySelector('[data-act="pattern-search-cancel"]'));
        click(h,'search-start');
        check(name+'：重新进入是新查询',find(h,'[data-bind="patternSearchQuery"]').value===''&&all(h,'[data-act="pattern-search-result"]').length===3);
        check(name+'：重新进入焦点在搜索框',h.shadowRoot.activeElement===find(h,'[data-bind="patternSearchQuery"]'));
        geometry(h,name);
      });

      await scenario(platform+' / 日期时间摘要',async()=>{
        const h=mount('datetime',platform),name=platform+' / 日期时间';
        const summary=()=>text(h,'[data-pattern-datetime-summary]');
        check(name+'：摘要包含完整日期时间与时区',summary().includes('2026 年 12 月 6 日 10:30')&&summary().includes('Asia/Shanghai（UTC+08:00）'),summary());
        const date=find(h,'[data-act="date"][data-day="10"]');date.click();type(h,'patternDateTime','18:45');type(h,'patternDateZone','UTC','change');
        check(name+'：选日更新时间摘要和选中标记',summary().includes('12 月 10 日')&&find(h,'[data-act="date"][data-day="10"]').getAttribute('aria-pressed')==='true',summary());
        check(name+'：时间和必要时区同步出现',summary().includes('18:45')&&summary().includes('UTC（UTC+00:00）')&&!summary().includes('UTC+08:00'),summary());
        click(h,'datetime-confirm');
        check(name+'：确认摘要使用完整选择',text(h,'[data-pattern-datetime-confirmed]').includes('12 月 10 日 18:45')&&text(h,'[data-pattern-datetime-confirmed]').includes('UTC'));
        type(h,'patternDateTime','09:20');
        check(name+'：修改后旧确认失效',!h.shadowRoot.querySelector('[data-pattern-datetime-confirmed]')&&summary().includes('09:20'));
        type(h,'patternDateTime','');
        check(name+'：未选时间有原因且无法确认',summary().includes('请先选择时间')&&find(h,'[data-act="pattern-datetime-confirm"]').disabled);
        find(h,'[data-act="pattern-datetime-confirm"]').click();
        check(name+'：禁用确认不生成结果',!h.shadowRoot.querySelector('[data-pattern-datetime-confirmed]'));
        type(h,'patternDateTime','08:15');click(h,'datetime-confirm');
        check(name+'：恢复有效时间可重新确认',text(h,'[data-pattern-datetime-confirmed]').includes('08:15'));
        type(h,'patternDateZone','Asia/Shanghai','change');
        check(name+'：切回上海明确恢复八小时偏移且旧确认失效',summary().includes('Asia/Shanghai（UTC+08:00）')&&!summary().includes('UTC+00:00')&&!h.shadowRoot.querySelector('[data-pattern-datetime-confirmed]'),summary());
        geometry(h,name);
      });

      await scenario(platform+' / 活动关闭与免打扰',async()=>{
        const h=mount('promotion',platform),name=platform+' / 活动弹窗';
        click(h,'promo-visit');
        check(name+'：再次访问可自动提示',!!h.shadowRoot.querySelector('[role="dialog"]')&&text(h,'[data-pattern-promo-visit]').includes('1'));
        click(h,'promo-close');
        check(name+'：关闭回到原页面',!h.shadowRoot.querySelector('[role="dialog"]')&&text(h,'.pattern-app-header strong')==='周末发现');
        check(name+'：关闭后恢复触发入口焦点',h.shadowRoot.activeElement?.dataset.act==='pattern-promo-visit');
        click(h,'promo-open');find(h,'[data-bind="patternPromoSuppressed"]').click();
        check(name+'：免打扰选项可操作并保持选中',find(h,'[data-bind="patternPromoSuppressed"]').checked);
        click(h,'promo-close');click(h,'promo-visit');
        check(name+'：免打扰后再次访问不弹出',!h.shadowRoot.querySelector('[role="dialog"]')&&!!h.shadowRoot.querySelector('[data-pattern-promo-muted]'));
        check(name+'：未弹出仍记录本次访问',text(h,'[data-pattern-promo-visit]').includes('2'));
        click(h,'promo-open');
        check(name+'：用户主动查看仍能打开',!!h.shadowRoot.querySelector('[role="dialog"]')&&find(h,'[data-bind="patternPromoSuppressed"]').checked);
        find(h,'[data-bind="patternPromoSuppressed"]').click();
        find(h,'[data-dismiss]').click();
        check(name+'：点击遮罩能够关闭',!h.shadowRoot.querySelector('[role="dialog"]'));
        click(h,'promo-visit');
        check(name+'：取消免打扰后新访问可提示',!!h.shadowRoot.querySelector('[role="dialog"]')&&!find(h,'[data-bind="patternPromoSuppressed"]').checked);
        find(h,'[role="dialog"]').dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true,composed:true}));
        check(name+'：Escape 关闭且不改变页面',!h.shadowRoot.querySelector('[role="dialog"]')&&text(h,'.pattern-app-header strong')==='周末发现');
        click(h,'promo-open');click(h,'promo-details');
        check(name+'：主动操作进入活动详情',text(h,'.pattern-app-header strong')==='周末活动详情'&&!h.shadowRoot.querySelector('[role="dialog"]'));
        click(h,'promo-back');check(name+'：活动详情有返回入口',text(h,'.pattern-app-header strong')==='周末发现');
        geometry(h,name);
      });

      await scenario(platform+' / 订单状态追踪',async()=>{
        const h=mount('tracker',platform),name=platform+' / 订单追踪';
        check(name+'：已完成当前未来三态齐全',JSON.stringify(trackStates(h))===JSON.stringify(['completed','current','future','future']),trackStates(h));
        const markers=all(h,'.pattern-track-marker').map(el=>el.textContent.trim());
        check(name+'：三态有不同标记',markers[0]==='✓'&&markers[1]==='●'&&markers[2]==='○',markers);
        check(name+'：已发生步骤显示关键时间',all(h,'[data-track-state="completed"] small,[data-track-state="current"] small').every(el=>/12 月 6 日 \d{2}:\d{2}/.test(el.textContent)));
        check(name+'：未来步骤没有伪造发生时间',all(h,'[data-track-state="future"] small').every(el=>el.textContent.trim()==='尚未开始'));
        check(name+'：步骤不是可编辑按钮',!h.shadowRoot.querySelector('[data-track-state] button,[data-track-state][data-act]'));
        find(h,'[data-track-index="3"]').click();
        check(name+'：点未来步骤不会改成完成',trackStates(h)[3]==='future');
        click(h,'tracker-query');check(name+'：查询期间防止重复触发',find(h,'[data-act="pattern-tracker-query"]').disabled);
        await until(()=>!find(h,'[data-act="pattern-tracker-query"]').disabled,'订单状态查询');
        check(name+'：回执推进当前状态',JSON.stringify(trackStates(h))===JSON.stringify(['completed','completed','current','future']),trackStates(h));
        click(h,'tracker-query');await until(()=>trackStates(h).every(x=>x==='completed'),'订单完成回执');
        check(name+'：完成后没有残留当前或未来状态',trackStates(h).length===4&&trackStates(h).every(x=>x==='completed')&&find(h,'[data-act="pattern-tracker-query"]').disabled);
        click(h,'tracker-reset');click(h,'tracker-query');click(h,'tracker-reset');await wait(520);
        check(name+'：重置不会被旧查询回调覆盖',JSON.stringify(trackStates(h))===JSON.stringify(['completed','current','future','future'])&&!find(h,'[data-act="pattern-tracker-query"]').disabled,trackStates(h));
        geometry(h,name);
      });

      await scenario(platform+' / 列表详情与上下文',async()=>{
        const h=mount('list-detail',platform),name=platform+' / 列表详情';
        const pane=find(h,'.screen');check(name+'：初始窄屏只显示列表',!!h.shadowRoot.querySelector('[data-pattern-master-layout="narrow"]')&&!h.shadowRoot.querySelector('[data-pattern-selected-id]'));
        const before=scroll(pane,140);check(name+'：列表真实可滚动',before>30,{actual:before,max:pane.scrollHeight-pane.clientHeight});
        click(h,'master-select','[data-id="place-8"]');
        check(name+'：窄屏选择进入对应详情',find(h,'[data-pattern-selected-id]').dataset.patternSelectedId==='place-8'&&!h.shadowRoot.querySelector('[data-pattern-master-layout="narrow"]'));
        check(name+'：详情有返回且不残留列表滚动',!!h.shadowRoot.querySelector('[data-act="pattern-master-back"]')&&find(h,'.screen').scrollTop<1);
        click(h,'master-back');
        check(name+'：返回保留选中行',find(h,'[data-act="pattern-master-select"][data-id="place-8"]').getAttribute('aria-current')==='page');
        check(name+'：返回恢复列表实际位置',Math.abs(find(h,'.screen').scrollTop-before)<=1,{before,after:find(h,'.screen').scrollTop});
        click(h,'master-toggle');
        const master=find(h,'[data-pattern-master]'),detail=find(h,'[data-pattern-selected-id]'),mr=master.getBoundingClientRect(),dr=detail.getBoundingClientRect();
        check(name+'：宽屏同时显示列表和详情',!!h.shadowRoot.querySelector('[data-pattern-master-layout="wide"]')&&mr.width>60&&dr.width>60&&dr.left>=mr.right-1,{master:{left:mr.left,right:mr.right,width:mr.width},detail:{left:dr.left,width:dr.width}});
        check(name+'：切换布局保留选中项',detail.dataset.patternSelectedId==='place-8');
        const wideTop=scroll(master,90);check(name+'：并排列表有独立滚动区',wideTop>30,{actual:wideTop,max:master.scrollHeight-master.clientHeight});
        click(h,'master-select','[data-id="place-9"]');
        check(name+'：并排选择更新右侧详情',find(h,'[data-pattern-selected-id]').dataset.patternSelectedId==='place-9');
        check(name+'：并排选择保留列表位置',Math.abs(find(h,'[data-pattern-master]').scrollTop-wideTop)<=1,{before:wideTop,after:find(h,'[data-pattern-master]').scrollTop});
        click(h,'master-toggle');
        check(name+'：返回窄屏仍是当前详情',find(h,'[data-pattern-selected-id]').dataset.patternSelectedId==='place-9'&&!!h.shadowRoot.querySelector('[data-act="pattern-master-back"]'));
        click(h,'master-back');check(name+'：窄屏再返回仍能找到当前选择',find(h,'[data-act="pattern-master-select"][data-id="place-9"]').getAttribute('aria-current')==='page');
        geometry(h,name);
      });

      await scenario(platform+' / 窗口方向与状态保持',async()=>{
        const h=mount('landscape',platform),name=platform+' / 窗口方向';
        const bounds=()=>{const r=find(h,'[data-pattern-window]').getBoundingClientRect();return {width:r.width,height:r.height};};
        const columns=()=>getComputedStyle(find(h,'[data-pattern-window-content]')).gridTemplateColumns.trim().split(/\s+/).length;
        const portrait=bounds();check(name+'：竖向窗口真实高大于宽',portrait.height>portrait.width,portrait);
        check(name+'：竖向内容为一列',columns()===1,getComputedStyle(find(h,'[data-pattern-window-content]')).gridTemplateColumns);
        type(h,'patternLandscapeMessage','方向切换后保留这段笔记');click(h,'landscape-play');
        await until(()=>playbackSeconds(h)>=1,'模拟播放前进');
        const startSeconds=playbackSeconds(h);click(h,'landscape-page','[data-page="notes"]');click(h,'landscape-toggle');await wait(270);
        const wide=bounds();check(name+'：横向窗口真实宽大于高',wide.width>wide.height,wide);
        check(name+'：窗口宽高都发生实际变化',Math.abs(wide.width-portrait.width)>10&&Math.abs(wide.height-portrait.height)>10,{portrait,wide});
        check(name+'：宽高比驱动内容重排为两列',columns()===2,getComputedStyle(find(h,'[data-pattern-window-content]')).gridTemplateColumns);
        check(name+'：切换方向仍停留笔记页',find(h,'[data-pattern-window-page]').dataset.patternWindowPage==='notes'&&find(h,'[data-act="pattern-landscape-page"][data-page="notes"]').getAttribute('aria-pressed')==='true');
        check(name+'：已输入内容仍保留',find(h,'textarea[data-bind="patternLandscapeMessage"]').value==='方向切换后保留这段笔记');
        check(name+'：播放状态和进度没有重置',text(h,'[data-pattern-playback-state]').includes('正在播放')&&playbackSeconds(h)>=startSeconds);
        type(h,'patternLandscapeMessage','横向补写的内容');click(h,'landscape-toggle');await wait(270);
        check(name+'：回到竖向仍保留当前页输入和播放',bounds().height>bounds().width&&columns()===1&&find(h,'[data-pattern-window-page]').dataset.patternWindowPage==='notes'&&find(h,'[data-bind="patternLandscapeMessage"]').value==='横向补写的内容'&&text(h,'[data-pattern-playback-state]').includes('正在播放'));
        click(h,'landscape-page','[data-page="player"]');
        check(name+'：返回播放器共享同一份输入',find(h,'input[data-bind="patternLandscapeMessage"]').value==='横向补写的内容');
        click(h,'landscape-play');const paused=playbackSeconds(h);await wait(1100);
        check(name+'：暂停后计时不再前进',text(h,'[data-pattern-playback-state]').includes('已暂停')&&playbackSeconds(h)===paused,{paused,after:playbackSeconds(h)});
        click(h,'landscape-play');await wait(250);click(h,'landscape-play');click(h,'landscape-play');await wait(820);
        check(name+'：快速暂停再播不会恢复旧计时器',playbackSeconds(h)===paused,{paused,after:playbackSeconds(h)});
        await until(()=>playbackSeconds(h)===paused+1,'重新播放的新计时器');click(h,'landscape-play');
        check(name+'：新计时器正常推进一次',playbackSeconds(h)===paused+1);
        check(name+'：明确说明是浏览器比例模拟',text(h,'.pattern-orientation-meta').includes('浏览器窗口比例模拟')&&text(h,'.pattern-orientation-meta').includes('不是原生设备旋转'));
        geometry(h,name);
      });
    }
    check('本套件未捕获未处理浏览器异常',uncaughtErrors.length===0,uncaughtErrors.join('\n'));
  }catch(e){check('专项套件初始化失败',false,e.stack||String(e));}
  finally{for(const h of mounted)h.remove();mounted.clear();window.removeEventListener('error',onError);window.removeEventListener('unhandledrejection',onError);}
  const report={running:false,startedAt,finishedAt:new Date().toISOString(),method:'真实浏览器 DOM 点击、input/change、keydown、scroll 事件推进；未直接改写 host.state；离屏实际布局 320×680，方向检查是浏览器内层窗口模拟，不是真机旋转。',checks:results.length,passed:results.filter(x=>x.pass).length,failed:results.filter(x=>!x.pass),uncaughtErrors,results};
  window.__patternRefinementsQA=report;return JSON.stringify(report);
})()
