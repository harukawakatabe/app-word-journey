// A related business concept is not automatically an alias for a UI component.
const word=(label,fullName,meaning,source,url,aliases=[])=>({label,fullName,meaning,source,url,aliases});
export const workTerms={
  poi:word('POI','Point of Interest','兴趣点／地点对象，例如一家店、酒店或景点，通常带名称、位置与标识。它是被搜索、展示和选择的数据，不是“位置选择器”这个控件的别名。','Google Maps','https://developers.google.com/maps/documentation/android-sdk/poi',['兴趣点','地点对象']),
  gps:word('GPS','Global Positioning System','卫星定位系统。设备获取的位置与用户最终选定的地点是两件事；搜索 POI、手动选点也不等于必须使用 GPS。','GPS.gov','https://www.gps.gov/gps',['卫星定位']),
  '3ds':word('3DS','EMV 3-D Secure','银行卡持卡人身份验证流程，可能无感通过（Frictionless），也可能要求补充验证（Challenge）。身份验证通过后，仍需分别处理支付授权、收款和最终支付结果。','EMVCo','https://www.emvco.com/dynamic/emv-3-d-secure-whitepaper-v2/introduction/',['3-D Secure','3D Secure','3DS2','3DS 2','银行卡身份验证']),
  cvc:word('CVV / CVC','Card Verification Value / Card Verification Code','银行卡安全码的常见叫法，具体命名因卡组织而异。它不是短信 OTP，也不等同于 3DS 身份验证。','Stripe','https://stripe.com/resources/more/payment-html-forms',['CVV','CVC','CSC','银行卡安全码']),
  sca:word('SCA','Strong Customer Authentication','支付中的强客户认证要求。3DS 是银行卡场景中常见的支持方式之一；SCA 是认证要求，不是另一种支付方式，适用范围需按交易与地区判断。','Stripe','https://docs.stripe.com/strong-customer-authentication',['强客户认证']),
  'auth-capture':word('Authorization / Capture','Payment Authorization and Capture','Authorization 指支付授权／预授权；Capture 指对已授权款项发起收取。它们与 3DS 的持卡人身份验证属于不同节点，不能只写一个“Auth 成功”就当作全部完成。','Stripe','https://docs.stripe.com/payments/place-a-hold-on-a-payment-method',['Auth','Pre-auth','Capture','预授权','收款']),
  webhook:word('Webhook','Server-to-server Event Notification','服务端之间传递事件的通知方式。支付服务的事件通知、APP 页面回跳、用户看到成功界面是不同环节；最终状态需要由可信的服务端结果确认。','Stripe','https://docs.stripe.com/webhooks',['异步回调','事件通知','return_url','Return URL']),
  pending:word('Pending / Processing','Payment Status Wording','海外支付界面常见的“待确认／处理中”状态词。不同服务的状态机与命名会有差异，不能把这些词或一次 APP 回跳直接解释为付款成功。','Adyen','https://docs.adyen.com/online-payments/build-your-integration/payment-result-codes/',['Pending','Processing','待确认','处理中']),
  iap:word('IAP','In-App Purchase','应用内购买，常出现在数字内容、会员或订阅产品中；Apple StoreKit 与 Google Play Billing 有各自实现。不是每笔 APP 订单都属于这种平台内购。','Apple','https://developer.apple.com/in-app-purchase/',['In App Purchase','StoreKit','Play Billing','应用内购买','内购']),
  paywall:word('Paywall','Subscription / Paid-access Offer','付费墙／订阅引导页，用来说明权益、价格并引导解锁。它与展示已有身份的会员卡、选择支付方式的收银台承担不同任务。','RevenueCat','https://www.revenuecat.com/docs/tools/paywalls',['付费墙','订阅页']),
  pdp:word('PDP','Product Detail Page','商品详情页的常见简称：围绕一个商品提供图片、规格、价格和购买动作。文章详情、订单详情不是 PDP。','Shopify','https://www.shopify.com/blog/what-is-pdp-in-ecommerce',['商品详情页']),
  plp:word('PLP','Product Listing Page','商品列表页的常见简称：把一组商品连同排序、筛选等组织起来。网格只是可能的组成部分，单个 Grid 控件不等于完整 PLP。','Shopify','https://www.shopify.com/blog/what-is-pdp-in-ecommerce',['商品列表页','Product List Page']),
  srp:word('SRP','Search Results Page','搜索结果页的常见简称，指提交查询后的结果展示。它不等同于尚未输入关键词的搜索入口，也不限定结果一定是商品。','Algolia','https://www.algolia.com/resources/asset/ebook-b2bsearchaudit/introduction-testing-search-effectiveness-in-b2b-ecommerce',['搜索结果页']),
  sku:word('SKU','Stock Keeping Unit','库存管理用的标识，常对应一个可售规格组合。SKU、颜色／尺码选项与规格选择器是不同层次，不能只选了颜色就认为规格已完整。','Shopify','https://help.shopify.com/en/manual/products/details/sku',['库存单位','库存标识']),
  atc:word('ATC','Add to Cart','电商讨论中常用的“加入购物车”简称。ATC 是一个动作／事件，不代表已经创建订单、完成 Checkout 或付款。','Shopify Community','https://community.shopify.com/t/add-to-cart-button-opening-new-page-instead-of-drawer-cart/276098',['Add-to-Cart','加入购物车']),
  otp:word('OTP','One-Time Password / One-Time Passcode','一次性密码／验证码的常见叫法；OTP Input 指承载它的输入控件。验证码本身不等于完整的双因素认证，也不保证一定通过短信发送。','Auth0','https://auth0.com/docs/secure/multi-factor-authentication',['One Time Password','One Time Passcode','OTP Input','一次性验证码']),
  mfa:word('MFA / 2FA','Multi-Factor / Two-Factor Authentication','多因素／双因素认证，关键是因素类型的组合。两个页面、两次输入或出现一个 OTP 输入框，都不能单独证明已经采用了 MFA。','Auth0','https://auth0.com/docs/secure/multi-factor-authentication',['MFA','2FA','多因素认证','双因素认证']),
  sso:word('SSO','Single Sign-On','单点登录：多个应用或服务复用身份会话。一个“使用 Google 登录”的按钮并不能独自说明整个产品已经具备哪一种 SSO 会话与退出规则。','Auth0','https://auth0.com/docs/authenticate/single-sign-on',['Single Sign On','单点登录']),
  oauth:word('OAuth 2.0','Authorization Framework','授权框架，解决应用获准访问哪些资源。它不应直接当作“身份认证”的同义词；登录身份通常还涉及 OIDC 等协议。','IETF','https://www.rfc-editor.org/rfc/rfc6749',['OAuth','OAuth2','OAuth 2','授权协议']),
  oidc:word('OIDC','OpenID Connect','建立在 OAuth 2.0 之上的身份层，用于表达用户身份与认证结果。OAuth、OIDC 和登录页 UI 不应混成同一个概念。','OpenID Foundation','https://openid.net/developers/how-connect-works/',['OpenID Connect','身份认证协议']),
  cta:word('CTA','Call to Action','引导用户完成下一步目标的行动入口，例如“加入购物车”或“开始预约”。CTA 可以由按钮或链接承载，不是某一种填充样式的专属名称。','Shopify','https://www.shopify.com/blog/what-is-pdp-in-ecommerce',['行动号召','主行动入口']),
  fab:word('FAB','Floating Action Button','悬浮操作按钮的标准简称；带文字的常称 Extended FAB。它承载一个突出动作，不应与底部主导航或任意悬浮工具条混淆。','Android Developers','https://developer.android.com/develop/ui/compose/components/fab',['Extended FAB','悬浮操作按钮']),
  qr:word('QR Code','QR = Quick Response','二维码的常见英文叫法，QR 表达快速读取的命名理念。扫码器负责识别码中数据，后续打开链接、查验票券或发起付款是不同任务。','DENSO WAVE','https://www.qrcode.com/en/history/',['QR','Quick Response Code','二维码']),
  ime:word('IME','Input Method Editor','输入法编辑器，Android 文档中讨论软键盘及输入区域时经常使用。键盘避让处理它占用的空间，但键盘图片本身不是实际 IME。','Android Developers','https://developer.android.com/develop/ui/views/touch-and-input/creating-input-method',['输入法','软键盘']),
  'universal-links':word('Universal Links','iOS Universal Links','iOS 的网站与 APP 关联机制：用经过关联的网页链接打开对应 APP 内容。它是 Deep Link 的一种实现方式，不能与自定义 URL Scheme 或所有页面跳转混为一谈。','Apple','https://developer.apple.com/documentation/xcode/supporting-universal-links-in-your-app',['Universal Link','Universal Links','URL Scheme','深链接']),
  'app-links':word('App Links','Android App Links','Android 通过网站关联验证的网页链接，可直达对应 APP 内容。它与 iOS Universal Links 的目标相近，平台配置与验证方式需要分别处理。','Android Developers','https://developer.android.com/training/app-links',['App Link','App Links','Verified Links','已验证链接']),
  i18n:word('i18n','Internationalization','国际化：让产品结构、文案、格式和布局具备适配多语言／地区的能力。18 表示 i 与 n 之间省略的字母数。','W3C','https://www.w3.org/International/questions/qa-i18n',['Internationalisation','国际化']),
  l10n:word('l10n','Localization','本地化：针对具体语言与地区调整产品，包括翻译、日期、货币、地址和文化习惯。10 表示 l 与 n 之间的字母数，本地化不只是换一批中文字符串。','W3C','https://www.w3.org/International/questions/qa-i18n',['Localisation','本地化']),
  rtl:word('RTL / LTR','Right-to-left / Left-to-right','从右向左／从左向右的书写方向，例如阿拉伯文常需 RTL 支持。相关适配涉及阅读与布局方向，不能只把一段文字右对齐。','W3C','https://www.w3.org/International/questions/qa-scripts',['RTL','LTR','Right to Left','Left to Right','双向排版']),
  a11y:word('a11y','Accessibility','无障碍的常用缩写，11 表示 a 与 y 之间的字母数。范围包含读屏、触摸目标、对比度、字体、焦点等，不是 Screen Reader 单个能力的别名。','MDN','https://developer.mozilla.org/en-US/docs/Glossary/Accessibility',['Accessibility','无障碍']),
  faq:word('FAQ','Frequently Asked Questions','常见问题内容的集合。FAQ 可以用手风琴呈现，但 FAQ 指内容组织，Accordion 指展开收起的交互组件。','Cambridge Dictionary','https://dictionary.cambridge.org/dictionary/english/faq',['常见问题']),
  ugc:word('UGC','User-generated Content','用户生成内容，例如用户发布的笔记、图片和评论。它说明内容来源，不是“发布页”或所有信息流的另一个名字。','Google Play','https://support.google.com/googleplay/android-developer/answer/9876937?hl=en',['User Generated Content','用户生成内容']),
  dm:word('DM','Direct Message','私信，面向指定用户的私人消息，也可存在群组私聊。它与公开评论、系统通知和 AI 对话属于不同消息场景。','TikTok','https://support.tiktok.com/en/using-tiktok/messaging-and-notifications/direct-message-settings',['Direct Messaging','私信']),
  fyp:word('FYP','For You Page','用户与产品讨论中常见的“为你推荐”叫法，TikTok 官方也使用 For You feed。它强调推荐内容，普通的全屏上下翻页布局不会自动带来个性化推荐能力。','TikTok Newsroom','https://newsroom.tiktok.com/5-tips-for-tiktok-creators/?lang=en',['For You','For You Feed','推荐页']),
  'ghost-button':word('Ghost Button','Transparent / Ghost Button Variant','在 Ant Design 等系统里，Ghost 通常强调透明底以及相应的文字／边框处理。Text Button 的无填充文字样式不能直接与它画等号，交接时应说明边框和背景。','Ant Design','https://ant.design/components/button/',['幽灵按钮']),
  'choice-chip':word('Choice Chip','Single-choice Chip in Flutter','Flutter 中 ChoiceChip 表达一组内单选；本例的 Filter Chips 可多选筛选。具体命名应随组件库与选择规则说明，不能把 Choice Chips 当作所有筛选芯片的通用别名。','Flutter','https://api.flutter.dev/flutter/material/ChoiceChip-class.html',['Choice Chips','ChoiceChip','单选芯片']),
  'predictive-back':word('Predictive Back','Android Predictive Back Gesture','Android 中让用户预览返回目标的系统手势体验。普通侧滑返回不自动包含这种预览；现有示例演示返回语义，并未模拟系统预测动画。','Android Developers','https://developer.android.com/guide/navigation/custom-back/predictive-back-gesture',['预测性返回']),
  hamburger:word('Hamburger Menu','Three-line Navigation Trigger','三横线导航入口的常见俗称，通常用于打开侧边导航。它描述常见入口形式，不表示所有 Drawer 必须使用这种图标。','Android Developers','https://developer.android.com/develop/ui/compose/components/drawer',['汉堡菜单']),
  'overflow-names':word('More / Overflow','Kebab / Meatballs Menu Naming','三点“更多”菜单的工作叫法；竖三点常被叫 Kebab，横三点常被叫 Meatballs。不同组件库命名并不完全统一，交接时说明图标方向和菜单动作更准确。','Atomic','https://documentation.atomic.io/guide/cards/overflow-menu',['Kebab','Kebab Menu','Meatballs','Meatballs Menu','更多菜单']),
  stepper:word('Stepper','Numeric Stepper / Step Progress','有的平台用 Stepper 指加减数量控件，有的设计系统用它指多步进度。交接时说明是在“调整一个数字”，还是“推进任务步骤”，不要只报缩写或名称。','Apple HIG','https://developer.apple.com/design/human-interface-guidelines/steppers',['Spinbutton','步骤条','数字步进']),
  draft:word('Draft / Autosave','Draft State and Automatic Saving','Draft 是尚未发布的草稿状态，Autosave 是自动保存动作。自动保存之后仍可能只是草稿，也不自然意味着已云同步或已公开发布。','RevenueCat','https://www.revenuecat.com/docs/tools/paywalls/creating-paywalls',['Draft','Autosave','草稿','自动保存']),
  'sign-out':word('Sign out / Log out','End the Current Login Session','海外 APP 常见的退出登录叫法，表示结束会话。它不代表 Delete Account（删除／注销账户），返回历史和其他应用会话也需按产品规则处理。','Auth0','https://auth0.com/docs/authenticate/login/logout',['Sign Out','Signout','Log Out','Logout','Delete Account','退出登录']),
  rte:word('RTE','Rich Text Editor','富文本编辑器的常见简称，支持文字格式等编辑能力。轻量手机 RTE 与桌面文档编辑器的功能范围可以不同。','TinyMCE','https://www.tiny.cloud/blog/rich-text-editor/',['富文本编辑器']),
  wysiwyg:word('WYSIWYG','What You See Is What You Get','“所见即所得”的编辑体验：编辑时能看到格式效果。它描述编辑体验，不能只凭一个工具栏就判断输出和所有排版能力均已实现。','TinyMCE','https://www.tiny.cloud/blog/rich-text-editor/',['所见即所得']),
  postal:word('Postal code / ZIP Code','Country-specific Postal Address Fields','海外表单中的邮编叫法；美国常用 ZIP Code，其他地区也常见 Postal code 或 Postcode。国家与格式规则需要分开，不能把所有地区都限制成同一种五位数字。','USPS','https://faq.usps.com/s/article/ZIP-Code-The-Basics',['Postal Code','Postcode','ZIP','ZIP Code','邮编']),
  push:word('Push','Push Notification','系统推送通知的常见简称。它与站内 Inbox／未读列表不是同一通道，开启一个 APP 内偏好开关不代表已取得系统权限或已成功送达。','Android Developers','https://developer.android.com/develop/ui/views/notifications',['Push Notification','推送']),
  sse:word('SSE','Server-sent Events','服务端向客户端持续发送事件的一种通信方式，可用于流式内容。SSE 是传输方式，不是“逐字动画”控件，也不能仅凭动画确认真实流式连接已接入。','MDN','https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events',['Server Sent Events','流式传输']),
  eta:word('ETA','Estimated Time of Arrival','预计到达时间，常见于出行和订单追踪。预计值不代表已经到达、送达或完成履约，发生变化时需要明确更新。','Google Maps','https://developers.google.com/maps/documentation/mobility',['预计到达时间'])
};

