import {esc,icon,btn,art,field} from './demo-utils.js';

const TYPE_SCREEN={
  'page-home':'home','page-auth':'auth','page-search':'search','page-filter':'filter','page-product':'product','page-article':'article','page-editor':'editor','page-favorites':'favorites','page-messages':'messages','page-message':'message','page-profile':'profile','page-settings':'settings','page-help':'help','page-cart':'cart','page-order-list':'orders','page-order-detail':'order','page-checkout':'checkout','page-cashier':'cashier','page-payment-result':'result','nav-push-return':'nav-list','nav-modal':'nav-profile','nav-replace':'nav-login','nav-reset':'nav-settings'
};
const TITLES={home:'发现',auth:'登录与注册',search:'搜索',filter:'筛选',product:'商品详情',article:'周末手记',editor:'发布记录',published:'发布结果',favorites:'我的收藏',messages:'消息',message:'会话',profile:'我的',settings:'账户与隐私',help:'帮助与支持',cart:'购物车',orders:'我的订单',order:'订单详情',checkout:'确认订单',cashier:'收银台',result:'支付结果','nav-list':'目的地','nav-detail':'目的地详情','nav-home':'首页','nav-profile':'我的资料','nav-login':'登录','nav-destination':'我的收藏','nav-settings':'账户设置'};
const STATUSES={unpaid:'待付款',active:'待出行',done:'已完成',cancelled:'已取消'};
const ADDRESSES=['阿宁 · 138••••1234｜杭州市西湖区 · 山间路 12 号','小林 · 139••••5678｜上海市静安区 · 城市路 8 号'];
const HELP_QUESTIONS=[['如何取消订单？','进入订单详情。待付款订单可以取消，已支付订单应按业务取消与退款规则处理。'],['为什么支付还待确认？','提交请求和从外部应用返回都不是成功证据，需要查询可靠结果。'],['我没有收到系统提醒。','先区分 APP 内提醒偏好、系统权限与实际送达状态。']];
const freshOrders=()=>[
  {id:'WJ-DEMO-001',title:'周末轻行背包',price:128,qty:1,status:'unpaid',time:'12 月 6 日 10:00'},
  {id:'WJ-DEMO-002',title:'山间慢游 · 一日体验',price:268,qty:1,status:'active',time:'12 月 5 日 16:30'},
  {id:'WJ-DEMO-003',title:'海边散步 · 双人体验',price:98,qty:2,status:'done',time:'12 月 1 日 09:00'}
];
const flowStyle=`<style>
.page-demo{min-height:100%;display:flex;flex-direction:column;gap:12px;color:inherit;font-size:13px}.page-demo h2{font-size:22px;line-height:1.4;margin:0}.page-demo h3{font-size:15px;margin:0 0 6px}.page-demo p{margin:0}.page-header{display:flex;align-items:center;gap:7px;min-height:40px;border-bottom:1px solid var(--line);padding-bottom:9px}.page-header strong{flex:1;font-size:16px}.page-header .btn{padding:5px;min-height:30px}.page-label{font-size:10px;color:var(--muted)}.page-card{padding:12px;background:var(--surface);border:1px solid var(--line);border-radius:12px}.page-stack{display:flex;flex-direction:column;gap:10px}.page-row{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:8px 0;font-size:12px}.page-row+.page-row{border-top:1px solid var(--line)}.page-row span:first-child{color:var(--muted)}.page-actions{position:sticky;bottom:-14px;z-index:2;background:var(--surface);border-top:1px solid var(--line);padding:11px 0 2px;display:flex;align-items:center;justify-content:space-between;gap:9px;margin-top:auto}.page-action-buttons{display:flex;gap:7px;justify-content:flex-end;flex-wrap:wrap}.page-money{font-family:Georgia,serif;font-size:23px;color:var(--accent);white-space:nowrap}.page-product{display:grid;grid-template-columns:68px 1fr;gap:10px;align-items:center}.page-product .art{height:70px}.page-product strong{font-size:13px}.page-filter-tabs{display:flex;gap:4px;overflow:auto;flex:none;border-bottom:1px solid var(--line)}.page-filter-tabs button{background:transparent;border:0;color:var(--muted);font-size:11px;padding:8px 7px;white-space:nowrap;border-bottom:2px solid transparent}.page-filter-tabs button[aria-pressed=true]{color:var(--accent);border-bottom-color:var(--accent);font-weight:600}.page-summary{font-size:12px;line-height:1.8;color:var(--muted)}.page-order-button{border:1px solid var(--line);border-radius:12px;background:var(--surface);padding:12px;text-align:left;color:inherit;width:100%;display:flex;flex-direction:column;gap:9px}.page-order-button:hover{border-color:var(--accent)}.page-order-state{font-size:11px;color:var(--accent)}.page-control-row{display:flex;gap:7px;flex-wrap:wrap}.page-control-row button{font-size:11px}.page-state-lab{border:1px dashed var(--line);padding:9px;border-radius:9px;color:var(--muted);font-size:10px;margin-top:10px}.page-state-lab .btn{font-size:10px;min-height:29px;padding:5px 8px}.page-nav-stack{border:1px dashed var(--line);padding:8px 10px;border-radius:8px;font-size:11px;color:var(--muted);line-height:1.8}.page-nav-stack strong{color:var(--accent)}.page-list-item{border:0;border-bottom:1px solid var(--line);background:var(--surface);width:100%;padding:12px;text-align:left;display:flex;gap:8px;align-items:center;color:inherit}.page-list-item .content{flex:1;min-width:0}.page-list-item small{display:block;color:var(--muted);font-size:10px;margin-top:3px}.page-list-item strong{font-size:13px}.page-empty{padding:30px 8px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:10px}.page-bubble{padding:10px 12px;max-width:87%;background:var(--surface);border:1px solid var(--line);border-radius:13px;align-self:flex-start;font-size:12px}.page-bubble.mine{background:var(--accent);color:var(--surface);align-self:flex-end}.page-form{display:flex;flex-direction:column;gap:12px}.page-home-links{display:grid;grid-template-columns:repeat(4,1fr);gap:4px}.page-home-links .btn{padding:8px 3px;font-size:10px}.page-modal{width:100%;max-height:95%;overflow:auto;display:flex;flex-direction:column;gap:12px;background:var(--surface);border-radius:18px 18px 0 0;padding:16px}.page-demo .notice{line-height:1.8}.page-demo .field{font-size:11px}.page-help-answer{font-size:12px;line-height:1.9;color:var(--muted);padding:0 12px 12px}.page-publish-preview{line-height:1.9;font-size:13px;white-space:pre-wrap;overflow-wrap:anywhere}.page-nav-tabs{display:flex;background:var(--surface);border-top:1px solid var(--line);padding:8px 0 0;margin-top:auto;gap:5px}.page-nav-tabs button{flex:1;background:transparent;border:0;color:var(--muted);font-size:11px;padding:5px}.page-nav-tabs button.active{color:var(--accent);font-weight:600}
</style>`;

