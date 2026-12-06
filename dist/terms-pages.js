const commonNote='这是由多个组件组成的完整页面范式，不是单一系统控件。iOS 与 Android 保持任务和结果一致，导航栏、返回、键盘与系统能力按各自平台实现。';
const navigationNote='这里演示应用内部的页面历史。真实 iOS、Android 的系统返回、侧滑与生命周期需要分别接入；关闭临时任务、返回上一层和清空历史不是同一个动作。';
const page=(id,name,en,aliases,use,spec,mistake,demo)=>({id,name,en,aliases,use,spec,mistake,demo,category:'page-patterns',stage:'arrive',kind:'页面范式',platforms:['ios','android'],platformNote:commonNote});
const navigation=(id,name,en,aliases,use,spec,mistake,demo)=>({id,name,en,aliases,use,spec,mistake,demo,category:'page-navigation',stage:'guide',kind:'交互模式',platforms:['ios','android'],platformNote:navigationNote});

// 接入时以同 ID 替换原 search-page、article、payment-result，保留既有链接。
export const pageTerms=[
  page('home-page','发现与首页','Home / Discovery Screen',['发现页','APP 首页'],'让用户找到产品的主要内容与下一步。','顶部有搜索与消息入口；推荐内容可进入详情，收藏、购物车和个人中心有明确入口。','首页不需要塞进所有功能；内容产品也不必带交易。','page-home'),
  page('login-page','登录与注册页','Authentication Screen',['登录页','注册流程','验证码登录'],'识别用户身份并回到需要身份的任务。','填写联系信息、模拟获取验证码并验证；取消保留原任务，成功后回到来源页。','界面显示登录成功不代表真实账户或身份服务已接入。','page-auth'),
  page('search-page','搜索与结果页','Search and Results Screen',['搜索页','搜索结果页'],'根据关键词查找相关内容。','输入关键词得到匹配结果；清空恢复建议；无结果给出修改条件入口；点结果进入对应详情。','搜索无结果是查询成功后的空集合，请求失败是另一种状态。','page-search'),
  page('filter-page','筛选页','Filter Screen',['独立筛选页','条件筛选'],'条件较多，单独一页更方便选择。','进入时编辑临时条件；应用后更新结果；取消恢复已应用条件；重置只改临时值。','筛选改变结果集合，不是切换主栏目。','page-filter'),
  page('product-detail-page','商品详情页','Product Detail Screen',['商品页','产品详情'],'了解一个商品，再决定收藏或购买。','图片、名称、价格、规格和说明分层；选择规格、改数量，再加入购物车或进入结算。','详情页、购物车、结算确认与支付结果分别解决不同任务。','page-product'),
  page('article','内容阅读详情页','Content Detail Screen',['文章页','图文详情','内容详情'],'完整阅读一条内容，并收藏以便稍后查看。','展示标题、作者、正文和相关操作；返回保留列表上下文，收藏状态能在收藏页看到。','内容详情不必出现购买按钮，也不是商品详情的同一个模板。','page-article'),
  page('publish-page','发布与编辑页','Create / Edit Screen',['发布页','编辑页','内容创作'],'输入新内容或修改已有内容。','标题与正文可编辑、可预览；退出时区分保留草稿与放弃；空内容不能发布。','预览不是发布，保存草稿也不等于公开发布。','page-editor'),
  page('favorites-page','收藏页','Saved Items Screen',['收藏列表','稍后看'],'重新找到已保存的内容。','展示收藏内容，点开进入详情；取消收藏后列表同步变化，没有收藏时给浏览入口。','收藏是用户的保存状态，不代表购买、关注或下载。','page-favorites'),
  page('message-list-page','消息列表页','Inbox Screen',['通知中心','会话列表'],'集中查看通知与会话。','显示摘要、时间与未读状态；点开会话后未读数更新，返回仍在原列表。','站内未读与系统推送是否送达需要分别处理。','page-messages'),
  page('message-detail-page','消息详情页','Conversation Screen',['会话页','聊天详情'],'阅读一段会话并回复。','区分发言人，输入非空回复才能发送，发送后本地会话追加；返回消息列表。','演示发送只修改本地示例，不向真实联系人发消息。','page-message'),
  page('profile-page','个人中心','Profile Screen',['我的','账户首页'],'查看当前身份并进入个人任务。','登录前展示登录入口；登录后展示身份摘要，能进入订单、收藏、消息和设置。','个人中心是入口集合，账户设置是具体偏好与安全项。','page-profile'),
  page('settings-page','账户与隐私设置','Account and Privacy Settings',['设置页','隐私设置'],'调整账户偏好或退出当前身份。','分组展示设置；APP 内开关立即反馈；退出登录需确认，并回到可继续浏览的状态。','APP 内偏好开关不代表操作系统权限已授权。','page-settings'),
  page('help-page','帮助与客服页','Help and Support Screen',['帮助中心','联系客服'],'先查常见问题，必要时继续求助。','搜索问题并展开答案；联系支持进入本地示例会话，保留当前问题上下文。','出现客服按钮不等于已经接通真人。','page-help'),
  page('cart-page','购物车页','Cart Screen',['购物袋','购物车列表'],'管理准备一起结算的商品。','选择商品、改数量并更新小计；没有已选商品时禁用结算，确认后进入结算页。','购物车只是待选集合；点去结算还没有提交订单或支付。','page-cart'),
  page('order-list-page','订单列表页','Order List Screen',['我的订单','订单页'],'按状态重新找到一笔订单。','筛选全部、待付款、待出行、已完成；点订单进入详情；返回保留筛选和列表位置。','订单列表与订单详情不同，列表摘要不能代替完整订单状态。','page-order-list'),
  page('order-detail-page','订单详情页','Order Detail Screen',['订单明细','订单状态页'],'查看一笔订单的状态、商品、金额与可用操作。','状态置顶，商品与金额可核对；待付款可继续支付或取消，已完成订单不出现付款按钮。','订单创建、支付完成和履约完成是不同节点。','page-order-detail'),
  page('checkout-page','结算确认页','Checkout / Order Review Screen',['Checkout','订单确认页','结算页'],'提交订单前核对商品、地址、配送、优惠和费用。','修改待确认信息并重新计算总价，提交后生成本地待付款订单，再进入收银台。','Checkout 在不同产品中范围可不同；本例特指提交订单前的确认，不等于支付成功。','page-checkout'),
  page('cashier-page','收银台','Payment Screen',['收银台页','支付方式页'],'对已经创建的待付款订单选择支付方式。','展示订单与应付金额；选支付方式后发起模拟支付；取消回到待付款订单，提交后先显示待确认。','点支付只表示发起请求，不能直接把订单标成已支付。','page-cashier'),
  page('payment-result','支付结果页','Payment Result Screen',['支付状态页','付款结果'],'明确支付成功、失败或仍待确认。','待确认可继续查询；成功后查看已确认订单；失败保留待付款订单并允许重试。','从外部支付应用返回不构成支付成功证据。','page-payment-result'),
  navigation('push-navigation','进入详情与返回','Push Navigation and Back',['Push','页面入栈','返回栈'],'从列表进入下一级页面，完成后回到原位置。','进入详情增加一层历史，返回移除当前层，保留原列表筛选与浏览位置。','进入下一层不是用一个弹窗盖住页面；返回也不应总回首页。','nav-push-return'),
  navigation('modal-navigation','模态呈现与关闭','Modal Presentation and Dismissal',['模态跳转','关闭临时任务'],'在当前页面上临时编辑少量内容。','打开编辑任务但不改变底层导航历史；取消不保存，完成才应用，关闭后回到原页面。','关闭模态任务和回退页面历史不是同一件事。','nav-modal'),
  navigation('replace-navigation','替换当前页面','Replace Navigation',['Replace','替换路由'],'登录完成后不希望返回到已完成的登录页。','替换当前历史项，之前的首页仍可返回，但返回不会再次经过登录页。','替换一项不等于清空整个返回历史。','nav-replace'),
  navigation('reset-navigation','重置页面历史','Reset Navigation',['Reset Stack','清空返回栈'],'退出身份或切换会话后，旧的受限页面不应可返回。','退出并重置为登录起点；旧会话的返回历史被清空，重新开始形成新的历史。','仅换页面外观不能阻止返回到旧的受限界面。','nav-reset')
];