// Only genuinely interchangeable names belong in the alias field.
export const commonAliasAdditions={
  'product-detail-page':['PDP','Product Detail Page'],
  'rich-text-editor':['RTE','Rich Text Editor'],
  'text-button':['Text Button'],
  'filter-chips':['Filter Chip'],
  'navigation-drawer':['Hamburger Menu'],
  'overflow-menu':['More Menu'],
  'search-field':['Search Box'],
  'otp-input':['OTP Input'],
  'checkbox':['Tick Box'],
  'numeric-stepper':['Stepper'],
  'removable-chip':['Input Chip'],
  'sku-picker':['SKU Picker','Variant Selector'],
  'cart-page':['Basket','Shopping Bag'],
  'login-page':['Sign in','Sign up'],
  'profile-page':['My Account'],
  'full-screen-modal':['Full-screen Dialog']
};
export const misleadingAliases={
  'text-button':['Ghost Button'],
  'filter-chips':['Choice Chips'],
  'edge-back':['Predictive Back']
};
export const termWorkTerms={
  'two-column-grid':['plp'], 'product-card':['pdp','atc'],
  'product-detail-page':['pdp','sku','atc'], 'filter-page':['plp'], 'search-page':['srp'],
  'sku-picker':['sku'], 'cart-page':['atc'], 'cart-row':['sku'],
  'checkout-page':['iap','atc'], 'cashier-page':['3ds','cvc','sca','auth-capture'],
  'payment-result':['pending','webhook'], 'membership-card':['paywall','iap'],
  'order-detail-page':['auth-capture'], 'order-tracker':['eta'],
  'login-page':['sso','mfa','oauth','oidc'], 'otp-input':['otp','mfa'],
  'biometric':['mfa'], 'settings-page':['sign-out'], 'reset-navigation':['sign-out'],
  'primary-button':['cta'], 'bottom-action':['cta'], 'fab':['fab'], 'extended-fab':['fab'],
  'rich-text-editor':['rte','wysiwyg'], 'publish-page':['ugc','draft'], 'local-draft':['draft'],
  'comment-thread':['ugc'], 'vertical-feed':['ugc'], 'full-screen-feed':['fyp'],
  'message-detail-page':['dm'], 'message-list-page':['dm','push'], 'push-opt-in':['push'],
  'help-page':['faq'], 'accordion':['faq'],
  'location-picker':['poi','gps'], 'address-card':['postal'],
  'qr-scanner':['qr'], 'keyboard-avoidance':['ime'], 'deep-link':['universal-links','app-links'], 'app-link-return':['universal-links','app-links','webhook'],
  'text-overflow':['i18n','l10n','rtl'], 'responsive-window':['i18n','rtl'],
  'screen-reader':['a11y'], 'touch-target':['a11y'], 'dynamic-text':['a11y'],
  'streaming-message':['sse'],
  'text-button':['ghost-button'], 'filter-chips':['choice-chip'], 'edge-back':['predictive-back'],
  'navigation-drawer':['hamburger'], 'overflow-menu':['overflow-names'],
  'numeric-stepper':['stepper'], 'step-progress':['stepper']
};