function ensure(s,type){
  if(!s.pageFlow){
    const screen=TYPE_SCREEN[type]||'home';
    s.pageFlow={screen,stack:[],initialType:type,orders:freshOrders(),selectedOrder:'WJ-DEMO-001',orderFilter:'all',quantity:1,address:0,shipping:'standard',coupon:false,variant:'雾蓝',paymentMethod:'card',paymentStatus:'pending',search:'',appliedFilter:'all',draftFilter:'all',favorites:['article'],loggedIn:false,authStep:'identity',settings:{reminders:true,personalization:false},messages:[{id:'friend',name:'阿宁',time:'今天 09:30',unread:true,preview:'这周末一起去走走？',items:[{mine:false,text:'这周末一起去走走？'}]},{id:'support',name:'帮助与支持',time:'今天 09:00',unread:true,preview:'你可以先查看常见问题。',items:[{mine:false,text:'你可以先查看常见问题。这是一段本地示例会话。'}]}],messageId:type==='page-message'?'friend':null,editorPublished:false,navName:'周末旅人'};
    const origins={auth:['profile'],search:['home'],filter:['home','search'],product:['home'],article:['home'],editor:['profile'],message:['messages'],settings:['profile'],help:['profile'],cart:['home'],orders:['profile'],order:['orders'],checkout:['cart'],cashier:['orders','order'],result:['orders','order']};
    if(origins[screen])s.pageFlow.stack=origins[screen].map(value=>({screen:value,scroll:0}));
    if(screen==='message')s.pageFlow.messages[0].unread=false;
    if(type==='nav-replace')s.pageFlow.stack=[{screen:'nav-home',scroll:0}];
    if(type==='nav-reset')s.pageFlow.stack=[{screen:'nav-home',scroll:0},{screen:'nav-profile',scroll:0}];
    if(type==='page-payment-result')s.pageFlow.orders[0].paymentStatus='pending';
  }
  return s.pageFlow;
}
const order=f=>f.orders.find(o=>o.id===f.selectedOrder)||f.orders[0];
const amount=o=>(o.price*o.qty+(o.shipping==='express'?8:0)-(o.coupon?10:0));
const money=value=>'¥'+Number(value).toFixed(2);
const data=(name,value)=>`data-${name}="${esc(value)}"`;
const action=(label,name,cls='',attrs='')=>btn(label,'flow-'+name,cls,attrs);
function header(f,title,back=true){return `<div class="page-header">${back?action('‹','back','text','aria-label="返回上一页"'):''}<strong tabindex="-1" role="heading" aria-level="2">${title}</strong><span class="page-label">周末 · 本地示例</span></div>`;}
function product(o){return `<div class="page-product">${art('blue')}<div><strong>${esc(o.title)}</strong><p class="hint">${money(o.price)} × ${o.qty}</p><small class="small">${o.variant||'标准款 · 雾蓝'}</small></div></div>`;}
function counter(f,cart=false){const value=cart?f.cartQuantity||1:f.quantity;return `<div class="inline"><button class="btn secondary icon" data-act="flow-quantity" data-delta="-1" ${data('cart',cart)} aria-label="减少数量" ${value<=1?'disabled':''}>−</button><strong>${value}</strong><button class="btn secondary icon" data-act="flow-quantity" data-delta="1" ${data('cart',cart)} aria-label="增加数量" ${value>=5?'disabled':''}>＋</button></div>`;}
function totalRows(f,o=null){const current=o||{price:128,qty:f.quantity,shipping:f.shipping,coupon:f.coupon};return `<div class="page-row"><span>商品金额</span><strong>${money(current.price*current.qty)}</strong></div><div class="page-row"><span>配送费</span><strong>${current.shipping==='express'?money(8):'免运费'}</strong></div><div class="page-row"><span>优惠</span><strong>${current.coupon?'−'+money(10):'未使用'}</strong></div><div class="page-row"><span>应付金额</span><strong>${money(amount(current))}</strong></div>`;}
function navStack(f){return `<div class="page-nav-stack">返回历史：${[...f.stack.map(x=>TITLES[x.screen]||x.screen),TITLES[f.screen]||f.screen].map((x,i,a)=>i===a.length-1?`<strong>${x}（当前）</strong>`:x).join(' / ')}<br>可返回 ${f.stack.length} 层</div>`;}
function mainNav(f){return `<div class="page-nav-tabs">${[['home','发现'],['favorites','收藏'],['messages','消息'],['profile','我的']].map(([screen,label])=>`<button data-act="flow-tab" data-screen="${screen}" class="${f.screen===screen?'active':''}" aria-current="${f.screen===screen?'page':'false'}">${label}${screen==='messages'&&f.messages.some(m=>m.unread)?' · '+f.messages.filter(m=>m.unread).length:''}</button>`).join('')}</div>`;}
function emptyPage(title,description,button='去发现',to='home'){return `<div class="page-empty"><strong>${title}</strong><p class="hint">${description}</p>${action(button,'go','secondary',data('screen',to))}</div>`;}