export const pageJourneys=[
  {id:'identity',name:'注册与登录',goal:'完成身份识别后，回到原来的任务。',steps:[{term:'profile-page',label:'判断当前身份'},{term:'login-page',label:'联系信息与验证码'},{term:'otp-input',label:'了解验证码组件'},{term:'replace-navigation',label:'完成登录并替换登录页'}],notes:'是否必须登录取决于产品任务。不要把首次打开 APP 等同于必须先注册。'},
  {id:'discovery',name:'发现、搜索、详情与收藏',goal:'找到想看的内容，再保存下来。',steps:[{term:'home-page',label:'发现内容'},{term:'search-page',label:'查询与结果'},{term:'filter-page',label:'调整条件'},{term:'article',label:'阅读详情'},{term:'favorites-page',label:'重新找到收藏'}],notes:'本地页面示例可以连着操作。返回时保留搜索词与已应用条件。'},
  {id:'creation',name:'发布与编辑',goal:'输入、预览、保存或放弃，边界明确。',steps:[{term:'publish-page',label:'编写内容'},{term:'modal-navigation',label:'区分临时编辑与页面返回'},{term:'unsaved-changes',label:'处理未保存修改'},{term:'local-draft',label:'理解草稿保存'}],notes:'预览、草稿和公开发布是三个不同结果。'},
  {id:'commerce',name:'购物车到支付结果',goal:'看清商品选择、订单确认和支付的分工。',steps:[{term:'product-detail-page',label:'看商品与规格'},{term:'cart-page',label:'选择待结算商品'},{term:'checkout-page',label:'核对并提交订单'},{term:'cashier-page',label:'选择方式并发起支付'},{term:'payment-result',label:'确认最终支付状态'}],notes:'交易是可选的产品能力。内容、工具等非交易 APP 不需要硬加购物车和收银台；所有支付均为本地模拟。'},
  {id:'orders',name:'订单管理',goal:'根据当前状态找到正确的后续操作。',steps:[{term:'order-list-page',label:'按状态找订单'},{term:'order-detail-page',label:'核对状态与明细'},{term:'cashier-page',label:'继续支付待付款订单'},{term:'order-tracker',label:'跟踪后续履约'}],notes:'订单列表、订单详情、支付状态和履约进度分别表达不同事实。'},
  {id:'messages',name:'消息处理',goal:'从未读摘要进入详情，并明确回复结果。',steps:[{term:'message-list-page',label:'查看未读列表'},{term:'message-detail-page',label:'阅读与回复'},{term:'badge',label:'理解未读角标'},{term:'push-opt-in',label:'区分站内消息与系统通知'}],notes:'本地消息演示不代表推送已送达，也不代表真人客服已连接。'},
  {id:'permission-recovery',name:'权限拒绝与恢复',goal:'拒绝权限后仍能理解原因并继续任务。',steps:[{term:'settings-page',label:'找到偏好入口'},{term:'permission-request',label:'按需请求系统权限'},{term:'permission-denied',label:'解释拒绝与替代路径'},{term:'location-picker',label:'例如改用手动选择地点'}],notes:'APP 开关、系统权限和功能实际可用状态分别看待。'},
  {id:'account-support',name:'账户、设置与求助',goal:'找到个人任务、调整偏好并获得帮助。',steps:[{term:'profile-page',label:'个人入口'},{term:'settings-page',label:'账户与隐私'},{term:'help-page',label:'先查问题，再继续求助'},{term:'reset-navigation',label:'退出后重置历史'}],notes:'帮助页出现联系客服入口，不等于人工已经接通。'}
];