// Flow links carry the correct context instead of calling business objects UI aliases.
export const flowWorkTerms={
  identity:[['otp','otp-input'],['sso','login-page'],['mfa','login-page'],['oauth','login-page'],['oidc','login-page']],
  discovery:[['poi','location-picker'],['srp','search-page'],['plp','two-column-grid'],['pdp','product-detail-page']],
  creation:[['ugc','publish-page'],['rte','rich-text-editor'],['draft','local-draft']],
  commerce:[['pdp','product-detail-page'],['sku','sku-picker'],['atc','product-detail-page'],['3ds','cashier-page'],['iap','checkout-page'],['paywall','membership-card']],
  orders:[['eta','order-tracker'],['pending','payment-result'],['webhook','payment-result']],
  messages:[['dm','message-detail-page'],['push','push-opt-in']],
  'permission-recovery':[['poi','location-picker'],['gps','location-picker']],
  'account-support':[['faq','help-page'],['sign-out','settings-page']]
};
export const getWorkTerms=t=>(t.workTermIds||[]).map(id=>({id,...workTerms[id]}));
export const workTermText=t=>getWorkTerms(t).map(w=>[w.label,w.fullName,w.meaning,...w.aliases].join(' ')).join(' ');
export function matchWorkTerm(t,query){
  const normalized=query.trim().toLowerCase(),words=normalized.split(/\s+/).filter(Boolean);
  if(!words.length)return null;
  const entries=getWorkTerms(t),names=w=>[w.label,w.fullName,...w.aliases];
  return entries.find(w=>names(w).some(name=>name.toLowerCase()===normalized))
    ||entries.find(w=>words.every(word=>names(w).join(' ').toLowerCase().includes(word)))
    ||entries.find(w=>words.every(word=>[...names(w),w.meaning].join(' ').toLowerCase().includes(word)))||null;
}
export const workTermLink=(termId,id)=>`#/term/${termId}?jargon=${encodeURIComponent(id)}`;