function commerceBody(s,f){
  const o=order(f);
  switch(f.screen){
    case 'orders':{
      const list=f.orders.filter(x=>f.orderFilter==='all'||x.status===f.orderFilter);
      return `${header(f,'我的订单',false)}<div class="page-filter-tabs">${[['all','全部'],['unpaid','待付款'],['active','待出行'],['done','已完成']].map(([key,label])=>`<button data-act="flow-order-filter" data-filter="${key}" aria-pressed="${f.orderFilter===key}">${label}</button>`).join('')}</div><div class="page-stack">${list.length?list.map(x=>`<button class="page-order-button" data-act="flow-order" data-id="${x.id}"><div class="spaced" style="width:100%"><span class="small">${x.id}</span><span class="page-order-state">${STATUSES[x.status]}</span></div>${product(x)}<div class="spaced" style="width:100%"><span class="small">${x.time}</span><strong>合计 ${money(amount(x))}</strong></div></button>`).join(''):emptyPage('这个状态下没有订单','可以换一个状态查看。','查看全部','orders')}</div>${action('返回个人中心','orders-to-profile','text full')}`;
    }
    case 'order':return `${header(f,'订单详情')}<div class="notice"><strong>${STATUSES[o.status]}</strong><p>${o.status==='unpaid'?'订单已创建，尚未确认付款。':o.status==='active'?'支付已确认，等待出行。':o.status==='cancelled'?'订单已取消，不能继续付款。':'本次出行已结束。'}</p></div><div class="page-card">${product(o)}</div><div class="page-card">${totalRows(f,o)}</div><div class="page-card"><div class="page-row"><span>订单编号</span><strong>${o.id}</strong></div><div class="page-row"><span>创建时间</span><strong>${o.time}</strong></div><p class="page-summary">页面状态与可操作按钮应来自同一笔订单。</p></div><div class="page-actions">${o.status==='unpaid'?`<span class="page-money">${money(amount(o))}</span><div class="page-action-buttons">${action('取消订单','ask-cancel-order','secondary')}${action('去付款','cashier')}</div>`:action('回到订单列表','orders','secondary full')}</div>`;
    case 'checkout':{
      const item={title:'周末轻行背包',price:128,qty:f.quantity,variant:f.variant};
      return `${header(f,'确认订单')}<button class="page-order-button" data-act="flow-address"><strong>收货地址</strong><p class="page-summary">${ADDRESSES[f.address]}</p><span class="small">修改地址</span></button><div class="page-card">${product(item)}<div class="page-row"><span>数量</span>${counter(f)}</div></div><div class="page-card"><div class="page-row"><span>配送方式</span><div class="page-control-row">${action('标准 · 免运费','shipping',f.shipping==='standard'?'':'secondary',data('shipping','standard'))}${action('加急 · ¥8','shipping',f.shipping==='express'?'':'secondary',data('shipping','express'))}</div></div><div class="page-row"><span>优惠券</span>${action(f.coupon?'✓ 满 100 减 10':'使用满 100 减 10','coupon','text')}</div>${field('订单备注（可选）','flowOrderNote',s.flowOrderNote||'','text','placeholder="例如：工作日送达"')}</div><div class="page-card">${totalRows(f)}</div><div class="page-actions"><span><span class="small">合计</span><br><strong class="page-money">${money(amount({price:128,qty:f.quantity,shipping:f.shipping,coupon:f.coupon}))}</strong></span>${action(f.submitting?'正在提交…':'提交订单','submit-order','',f.submitting?'disabled':'')}</div>${f.submitError?'<p class="notice error">本地演示提交失败，已保留你的信息，请重试。</p>':''}<div class="page-state-lab">演示提交结果：${action(f.failNextSubmit?'当前：失败，可重试':'当前：正常','submit-scenario','text')}</div>`;
    }
    case 'cashier':return `${header(f,'收银台')}<div class="page-empty" style="padding:15px 0"><span class="small">订单 ${o.id} · 待付款</span><strong class="page-money">${money(amount(o))}</strong><p class="hint">选择支付方式。不会扣款。</p></div><div class="group">${[['card','银行卡'],['wallet','电子钱包']].map(([key,label])=>`<button class="page-list-item" data-act="flow-method" data-method="${key}" aria-pressed="${f.paymentMethod===key}"><span class="content"><strong>${label}</strong><small>仅展示选值与提交流程</small></span><span>${f.paymentMethod===key?'●':'○'}</span></button>`).join('')}</div><p class="page-summary">点击支付表示发起请求；成功、失败与待确认由后续结果决定。</p><div class="page-actions">${action('取消支付','cancel-payment','secondary')}${action('发起模拟支付','pay')}</div>`;
    case 'result':{
      const status=f.paymentStatus;
      const texts=status==='success'?['支付成功','已收到明确的成功结果，订单转为待出行。']:status==='failure'?['支付未完成','订单仍待付款，可以重试，不丢失订单。']:['支付结果待确认','请求已经提交，目前还不能确认是否付款。'];
      return `${header(f,'支付结果')}<div class="page-empty"><span style="font-size:38px;color:var(--accent)">${status==='success'?'✓':status==='failure'?'!':'◌'}</span><h2>${texts[0]}</h2><p class="page-summary">${texts[1]}</p><strong class="page-money">${money(amount(o))}</strong><span class="small">订单 ${o.id}</span></div><div class="page-stack">${status==='pending'?action(f.checking?'正在查询…':'查询支付状态','query-payment','',f.checking?'disabled':''):status==='failure'?action('重新选择支付方式','cashier'):''}${action('查看订单','view-current-order','secondary')}</div>${f.checkedPending?'<p class="notice">本次查询仍是待确认，不能提前显示成功。</p>':''}<div class="page-state-lab">演示回执状态：<div class="page-control-row">${action('收到成功回执','settle-success','secondary')}${action('收到失败回执','settle-failure','secondary')}${action('仍待确认','settle-pending','text')}</div></div>`;
    }
    case 'cart':{
      const qty=f.cartQuantity||1,selected=f.cartSelected!==false;
      return `${header(f,'购物车')}<div class="page-card"><button class="btn text" data-act="flow-cart-select" aria-pressed="${selected}">${selected?'☑ 已选中':'☐ 未选中'}</button>${product({title:'周末轻行背包',price:128,qty,variant:f.variant})}<div class="page-row"><span>购买数量</span>${counter(f,true)}</div></div><p class="page-summary">只计算已选商品，去结算前不会生成订单。</p><div class="page-actions"><span><span class="small">已选 ${selected?qty:0} 件</span><br><strong class="page-money">${money(selected?128*qty:0)}</strong></span>${action('去结算','cart-checkout','',selected?'':'disabled')}</div>`;
    }
    default:return null;
  }
}

