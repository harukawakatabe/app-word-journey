(async()=>{
  const results=[],uncaughtErrors=[],mounted=new Set();
  const startedAt=new Date().toISOString();
  window.__pageExamplesQA={running:true,startedAt,results,currentScenario:'初始化'};
  const onError=e=>uncaughtErrors.push(e.message||String(e.reason||e));
  window.addEventListener('error',onError);
  window.addEventListener('unhandledrejection',onError);
  const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
  const check=(name,pass,detail='')=>results.push({name,pass:!!pass,...(!pass?{detail}: {})});
  const text=(h,selector)=>h.shadowRoot.querySelector(selector)?.textContent.trim()||'';
  const screen=h=>h.shadowRoot.querySelector('[data-page-screen]')?.dataset.pageScreen;
  const title=h=>text(h,'.page-header strong');
  const find=(h,selector)=>{const el=h.shadowRoot.querySelector(selector);if(!el)throw new Error(`${h.type}: 找不到 ${selector}; 当前页面 ${screen(h)} / ${title(h)}`);return el;};
  const click=(h,name,extra='')=>{const el=find(h,`[data-act="flow-${name}"]${extra}`);if(el.matches(':disabled'))throw new Error(`${h.type}: 用户无法点击禁用按钮 flow-${name}${extra}`);if(el.closest('[inert]'))throw new Error(`${h.type}: 目标位于不可交互背景 flow-${name}${extra}`);el.click();return el;};
  const type=(h,key,value)=>{const el=find(h,`[data-bind="${key}"]`);if(el.matches(':disabled')||el.closest('[inert]'))throw new Error(`无法输入 ${key}`);el.value=value;el.dispatchEvent(new Event('input',{bubbles:true,composed:true}));};
  const mount=(demo,platform='ios')=>{const h=document.createElement('app-demo');h.setAttribute('type',demo);h.setAttribute('platform',platform);h.style.cssText='position:fixed;left:-10000px;top:0;width:320px;height:680px;display:block;z-index:-1';document.body.append(h);mounted.add(h);return h;};
  const remove=h=>{h.remove();mounted.delete(h);};
  const until=async(predicate,label,timeout=5000)=>{const begin=performance.now();while(!predicate()){if(performance.now()-begin>timeout)throw new Error(`等待超时：${label}`);await wait(40);}};
  const geometry=(h,name)=>{const pane=find(h,'.screen'),page=find(h,'.page-demo');check(name+'：手机内容无横向溢出',pane.scrollWidth<=pane.clientWidth+1,JSON.stringify({scrollWidth:pane.scrollWidth,clientWidth:pane.clientWidth}));const r=page.getBoundingClientRect();check(name+'：页面实际参与布局',r.width>200&&r.height>0,JSON.stringify({width:r.width,height:r.height}));};
  const scenario=async(name,fn)=>{window.__pageExamplesQA.currentScenario=name;const before=new Set(mounted);try{await fn();}catch(e){check(name+'：场景执行异常',false,e.stack||String(e));}finally{for(const h of [...mounted])if(!before.has(h))remove(h);}};
  const moneyAtCheckout=h=>text(h,'.page-actions .page-money');
  const readonlyOrders=h=>h.state.pageFlow.orders;

  try{
    const {terms}=await import('/data.js');
    await import('/app.js');
    await customElements.whenDefined('app-demo');
    const startingPages=[
      ['home-page','page-home','home','周末，去走走'],['login-page','page-auth','auth','登录与注册'],['search-page','page-search','search','搜索'],['filter-page','page-filter','filter','筛选条件'],['product-detail-page','page-product','product','商品详情'],['article','page-article','article','周末手记'],['publish-page','page-editor','editor','发布记录'],['favorites-page','page-favorites','favorites','我的收藏'],['message-list-page','page-messages','messages','消息'],['message-detail-page','page-message','message','阿宁'],['profile-page','page-profile','profile','我的'],['settings-page','page-settings','settings','账户与隐私'],['help-page','page-help','help','帮助与支持'],['cart-page','page-cart','cart','购物车'],['order-list-page','page-order-list','orders','我的订单'],['order-detail-page','page-order-detail','order','订单详情'],['checkout-page','page-checkout','checkout','确认订单'],['cashier-page','page-cashier','cashier','收银台'],['payment-result','page-payment-result','result','支付结果'],['push-navigation','nav-push-return','nav-list','目的地'],['modal-navigation','nav-modal','nav-profile','我的资料'],['replace-navigation','nav-replace','nav-login','登录'],['reset-navigation','nav-reset','nav-settings','账户设置']
    ];
    for(const [id,demo,initial,expectedTitle] of startingPages){
      await scenario('初始页 '+id,async()=>{
        const term=terms.find(t=>t.id===id);
        check(id+'：词条接入对应示例',term?.demo===demo,JSON.stringify({actual:term?.demo,expected:demo}));
        for(const platform of ['ios','android']){
          const h=mount(demo,platform);
          check(id+' / '+platform+'：初始页面正确',screen(h)===initial,screen(h));
          check(id+' / '+platform+'：页面标题对应任务',title(h)===expectedTitle,JSON.stringify({actual:title(h),expected:expectedTitle}));
          check(id+' / '+platform+'：没有重复通用顶栏',!h.shadowRoot.querySelector('.demo-root>.top'));
          geometry(h,id+' / '+platform);
          remove(h);
        }
      });
    }

    await scenario('订单筛选与返回',async()=>{
      const h=mount('page-order-list');
      check('订单列表初始显示三笔样例',h.shadowRoot.querySelectorAll('.page-order-button').length===3);
      click(h,'order-filter','[data-filter="unpaid"]');
      check('待付款筛选只显示对应订单',h.shadowRoot.querySelectorAll('.page-order-button').length===1&&text(h,'.page-order-state')==='待付款');
      click(h,'order','[data-id="WJ-DEMO-001"]');
      check('订单摘要进入对应详情',title(h)==='订单详情'&&text(h,'.page-demo').includes('WJ-DEMO-001'));
      click(h,'back');
      check('从详情返回订单列表',screen(h)==='orders');
      check('返回保留原筛选与结果',find(h,'[data-act="flow-order-filter"][data-filter="unpaid"]').getAttribute('aria-pressed')==='true'&&h.shadowRoot.querySelectorAll('.page-order-button').length===1);
      click(h,'order-filter','[data-filter="active"]');click(h,'order','[data-id="WJ-DEMO-002"]');
      check('已确认订单显示待出行',text(h,'.notice').includes('待出行'));
      check('已确认订单没有再次付款入口',!h.shadowRoot.querySelector('[data-act="flow-cashier"]'));
    });

    await scenario('结算金额、确认取消与提交',async()=>{
      const h=mount('page-checkout');
      check('结算初始金额对应单件商品',moneyAtCheckout(h)==='¥128.00',moneyAtCheckout(h));
      click(h,'quantity','[data-delta="1"][data-cart="false"]');
      check('增加数量后重算金额',moneyAtCheckout(h)==='¥256.00',moneyAtCheckout(h));
      click(h,'shipping','[data-shipping="express"]');
      check('配送费用计入总价',moneyAtCheckout(h)==='¥264.00',moneyAtCheckout(h));
      click(h,'coupon');
      check('优惠扣减后总价正确',moneyAtCheckout(h)==='¥254.00',moneyAtCheckout(h));
      const originalAddress=text(h,'[data-act="flow-address"]');
      click(h,'address');click(h,'address-choice','[data-index="1"]');click(h,'close-modal');
      check('取消地址选择不改变已应用地址',text(h,'[data-act="flow-address"]')===originalAddress);
      click(h,'address');click(h,'address-choice','[data-index="1"]');click(h,'apply-address');
      check('确认地址后才写回页面',text(h,'[data-act="flow-address"]').includes('小林'));
      type(h,'flowOrderNote','门口送达');
      const countBefore=readonlyOrders(h).length;
      click(h,'submit-scenario');click(h,'submit-order');
      check('提交期间阻止重复提交',find(h,'[data-act="flow-submit-order"]').disabled);
      await until(()=>!!h.shadowRoot.querySelector('.notice.error'),'结算失败提示');
      check('提交失败仍在结算页',screen(h)==='checkout');
      check('提交失败显示可理解原因',text(h,'.notice.error').includes('提交失败'));
      check('提交失败保留备注',find(h,'[data-bind="flowOrderNote"]').value==='门口送达');
      check('提交失败没有增加订单',readonlyOrders(h).length===countBefore);
      click(h,'submit-order');
      await until(()=>screen(h)==='cashier','成功提交后进入收银台');
      check('提交成功进入收银台而非支付成功页',title(h)==='收银台');
      check('收银台金额对应已提交快照',text(h,'.page-empty .page-money')==='¥254.00');
      check('创建的是待付款订单',readonlyOrders(h).length===countBefore+1&&readonlyOrders(h)[0].status==='unpaid');
      click(h,'pay');
      check('发起支付先进入待确认',screen(h)==='result'&&text(h,'.page-empty h2')==='支付结果待确认');
      check('提交支付不提前标成已支付',readonlyOrders(h)[0].status==='unpaid');
      click(h,'query-payment');
      check('查询期间防止重复查询',find(h,'[data-act="flow-query-payment"]').disabled);
      await until(()=>!find(h,'[data-act="flow-query-payment"]').disabled,'支付查询结束');
      check('没有成功证据时查询仍待确认',text(h,'.page-empty h2')==='支付结果待确认'&&text(h,'.notice').includes('仍是待确认'));
      click(h,'settle-success');
      check('明确成功回执才显示成功',text(h,'.page-empty h2')==='支付成功'&&readonlyOrders(h)[0].status==='active');
      click(h,'view-current-order');
      check('查看订单反映已确认支付',title(h)==='订单详情'&&text(h,'.notice').includes('待出行'));
      click(h,'back');
      check('结果返回不重复压入订单详情',screen(h)==='orders');
      geometry(h,'订单流程结果');
    });

    await scenario('收银台取消与失败重试',async()=>{
      const h=mount('page-cashier');click(h,'method','[data-method="wallet"]');
      check('选择支付方式有明确选中态',find(h,'[data-act="flow-method"][data-method="wallet"]').getAttribute('aria-pressed')==='true');
      click(h,'cancel-payment');
      check('取消支付回到待付款订单',screen(h)==='order'&&text(h,'.notice').includes('待付款'));
      click(h,'back');check('取消支付后返回只回一层',screen(h)==='orders');
      const r=mount('page-payment-result');click(r,'settle-failure');
      check('失败结果没有显示为成功',text(r,'.page-empty h2')==='支付未完成');
      click(r,'cashier');check('失败后重试仍针对同一待付款订单',screen(r)==='cashier'&&text(r,'.page-empty').includes('WJ-DEMO-001'));
      click(r,'pay');check('重试支付重新等待可靠结果',text(r,'.page-empty h2')==='支付结果待确认');
    });

    await scenario('结算回调不劫持已离开的页面',async()=>{
      const h=mount('page-checkout');click(h,'submit-order');click(h,'back');
      check('提交期间允许离开回到购物车',screen(h)==='cart');
      await until(()=>readonlyOrders(h).length===4,'本地订单完成创建');
      check('离开后不强制跳转回收银台',screen(h)==='cart');
      check('回调提示订单可在列表查看',text(h,'.floating-note').includes('待付款订单已创建'));
    });

    await scenario('购物车选择与结算边界',async()=>{
      const h=mount('page-cart');click(h,'cart-select');
      const disabled=find(h,'[data-act="flow-cart-checkout"]');
      check('未选商品时结算禁用',disabled.disabled&&text(h,'.page-actions').includes('已选 0 件'));
      disabled.click();check('禁用结算不会导航',screen(h)==='cart');
      click(h,'cart-select');click(h,'quantity','[data-delta="1"][data-cart="true"]');
      check('已选商品数量修改更新小计',text(h,'.page-actions .page-money')==='¥256.00');
      click(h,'cart-checkout');check('去结算只进入确认页',screen(h)==='checkout'&&readonlyOrders(h).length===3);
    });

    await scenario('商品规格沿交易流程保留',async()=>{
      const h=mount('page-product');click(h,'variant','[data-variant="岩灰"]');click(h,'add-cart');
      check('加入购物车后显示所选规格',screen(h)==='cart'&&text(h,'.page-product .small')==='岩灰');
      click(h,'cart-checkout');
      check('结算摘要仍显示所选规格',screen(h)==='checkout'&&text(h,'.page-product .small')==='岩灰');
      click(h,'submit-order');await until(()=>screen(h)==='cashier','规格示例提交订单');click(h,'cancel-payment');
      check('创建的订单详情沿用所选规格',screen(h)==='order'&&text(h,'.page-product .small')==='岩灰');
    });

    await scenario('搜索筛选取消与应用',async()=>{
      const h=mount('page-search');type(h,'flowQuery','背包');
      check('搜索关键词实际过滤结果',h.shadowRoot.querySelectorAll('[data-act="flow-open-product"]').length===1&&!h.shadowRoot.querySelector('[data-act="flow-open-article"]'));
      click(h,'open-filter');click(h,'filter-choice','[data-filter="article"]');click(h,'cancel-filter');
      check('取消筛选保留已应用条件',text(h,'.spaced .small').includes('全部'));
      check('取消筛选保留搜索词与结果',find(h,'[data-bind="flowQuery"]').value==='背包'&&!!h.shadowRoot.querySelector('[data-act="flow-open-product"]'));
      click(h,'open-filter');click(h,'filter-choice','[data-filter="article"]');click(h,'apply-filter');
      check('应用条件后展示无结果原因',text(h,'.page-empty').includes('没有匹配结果'));
      click(h,'go','[data-screen="search"]');
      check('清空搜索恢复建议集合',find(h,'[data-bind="flowQuery"]').value===''&&h.shadowRoot.querySelectorAll('[data-act="flow-open-article"],[data-act="flow-open-product"]').length===2);
      click(h,'open-article');click(h,'back');
      check('从内容详情返回原搜索页',screen(h)==='search');
    });

    await scenario('编辑、预览、发布与草稿',async()=>{
      const h=mount('page-editor');check('空内容不能发布',find(h,'[data-act="flow-publish"]').disabled);
      type(h,'flowEditTitle','周末手记');type(h,'flowEditBody','在山间慢慢走。');
      click(h,'preview-editor');
      check('预览展示已输入内容',text(h,'.page-publish-preview').includes('周末手记')&&text(h,'.page-publish-preview').includes('在山间慢慢走。'));
      check('预览没有执行发布',!h.state.pageFlow.editorPublished);
      click(h,'close-modal');click(h,'back');
      check('离开未发布编辑页先询问草稿',!!h.shadowRoot.querySelector('[data-act="flow-keep-draft"]'));
      click(h,'keep-draft');click(h,'go','[data-screen="editor"]');
      check('保留草稿后重新进入仍有输入',find(h,'[data-bind="flowEditTitle"]').value==='周末手记');
      click(h,'back');click(h,'discard-editor');click(h,'go','[data-screen="editor"]');
      check('明确放弃后标题与正文清空',find(h,'[data-bind="flowEditTitle"]').value===''&&find(h,'[data-bind="flowEditBody"]').value==='');
      type(h,'flowEditTitle','新的记录');type(h,'flowEditBody','这是本地示例。');click(h,'publish');
      check('发布后进入明确的本地结果页',screen(h)==='published'&&text(h,'.notice').includes('本地发布演示已完成'));
      check('发布结果展示本次内容',text(h,'.page-publish-preview').includes('新的记录')&&text(h,'.page-publish-preview').includes('这是本地示例。'));
    });

    await scenario('消息已读与回复',async()=>{
      const h=mount('page-messages');check('消息列表初始有未读摘要',text(h,'.page-demo>.small').includes('未读 2'));
      check('消息摘要显示可辨认的时间',text(h,'[data-act="flow-message"][data-id="friend"]').includes('今天 09:30'));
      click(h,'message','[data-id="friend"]');
      check('打开对应会话',title(h)==='阿宁');
      check('空白消息不能发送',find(h,'[data-act="flow-send-message"]').disabled);
      type(h,'flowMessage','这个周末一起出发。');click(h,'send-message');
      check('回复显示在当前会话',text(h,'.page-bubble.mine').includes('这个周末一起出发。'));
      check('发送后输入清空',find(h,'[data-bind="flowMessage"]').value==='');
      click(h,'back');
      check('返回消息列表后未读数减少',screen(h)==='messages'&&text(h,'.page-demo>.small').includes('未读 1'));
      check('列表摘要更新为本次回复',text(h,'[data-act="flow-message"][data-id="friend"]').includes('这个周末一起出发。'));
      check('回复后列表时间同步更新',text(h,'[data-act="flow-message"][data-id="friend"]').includes('刚刚'));
    });

    await scenario('帮助问题上下文与返回',async()=>{
      const h=mount('page-help');type(h,'flowHelpQuery','支付');click(h,'help-question','[data-index="1"]');click(h,'support');
      check('帮助页进入支持会话保留所选问题',screen(h)==='message'&&text(h,'.notice').includes('为什么支付还待确认？'));
      click(h,'back');
      check('支持会话返回保留帮助搜索词',screen(h)==='help'&&find(h,'[data-bind="flowHelpQuery"]').value==='支付');
      check('返回帮助页保留展开答案',text(h,'.page-help-answer').includes('需要查询可靠结果'));
    });

    await scenario('登录回到原任务',async()=>{
      const h=mount('page-profile');click(h,'login');
      check('从个人任务打开身份流程',screen(h)==='auth'&&text(h,'.page-summary').includes('我的'));
      click(h,'send-auth-code');check('缺少联系信息时给出说明',text(h,'.notice.error').includes('请先填写'));
      type(h,'flowIdentity','demo@example.com');click(h,'send-auth-code');
      check('获取验证码后进入对应输入步骤',!!h.shadowRoot.querySelector('[data-bind="flowCode"]'));
      type(h,'flowCode','000000');click(h,'verify-auth');
      check('错误验证码不会完成登录',screen(h)==='auth'&&text(h,'.notice.error').includes('不匹配'));
      type(h,'flowCode','123456');click(h,'verify-auth');
      check('验证成功回到来源页',screen(h)==='profile'&&text(h,'.page-card').includes('周末旅人'));
      check('来源页不再显示登录按钮',!h.shadowRoot.querySelector('[data-act="flow-login"]'));
    });

    await scenario('Push 与返回保存列表条件',async()=>{
      const h=mount('nav-push-return');click(h,'nav-filter','[data-filter="nearby"]');
      check('导航演示先实际改变列表集合',h.shadowRoot.querySelectorAll('[data-act="flow-nav-push"]').length===1);
      click(h,'nav-push','[data-name="山间咖啡"]');
      check('Push 增加一个历史层',screen(h)==='nav-detail'&&text(h,'.page-nav-stack').includes('可返回 1 层'));
      click(h,'back');
      check('返回移除当前层而非回到全局首页',screen(h)==='nav-list'&&text(h,'.page-nav-stack').includes('可返回 0 层'));
      check('Push 返回后原筛选仍生效',h.shadowRoot.querySelectorAll('[data-act="flow-nav-push"]').length===1);
    });

    await scenario('模态关闭、应用与手机覆盖范围',async()=>{
      const h=mount('nav-modal'),historyBefore=text(h,'.page-nav-stack');
      click(h,'nav-edit');
      const overlay=find(h,'.scrim'),panel=find(h,'[role="dialog"]'),pane=find(h,'.screen');
      const o=overlay.getBoundingClientRect(),p=panel.getBoundingClientRect(),r=pane.getBoundingClientRect();
      check('模态遮罩覆盖整块手机内容视口',o.width>=r.width*.95&&o.height>=r.height*.95,JSON.stringify({overlay:{width:o.width,height:o.height},phoneContent:{width:r.width,height:r.height}}));
      check('编辑面板使用手机全宽而非小居中框',p.width>=r.width*.9,JSON.stringify({panelWidth:p.width,contentWidth:r.width}));
      check('模态打开不增加页面历史',text(h,'.page-nav-stack')===historyBefore);
      type(h,'flowNavName','未应用的昵称');click(h,'close-modal');
      check('取消模态不保存编辑',text(h,'.page-card h3')==='周末旅人');
      check('关闭模态回到原页面与历史',screen(h)==='nav-profile'&&text(h,'.page-nav-stack')===historyBefore);
      check('显式关闭后焦点回到触发入口',h.shadowRoot.activeElement?.dataset.act==='flow-nav-edit');
      click(h,'nav-edit');type(h,'flowNavName','已经确认的昵称');click(h,'save-nav-name');
      check('只有完成才应用模态输入',text(h,'.page-card h3')==='已经确认的昵称');
      check('完成模态仍不增加历史',text(h,'.page-nav-stack')===historyBefore);
      geometry(h,'模态关闭后');
    });

    await scenario('Replace 与 Reset 改变不同的历史范围',async()=>{
      const h=mount('nav-replace');
      check('替换演示原有首页和登录层',text(h,'.page-nav-stack').includes('首页 / 登录'));
      click(h,'nav-login');
      check('Replace 保留首页但去掉登录历史',text(h,'.page-nav-stack').includes('首页 / 我的收藏')&&!text(h,'.page-nav-stack').includes('登录'));
      click(h,'back');check('Replace 后返回跳过已完成登录页',title(h)==='首页');
      const r=mount('nav-reset');check('Reset 前已有多层历史',text(r,'.page-nav-stack').includes('可返回 2 层'));
      click(r,'nav-reset');
      check('Reset 后只剩新的登录起点',title(r)==='登录'&&text(r,'.page-nav-stack').includes('可返回 0 层')&&!text(r,'.page-nav-stack').includes('账户设置'));
      const disabled=find(r,'[data-act="flow-back"]');check('旧会话返回入口不可用',disabled.disabled);disabled.click();
      check('点禁用返回不会恢复旧会话',screen(r)==='nav-login');
      click(r,'nav-login');check('新会话从新历史开始',screen(r)==='nav-profile'&&text(r,'.page-nav-stack').includes('可返回 0 层'));
    });

    check('本套件未捕获未处理浏览器异常',uncaughtErrors.length===0,uncaughtErrors.join('\n'));
  }catch(e){check('页面套件初始化失败',false,e.stack||String(e));}
  finally{
    for(const h of mounted)h.remove();mounted.clear();
    window.removeEventListener('error',onError);window.removeEventListener('unhandledrejection',onError);
  }
  const report={running:false,startedAt,finishedAt:new Date().toISOString(),method:'真实浏览器 DOM 按钮/input 事件推进；只读内部状态核对订单业务不变量，没有直接写 host.state；离屏真实布局 320×680，不等同真机触摸验收。',checks:results.length,passed:results.filter(x=>x.pass).length,failed:results.filter(x=>!x.pass),uncaughtErrors,results};
  window.__pageExamplesQA=report;
  return JSON.stringify(report);
})()