function generalBody(s,f){
  const favorite=f.favorites.includes('article');
  switch(f.screen){
    case 'home':return `${header(f,'周末，去走走',false)}${action(icon('search')+' 搜索内容或商品','go','secondary full',data('screen','search'))}<div class="page-home-links">${[['favorites','收藏'],['messages','消息'],['cart','购物车'],['profile','我的']].map(([screen,label])=>action(label,'go','text',data('screen',screen))).join('')}</div><button class="card" data-act="flow-open-article">${art('blue','tall')}<div class="media-copy"><strong>把周末留给山野</strong><p>一段不用赶时间的散步</p></div></button><button class="card" data-act="flow-open-product">${art('clay')}<div class="media-copy"><strong>周末轻行背包</strong><p>轻便收纳 · ${money(128)}</p></div></button>${action('写一条周末记录','go','outline full',data('screen','editor'))}${mainNav(f)}`;
    case 'auth':return `${header(f,'登录与注册')}<p class="page-summary">${f.authReturn?'登录后回到「'+TITLES[f.authReturn]+'」。':'此示例仅改变本地身份状态。'}</p>${f.authStep==='code'?`<div class="notice">验证码已经模拟发送到 ${esc(s.flowIdentity||'你的手机号')}。演示值为 123456。</div>${field('6 位验证码','flowCode',s.flowCode||'','text','inputmode="numeric" maxlength="6" autocomplete="one-time-code"')}${action('验证并继续','verify-auth','full')}${action('修改联系信息','auth-identity','text full')}`:`${field('手机号或邮箱','flowIdentity',s.flowIdentity||'','text','placeholder="输入演示手机号或邮箱"')}<p class="hint">未注册的示例身份会在验证后创建本地资料。</p>${action('获取演示验证码','send-auth-code','full')}`}${f.authError?`<p class="notice error">${esc(f.authError)}</p>`:''}<p class="small">不会创建真实账户或发送短信。</p>`;
    case 'search':{
      const q=(s.flowQuery||'').trim(),filtered=f.appliedFilter;
      const items=[{id:'article',title:'把周末留给山野',type:'内容'},{id:'product',title:'周末轻行背包',type:'商品'}].filter(x=>(!q||x.title.includes(q))&&(filtered==='all'||filtered===x.id));
      return `${header(f,'搜索')}<div class="page-control-row" style="flex-wrap:nowrap">${field('关键词','flowQuery',s.flowQuery||'','search','data-live placeholder="试试：周末、背包"')}${action('筛选','open-filter','secondary')}</div><div class="spaced"><p class="small">条件：${filtered==='all'?'全部':filtered==='article'?'只看内容':'只看商品'}</p>${action('清空','clear-query','text')}</div><div class="group">${items.length?items.map(x=>`<button class="page-list-item" data-act="flow-open-${x.id}"><span class="content"><strong>${x.title}</strong><small>${x.type}</small></span><span>›</span></button>`).join(''):emptyPage('没有匹配结果','试试更短的关键词，或清空条件。','清空搜索','search')}</div><p class="page-summary">${items.length} 条匹配结果 · 点条目查看详情。</p>`;
    }
    case 'filter':return `${header(f,'筛选条件')}<p class="page-summary">只编辑临时条件，点击应用后才修改结果。</p><div class="group">${[['all','全部类型'],['article','只看内容'],['product','只看商品']].map(([key,label])=>`<button class="page-list-item" data-act="flow-filter-choice" data-filter="${key}" aria-pressed="${f.draftFilter===key}"><span class="content">${label}</span><span>${f.draftFilter===key?'●':'○'}</span></button>`).join('')}</div><div class="page-actions">${action('重置','reset-filter','text')}${action('取消','cancel-filter','secondary')}${action('应用','apply-filter')}</div>`;
    case 'product':return `${header(f,'商品详情')}${art('clay','tall')}<div class="spaced"><h2>周末轻行背包</h2><strong class="page-money">${money(128)}</strong></div><p class="page-summary">轻便收纳，适合一日出行。商品信息与价格均为本地样例。</p><div class="page-card"><h3>选择颜色</h3><div class="page-control-row">${['雾蓝','岩灰'].map(x=>action(x,'variant',f.variant===x?'':'secondary',data('variant',x))).join('')}</div><div class="page-row"><span>数量</span>${counter(f)}</div></div><div class="page-card"><h3>商品说明</h3><p class="page-summary">可放随身物品。确认所选规格与数量后，再决定是否加入购物车。</p></div><div class="page-actions">${action(f.favorites.includes('product')?'♥ 已收藏':'♡ 收藏','favorite-product','text')}${action('加入购物车','add-cart','secondary')}${action('去结算','product-checkout')}</div>`;
    case 'article':return `${header(f,'周末手记')}<p class="small">阿宁 · 12 月 6 日</p><h2>把周末留给山野</h2>${art('blue','tall')}<p class="page-summary">有些周末，不需要去很远。沿着熟悉的小路慢慢走，听见风经过树梢。</p><p class="page-summary">走到湖边的时候，就坐下来休息一会儿。把想去的地方留在收藏，把眼前的风景留给自己。</p><div class="page-actions">${action(favorite?'♥ 已收藏':'♡ 收藏','favorite-article','secondary')}${action('查看我的收藏','go','text',data('screen','favorites'))}</div>`;
    case 'editor':return `${header(f,'发布记录')}<div class="page-form">${field('标题','flowEditTitle',s.flowEditTitle||'','text','data-live maxlength="30" placeholder="给这段周末起个名字"')}<label class="field">正文<textarea data-bind="flowEditBody" data-live placeholder="写下你的记录…">${esc(s.flowEditBody||'')}</textarea></label><p class="small">内容仅保留在这个示例的当前任务中。</p></div><div class="page-actions">${action('预览','preview-editor','secondary')}${action('发布本地示例','publish','',s.flowEditTitle?.trim()&&s.flowEditBody?.trim()?'':'disabled')}</div>`;
    case 'published':return `${header(f,'发布结果')}<div class="notice">✓ 本地发布演示已完成</div><article class="page-card page-publish-preview"><h2>${esc(s.flowEditTitle)}</h2><p>${esc(s.flowEditBody)}</p></article><p class="small">没有向外部平台发送或公开内容。</p>${action('继续编辑这条记录','edit-published','secondary full')}`;
    case 'favorites':{
      const items=f.favorites;
      return `${header(f,'我的收藏',false)}<p class="small">${items.length} 条已保存</p><div class="page-stack">${items.length?items.map(x=>`<div class="page-card"><button class="page-list-item" data-act="flow-open-${x}"><span class="content"><strong>${x==='article'?'把周末留给山野':'周末轻行背包'}</strong><small>${x==='article'?'内容':'商品'}</small></span><span>›</span></button>${action('取消收藏','remove-favorite','text',data('item',x))}</div>`).join(''):emptyPage('还没有收藏','到发现页看看喜欢的内容。')}</div>${mainNav(f)}`;
    }
    case 'messages':return `${header(f,'消息',false)}<p class="small">未读 ${f.messages.filter(x=>x.unread).length} 条会话</p><div class="group">${f.messages.map(m=>`<button class="page-list-item" data-act="flow-message" data-id="${m.id}"><span class="avatar">${m.name.slice(0,1)}</span><span class="content"><strong>${m.name}</strong><small>${esc(m.preview)}</small></span><span style="text-align:right"><small>${m.time}</small>${m.unread?'<span class="badge">1</span>':'<span class="small">已读</span>'}</span></button>`).join('')}</div>${mainNav(f)}`;
    case 'message':{
      const m=f.messages.find(x=>x.id===(f.messageId||'friend'))||f.messages[0];
      return `${header(f,m.name)}${m.id==='support'&&f.supportContext?`<div class="notice">来自帮助页：${esc(f.supportContext)}</div>`:''}<div class="page-stack">${m.items.map(x=>`<div class="page-bubble ${x.mine?'mine':''}"><span class="sr-only">${x.mine?'你':'对方'}：</span>${esc(x.text)}</div>`).join('')}</div><p class="small">只追加本地示例，不发送真实消息。</p><div class="page-actions" style="flex-wrap:nowrap"><input aria-label="回复消息" data-bind="flowMessage" data-live value="${esc(s.flowMessage||'')}" placeholder="回复一条消息">${action('发送','send-message','',s.flowMessage?.trim()?'':'disabled')}</div>`;
    }
    case 'profile':return `${header(f,'我的',false)}<div class="page-card"><div class="inline"><span class="avatar">${f.loggedIn?'我':'?'}</span><div><h3>${f.loggedIn?'周末旅人':'还未登录'}</h3><p class="page-summary">${f.loggedIn?'当前为本地演示身份':'可以先浏览，也可以模拟登录。'}</p></div></div>${f.loggedIn?'':action('登录与注册','login','secondary full')}</div><div class="group">${[['orders','我的订单'],['favorites','我的收藏'],['messages','消息'],['editor','发布记录'],['settings','账户与隐私'],['help','帮助与支持']].map(([screen,title])=>`<button class="page-list-item" data-act="flow-go" data-screen="${screen}"><span class="content">${title}</span><span>›</span></button>`).join('')}</div>${mainNav(f)}`;
    case 'settings':return `${header(f,'账户与隐私')}<div class="group">${[['reminders','出行提醒偏好'],['personalization','内容个性化偏好']].map(([key,label])=>`<button class="page-list-item" data-act="flow-setting" data-key="${key}" role="switch" aria-checked="${f.settings[key]}"><span class="content">${label}</span><span>${f.settings[key]?'开启':'关闭'}</span></button>`).join('')}</div><p class="page-summary">这些是 APP 内的示例偏好，不能证明系统通知或定位已经授权。</p><div class="group"><button class="page-list-item" data-act="flow-go" data-screen="help"><span class="content">帮助与支持</span><span>›</span></button></div>${f.loggedIn?action('退出当前身份','ask-logout','outline full'):action('模拟登录','login','secondary full')}`;
    case 'help':{
      const questions=HELP_QUESTIONS;
      const q=s.flowHelpQuery||'';
      return `${header(f,'帮助与支持')}${field('搜索问题','flowHelpQuery',q,'search','data-live placeholder="订单、支付、提醒"')}<div class="group">${questions.map((x,i)=>({x,i})).filter(({x})=>x.join(' ').includes(q)).map(({x,i})=>`<div><button class="page-list-item" data-act="flow-help-question" data-index="${i}"><span class="content">${x[0]}</span><span>${f.helpQuestion===i?'−':'+'}</span></button>${f.helpQuestion===i?`<p class="page-help-answer">${x[1]}</p>`:''}</div>`).join('')||'<p class="hint" style="padding:12px">没有匹配问题，换个关键词试试。</p>'}</div>${action('进入支持会话示例','support','secondary full')}<p class="small">不会接通真人，也不会向外发送消息。</p>`;
    }
    default:return null;
  }
}

function navigationBody(s,f){
  const stack=navStack(f);
  switch(f.screen){
    case 'nav-list':return `${header(f,'目的地',false)}${stack}<p class="page-summary">先选一个筛选，再进入详情并返回，观察条件仍在。</p><div class="page-control-row">${action('全部','nav-filter',f.navFilter!=='nearby'?'':'secondary',data('filter','all'))}${action('附近','nav-filter',f.navFilter==='nearby'?'':'secondary',data('filter','nearby'))}</div><div class="group">${['山间咖啡','城市书店','周末市集'].slice(0,f.navFilter==='nearby'?1:3).map(name=>`<button class="page-list-item" data-act="flow-nav-push" data-name="${name}"><span class="content"><strong>${name}</strong><small>点击进入下一层</small></span><span>›</span></button>`).join('')}</div>`;
    case 'nav-detail':return `${header(f,f.navItem||'目的地详情')}${stack}${art('blue','tall')}<p class="page-summary">这是新进入的一层页面。返回时只移除这一层，原列表的“${f.navFilter==='nearby'?'附近':'全部'}”条件会保留。</p>${action('返回目的地列表','back','secondary full')}`;
    case 'nav-profile':return `${header(f,'我的资料',f.stack.length>0)}${stack}<div class="page-card"><h3>${esc(f.navName)}</h3><p class="page-summary">模态编辑关闭后，仍在这张页面。</p></div>${action('打开临时编辑','nav-edit','full')}<p class="small">取消不保存；完成才把修改应用到资料。</p>`;
    case 'nav-home':return `${header(f,'首页',false)}${stack}<div class="page-empty"><h2>回到了首页</h2><p class="page-summary">当前历史不再包含已经完成的登录页。</p>${action('重新演示登录替换','nav-restart-replace','secondary')}</div>`;
    case 'nav-login':return `${header(f,'登录',false)}${stack}<p class="page-summary">${f.initialType==='nav-reset'?'旧会话的页面已经清除，返回不能重新打开。':'登录完成后，用目标页面替换登录页，保留之前的首页。'}</p>${action(f.initialType==='nav-reset'?'开始新的会话':'模拟登录并替换当前页','nav-login','full')}${f.stack.length?action('返回首页','back','text full'):action('返回不可用 · 历史已重置','back','text full','disabled')}`;
    case 'nav-destination':return `${header(f,'我的收藏')}${stack}<div class="notice">登录已完成，当前页面替换了登录页。</div><p class="page-summary">点返回会回到首页，不会再经过登录。</p>${action('返回首页验证','back','secondary full')}`;
    case 'nav-settings':return `${header(f,'账户设置')}${stack}<div class="page-card"><strong>当前身份：周末旅人</strong><p class="page-summary">旧会话包含首页、我的资料和设置。</p></div>${action('退出并重置历史','nav-reset','outline full')}`;
    default:return null;
  }
}

function modalBody(s,f){
  if(!s.open||!f.modal)return '';
  let content='';
  if(f.modal==='address')content=`<h3>选择收货地址</h3>${ADDRESSES.map((x,i)=>`<button class="page-list-item" data-act="flow-address-choice" data-index="${i}" aria-pressed="${f.addressDraft===i}"><span class="content">${x}</span><span>${f.addressDraft===i?'●':'○'}</span></button>`).join('')}<div class="page-action-buttons">${action('取消','close-modal','secondary')}${action('确认地址','apply-address')}</div>`;
  if(f.modal==='cancel-order')content=`<h3>取消这笔待付款订单？</h3><p class="page-summary">订单会转为已取消，不会执行真实退款或扣款。</p><div class="page-action-buttons">${action('保留订单','close-modal','secondary')}${action('确认取消','cancel-order','danger')}</div>`;
  if(f.modal==='editor-exit')content=`<h3>如何处理未发布的内容？</h3><p class="page-summary">保留草稿后，再进入这个示例仍可继续。放弃会清空标题与正文。</p><div class="page-action-buttons">${action('继续编辑','close-modal','secondary')}${action('保留草稿并离开','keep-draft','text')}${action('放弃修改','discard-editor','danger')}</div>`;
  if(f.modal==='editor-preview')content=`<h3>预览</h3><div class="page-card page-publish-preview"><strong>${esc(s.flowEditTitle||'未命名记录')}</strong><p>${esc(s.flowEditBody||'暂无正文')}</p></div><p class="small">预览未发布任何内容。</p>${action('继续编辑','close-modal','secondary full')}`;
  if(f.modal==='logout')content=`<h3>退出当前身份？</h3><p class="page-summary">本地身份状态会清除，旧的受限页面不保留在返回历史里。</p><div class="page-action-buttons">${action('取消','close-modal','secondary')}${action('退出','logout','danger')}</div>`;
  if(f.modal==='nav-edit')content=`<h3>临时编辑资料</h3>${field('昵称','flowNavName',s.flowNavName||'','text','placeholder="输入新的昵称"')}<div class="page-action-buttons">${action('取消，不保存','close-modal','secondary')}${action('完成并应用','save-nav-name')}</div><p class="small">底层页面历史没有增加一层。</p>`;
  return `<div class="scrim" data-dismiss><section class="page-modal" role="dialog" aria-modal="true" aria-label="${f.modal==='nav-edit'?'临时编辑资料':'当前任务确认'}" tabindex="-1">${content}</section></div>`;
}

function renderPage(s,type){
  const f=ensure(s,type);
  const body=commerceBody(s,f)??generalBody(s,f)??navigationBody(s,f)??emptyPage('页面暂不可用','回到发现继续浏览。');
  return {html:`${flowStyle}<div class="page-demo" data-page-screen="${f.screen}">${body}</div>${modalBody(s,f)}`,caption:'完整页面与流程教学 · 本地示例，不操作真实账户、订单、支付或消息。'};
}

export function installPageExamples(views){
  for(const type of Object.keys(TYPE_SCREEN)){
    if(views[type])throw new Error('Page example would overwrite an existing demo: '+type);
    views[type]=s=>renderPage(s,type);
  }
}

const scrollOf=host=>host.shadowRoot?.querySelector('.screen')?.scrollTop||0;
function draw(host,scroll=undefined){host.render();if(scroll!==undefined){const el=host.shadowRoot?.querySelector('.screen');if(el)el.scrollTop=scroll;host.shadowRoot?.querySelector('.page-header strong')?.focus({preventScroll:true});}}
function go(host,screen,mode='push'){
  const f=host.state.pageFlow;
  if(mode==='push'&&f.screen!==screen)f.stack.push({screen:f.screen,scroll:scrollOf(host)});
  if(mode==='reset')f.stack=[];
  f.screen=screen;host.state.open=false;draw(host,0);
}
function back(host){const f=host.state.pageFlow,entry=f.stack.pop();host.state.open=false;if(entry){f.screen=entry.screen;draw(host,entry.scroll)}else go(host,f.screen.startsWith('nav-')?'nav-list':'home','reset');}
function returnToOrder(host){const f=host.state.pageFlow,index=f.stack.findLastIndex(x=>x.screen==='order');if(index>=0){const entry=f.stack[index];f.stack=f.stack.slice(0,index);f.screen='order';host.state.open=false;draw(host,entry.scroll);}else{if(!f.stack.some(x=>x.screen==='orders'))f.stack=[{screen:'orders',scroll:0}];go(host,'order','replace');}}
function showModal(host,name){const s=host.state;const triggers={address:'address','cancel-order':'ask-cancel-order','editor-exit':'back','editor-preview':'preview-editor',logout:'ask-logout','nav-edit':'nav-edit'};s.pageFlow.modal=name;s.pageFlow.returnFocus='flow-'+triggers[name];s.open=true;draw(host);host.shadowRoot?.querySelector('[role="dialog"]')?.focus({preventScroll:true});}
function closeModal(host){const s=host.state;s.open=false;draw(host);const target=host.shadowRoot?.querySelector(`[data-act="${s.pageFlow.returnFocus}"]`)||host.shadowRoot?.querySelector('.page-header strong');target?.focus({preventScroll:true});}
function settle(host,status){const f=host.state.pageFlow,o=order(f);f.paymentStatus=status;o.paymentStatus=status;if(status==='success')o.status='active';else o.status='unpaid';f.checkedPending=false;draw(host);}

export function handlePageAction(host,actionName,element){
  if(!actionName?.startsWith('flow-'))return false;
  const s=host.state,f=s.pageFlow;if(!f)return false;
  const name=actionName.slice(5),d=element?.dataset||{};
  switch(name){
    case 'go':
      if(d.screen==='orders'&&f.screen==='orders')f.orderFilter='all';
      if(d.screen==='search'&&f.screen==='search'){s.flowQuery='';f.appliedFilter='all';}
      go(host,d.screen);return true;
    case 'tab':go(host,d.screen,'reset');return true;
    case 'back':
      if(f.screen==='editor'&&(s.flowEditTitle?.trim()||s.flowEditBody?.trim())){showModal(host,'editor-exit');return true;}
      if(f.screen==='cashier'){returnToOrder(host);return true;}
      if(f.screen==='filter'){f.draftFilter=f.appliedFilter;back(host);return true;}
      back(host);return true;
    case 'orders':go(host,'orders','reset');return true;
    case 'orders-to-profile':if(f.stack.at(-1)?.screen==='profile')back(host);else go(host,'profile','reset');return true;
    case 'order-filter':f.orderFilter=d.filter;draw(host,0);return true;
    case 'order':f.selectedOrder=d.id;f.paymentStatus=order(f).paymentStatus||'pending';go(host,'order');return true;
    case 'cashier':if(order(f).status==='cancelled'||order(f).status==='active'||order(f).status==='done'){host.notify('这笔订单当前不需要继续付款。');return true;}go(host,'cashier');return true;
    case 'ask-cancel-order':showModal(host,'cancel-order');return true;
    case 'cancel-order':order(f).status='cancelled';closeModal(host);return true;
    case 'quantity':{const key=d.cart==='true'?'cartQuantity':'quantity';f[key]=Math.min(5,Math.max(1,(f[key]||1)+Number(d.delta)));draw(host);return true;}
    case 'address':f.addressDraft=f.address;showModal(host,'address');return true;
    case 'address-choice':f.addressDraft=Number(d.index);draw(host);return true;
    case 'apply-address':f.address=f.addressDraft;closeModal(host);return true;
    case 'shipping':f.shipping=d.shipping;draw(host);return true;
    case 'coupon':f.coupon=!f.coupon;draw(host);return true;
    case 'submit-scenario':f.failNextSubmit=!f.failNextSubmit;draw(host);return true;
    case 'submit-order':{
      if(f.submitting)return true;f.submitting=true;f.submitError=false;draw(host);
      const submitted={qty:f.quantity,shipping:f.shipping,coupon:f.coupon,address:f.address,variant:f.variant||'雾蓝',note:s.flowOrderNote||''},willFail=f.failNextSubmit;
      host.later(()=>{f.submitting=false;if(willFail){f.failNextSubmit=false;f.submitError=true;draw(host);if(f.screen!=='checkout')host.notify('本地示例提交失败，之前填写的信息仍保留。');return;}
        const id='WJ-DEMO-'+String(f.orders.length+1).padStart(3,'0');
        f.orders.unshift({id,title:'周末轻行背包',price:128,status:'unpaid',time:'刚刚',...submitted});f.selectedOrder=id;f.paymentStatus='pending';if(f.screen==='checkout'){f.stack=[{screen:'orders',scroll:0},{screen:'order',scroll:0}];go(host,'cashier','replace');}else{draw(host);host.notify('本地待付款订单已创建，可到订单列表查看。');}
      },450);return true;
    }
    case 'method':f.paymentMethod=d.method;draw(host);return true;
    case 'cancel-payment':f.paymentStatus='pending';returnToOrder(host);return true;
    case 'pay':if(order(f).status!=='unpaid'){host.notify('只有待付款订单可以发起支付。');return true;}f.paymentStatus='pending';order(f).paymentStatus='pending';f.checkedPending=false;go(host,'result','replace');return true;
    case 'query-payment':if(f.checking)return true;f.checking=true;draw(host);host.later(()=>{f.checking=false;f.checkedPending=f.paymentStatus==='pending';draw(host)},450);return true;
    case 'settle-success':settle(host,'success');return true;
    case 'settle-failure':settle(host,'failure');return true;
    case 'settle-pending':settle(host,'pending');return true;
    case 'view-current-order':returnToOrder(host);return true;
    case 'cart-select':f.cartSelected=f.cartSelected===false;draw(host);return true;
    case 'cart-checkout':if(f.cartSelected===false)return true;f.quantity=f.cartQuantity||1;go(host,'checkout');return true;
    case 'open-product':go(host,'product');return true;
    case 'open-article':go(host,'article');return true;
    case 'variant':f.variant=d.variant;draw(host);return true;
    case 'add-cart':f.cartQuantity=f.quantity;f.cartSelected=true;go(host,'cart');return true;
    case 'product-checkout':go(host,'checkout');return true;
    case 'favorite-product':case 'favorite-article':{const id=name==='favorite-product'?'product':'article';f.favorites=f.favorites.includes(id)?f.favorites.filter(x=>x!==id):[...f.favorites,id];draw(host);return true;}
    case 'remove-favorite':f.favorites=f.favorites.filter(x=>x!==d.item);draw(host);return true;
    case 'clear-query':s.flowQuery='';draw(host);return true;
    case 'open-filter':f.draftFilter=f.appliedFilter;go(host,'filter');return true;
    case 'filter-choice':f.draftFilter=d.filter;draw(host);return true;
    case 'reset-filter':f.draftFilter='all';draw(host);return true;
    case 'cancel-filter':f.draftFilter=f.appliedFilter;if(f.stack.length)back(host);else go(host,'search','replace');return true;
    case 'apply-filter':f.appliedFilter=f.draftFilter;if(f.stack.at(-1)?.screen==='search')back(host);else go(host,'search','replace');return true;
    case 'login':f.authReturn=f.screen;f.authStep='identity';f.authError='';s.flowCode='';go(host,'auth');return true;
    case 'send-auth-code':if(!s.flowIdentity?.trim()){f.authError='请先填写演示手机号或邮箱。';draw(host);return true;}f.authStep='code';f.authError='';s.flowCode='';draw(host);return true;
    case 'auth-identity':f.authStep='identity';f.authError='';draw(host);return true;
    case 'verify-auth':if(s.flowCode!=='123456'){f.authError='验证码不匹配，演示值是 123456。';draw(host);return true;}f.loggedIn=true;f.authError='';if(f.stack.length)back(host);else go(host,f.authReturn||'profile','replace');return true;
    case 'preview-editor':showModal(host,'editor-preview');return true;
    case 'publish':if(!s.flowEditTitle?.trim()||!s.flowEditBody?.trim())return true;f.editorPublished=true;go(host,'published','replace');return true;
    case 'edit-published':f.editorPublished=false;go(host,'editor','replace');return true;
    case 'keep-draft':s.open=false;back(host);return true;
    case 'discard-editor':s.flowEditTitle='';s.flowEditBody='';f.editorPublished=false;s.open=false;back(host);return true;
    case 'message':f.messageId=d.id;{const m=f.messages.find(x=>x.id===d.id);if(m)m.unread=false;}go(host,'message');return true;
    case 'send-message':{const text=s.flowMessage?.trim();if(!text)return true;const m=f.messages.find(x=>x.id===(f.messageId||'friend'))||f.messages[0];m.items.push({mine:true,text});m.preview=text;m.time='刚刚';s.flowMessage='';draw(host);return true;}
    case 'setting':f.settings[d.key]=!f.settings[d.key];draw(host);return true;
    case 'ask-logout':showModal(host,'logout');return true;
    case 'logout':f.loggedIn=false;f.authStep='identity';f.authReturn='profile';go(host,'auth','reset');return true;
    case 'help-question':f.helpQuestion=f.helpQuestion===Number(d.index)?null:Number(d.index);draw(host);return true;
    case 'support':f.messageId='support';f.supportContext=HELP_QUESTIONS[f.helpQuestion]?.[0]||(s.flowHelpQuery||'').trim();f.messages.find(x=>x.id==='support').unread=false;go(host,'message');return true;
    case 'nav-filter':f.navFilter=d.filter;draw(host);return true;
    case 'nav-push':f.navItem=d.name;go(host,'nav-detail');return true;
    case 'nav-edit':s.flowNavName=f.navName;showModal(host,'nav-edit');return true;
    case 'save-nav-name':if(!s.flowNavName?.trim()){host.notify('昵称不能为空。');return true;}f.navName=s.flowNavName.trim();closeModal(host);return true;
    case 'nav-login':if(f.initialType==='nav-reset')go(host,'nav-profile','reset');else go(host,'nav-destination','replace');return true;
    case 'nav-reset':go(host,'nav-login','reset');return true;
    case 'nav-restart-replace':f.stack=[{screen:'nav-home',scroll:0}];f.screen='nav-login';draw(host,0);return true;
    case 'close-modal':closeModal(host);return true;
    default:return false;
  }
}
