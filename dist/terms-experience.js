export const experience={
overlays:`
modal-sheet|模态底部面板|Modal Bottom Sheet|底部弹层 / 半屏面板|在当前任务上临时选择或填写少量信息。|从底部出现面板与遮罩，可确认、取消，底层内容暂不可操作。|它是内容容器，不等于只列动作的 Action Sheet。|sheet
resizable-sheet|可调高度面板|Sheet with Detents|分档面板 / 半屏全屏|地图详情等内容需在半屏和高位间切换。|拖动手柄在两个高度档位切换，正文独立滚动，关闭入口明确。|不同平台的高度与关闭行为需要分别实现。|detents
standard-sheet|非模态底部面板|Standard Bottom Sheet|常驻底部面板|地图与地点详情需要同时操作。|底部面板展示摘要，底层地图仍可操作，展开后显示更多内容。|没有遮罩不代表可以遮住关键底层操作。|standard-sheet
full-screen-modal|全屏模态页|Full-screen Modal|全屏编辑页|临时创作或较复杂表单。|覆盖当前内容，有关闭与完成，未保存时关闭会确认。|关闭临时任务与返回导航层级不是同一个概念。|full-modal
alert-dialog|警告确认框|Alert Dialog|确认弹窗|高代价操作需要最后确认。|标题说明后果，按钮写具体动作，保留安全的取消路径。|不应把每次普通点击都变成确认弹窗。|alert
information-dialog|信息对话框|Dialog|居中弹窗|需要用户读完并作一个明确决定。|内容简短，操作按钮有限，关闭后焦点回到原入口。|长表单不适合塞进很小的居中框。|dialog
popover|锚定气泡|Popover|气泡卡片|围绕某一入口补充少量信息。|气泡靠近入口，点击外部关闭，窄屏可改用面板。|手机不能要求先把鼠标悬停在入口上。|popover
lightbox|全屏图片查看|Image Viewer|灯箱 / Lightbox|放大查看图片。|点缩略图进入全屏，支持切图和缩放，关闭回到原位置。|不是把图片压在一个小弹窗里。|lightbox
popup-notice|活动弹窗|Promotional Modal|运营弹窗|偶发告知活动或权益。|内容与主动作清楚，关闭入口明显，可避免重复打扰。|不要用看不清的关闭按钮迫使点击。|promotion
unsaved-changes|未保存确认|Unsaved Changes Dialog|离开确认|离开编辑页可能丢失输入。|区分继续编辑与放弃修改，确认放弃才关闭并清理草稿。|用户点取消离开时不应丢失已输入内容。|unsaved`,
feedback:`
badge|数字角标|Badge|未读数 / 角标|提示某入口有未处理内容。|图标旁展示数量，超过阈值可缩写，同时提供可读说明。|角标数量不能靠颜色单独表达。|badge
status-tag|状态标签|Status Tag|类别标签 / Tag|说明订单状态或内容分类。|短文字搭配适当颜色或图标，默认只展示不执行操作。|状态标签与可点击筛选 Chip 不同。|status-tag
toast|轻提示|Toast|短暂提示|说明低风险动作已完成。|短文案短暂出现后消失，不遮挡主要操作。|需要用户做决定的信息不应一闪而过。|toast
snackbar|可操作提示条|Snackbar|撤销提示|删除后允许短时间撤销。|底部显示反馈和撤销按钮，超时消失，撤销恢复内容。|Snackbar 是应用内反馈，不是操作系统推送通知。|snackbar
inline-message|行内提示|Inline Message|就地说明|在字段或内容旁解释当前问题。|提示与对应内容靠近，说明原因和可执行的修复办法。|不要只写出了点问题却不给方向。|inline-message
banner|页内横幅|In-app Banner|提示横幅|持续提醒当前页面的状态。|横幅在内容区展示离线等状态，状态恢复后更新或移除。|应用内横幅不是锁屏通知。|banner
success-feedback|完成反馈|Success Feedback|成功提示|明确操作已经结束。|图标加文字说明成功与后续动作，必要时进入结果页。|点击按钮后马上显示成功不能替代真实操作结果。|success
notification-card|站内通知卡片|In-app Notification Card|消息卡片|展示订单或服务状态的更新。|显示标题、内容、时间与已读状态，点击后进入相关详情。|站内消息与操作系统的推送送达不是同一回事。|notification-card
haptic-feedback|触觉反馈|Haptic Feedback|振动反馈 / 触感|对选择完成等动作提供补充确认。|视觉反馈与轻量触觉协同，允许关闭触觉，不用振动替代文字结果。|网页文字示意不能证明原生触觉能力已经接入。|haptic`,
loading:`
spinner|不确定加载|Activity Indicator|Spinner / 转圈|短时间等待，暂不知道准确进度。|显示活动指示与正在做什么，完成或失败后停止。|转圈不能伪装成精确百分比。|spinner
skeleton|骨架屏|Skeleton Screen|占位骨架|等待列表或卡片首次加载。|占位结构接近最终内容，加载结束替换，失败切到错误状态。|骨架不是一直播放的装饰背景。|skeleton
shimmer|微光骨架|Shimmer Skeleton|扫光加载|在骨架上轻量提示仍在加载。|微光缓慢经过占位，减少动态偏好时停止动画。|扫光不是比普通骨架更真实的加载进度。|shimmer
linear-progress|线性进度条|Linear Progress Indicator|进度条|上传或下载有可测量的进度。|展示实际完成比例和文字进度，完成后给结果。|示例百分比是模拟值，生产不能靠计时假装真实进度。|progress
circular-progress|环形进度|Circular Progress|进度环|用紧凑空间表示可测量进度。|圆环与数字同步，能在完成和失败时退出。|环形进度与只会旋转的指示器不同。|circular
load-more|加载更多|Load More|分页加载|继续获取列表下一批内容。|列表尾部显示加载、失败重试、没有更多，保留已加载内容。|下一页失败不应清空前面已经看到的列表。|load-more
cancelable-task|可取消任务|Cancelable Task|取消上传|长任务允许用户中断。|显示进度和取消按钮，取消后停止更新，可重新开始。|取消 UI 需要同步取消或标记真实任务。|cancel-task`,
states:`
empty-state|首次空状态|Empty State|无内容|用户还没有添加任何内容。|解释这里会有什么，给创建第一项的入口。|空列表不一定是网络错误。|empty
no-results|搜索无结果|No Results|搜不到|查询成功但没有匹配内容。|显示关键词，建议修改条件或清空筛选。|无结果不等于搜索请求失败。|no-results
network-error|网络错误|Network Error|断网 / 请求失败|内容没有成功取回。|说明加载失败，可重试，保留可用缓存和已输入内容。|不要用暂无内容掩盖请求失败。|error
offline-state|离线状态|Offline State|离线缓存|当前没网但还有可读内容。|显示离线标记与缓存内容，重连后可刷新。|缓存内容可能过期，要说明更新时间。|offline
permission-denied|权限未开启|Permission Denied|授权拒绝|某能力因权限不可用。|说明该功能为何需要权限，提供替代方式或去设置入口。|不能靠自制按钮绕过操作系统权限。|permission-denied
session-expired|登录已过期|Session Expired|重新登录|访问需身份的内容时凭证失效。|说明需要重新登录，保留可恢复的任务与返回目标。|不应把用户无解释地踢回完全无关的首页。|session
unavailable-content|内容不可用|Content Unavailable|已下架 / 不存在|分享内容被删除或商品已下架。|说明内容不可用，提供返回与相似内容入口。|不要把所有不可用状态都写成网页 404。|unavailable`,
feeds:`
vertical-feed|纵向信息流|Vertical Feed|内容流|持续浏览文章或动态。|内容按规则纵向排列，点开详情后返回能恢复位置。|信息流不是要把所有内容一次加载到手机里。|feed
horizontal-carousel|横向轮播|Carousel|轮播卡片|在一小块区域浏览精选内容。|左右滑动切换卡片，有当前位置提示与可见切换入口。|不要用无法暂停的快速自动轮播干扰阅读。|carousel
masonry|双列瀑布流|Masonry Feed|瀑布流|图片比例不同的发现页。|两列项目高度随内容变化，点击进入各自详情。|瀑布流与等高商品网格不是一个布局。|masonry
stories|限时动态条|Stories Tray|故事栏 / 动态头像|从头像入口连续浏览短内容。|头像显示已看状态，点击后逐条浏览，可暂停与关闭。|不要让自动计时剥夺阅读和关闭的机会。|stories
full-screen-feed|全屏翻页流|Full-screen Pager Feed|短视频流|一次关注一条沉浸式内容。|上下切换整屏内容，当前内容可暂停，离开后停止播放。|多个不可见项目不应同时播放。|fullscreen-feed
infinite-scroll|无限滚动|Infinite Scroll|滚动续载|接近列表尾部时接着取内容。|接近尾部加载下一批，错误可重试，保留滚动位置。|无限滚动也需要结束态与可访问的加载入口。|infinite
sticky-filters|吸顶筛选栏|Sticky Filter Bar|固定筛选|长列表浏览中随时改条件。|筛选滚到顶部后停留，条件变更更新结果与选中态。|它改变结果条件，不是换主栏目。|sticky-filter`,
data:`
metric-summary|数据摘要卡|Metric Summary|指标卡 / Stat Card|运动、支出等个人数据概览。|一个主要数值配单位、时间范围与简短趋势。|用户数据卡不是后台请求量仪表盘。|metric
trend-chart|趋势折线图|Line Chart|趋势图|查看近期步数等连续变化。|图表标时间和单位，点击数据点显示值，并提供文字摘要。|不要只靠线条颜色区分数据。|chart
bar-chart|柱状图|Bar Chart|对比图|比较不同日期或类别的数值。|柱长表示数值，标签与单位清楚，可点查看详情。|不同单位不能随意放在同一刻度比较。|bars
timeline|动态时间线|Activity Timeline|活动记录 / Timeline|按时间看物流、任务或足迹。|按时间顺序排列事件，说明时间与状态。|时间线不是可以随意点选完成的表单步骤。|timeline
calendar-agenda|日历与日程|Calendar Agenda|日历视图|按日期查预约或计划。|点日期切换当天日程，无安排时显示空状态。|日期格不应挤进所有长事件标题。|agenda
key-value|详情信息组|Key-value Details|描述列表|呈现订单编号、时间和地点等。|字段与值对齐，长值换行，编号可复制。|不要硬塞成需要左右拖动的多列表格。|key-value
comparison|横向对照表|Comparison Table|方案对比|确实需要对照少量套餐指标。|行标题固定可辨认，列可横向滚动，并给滚动提示。|手机表格需要受控使用，不是默认展示全部数据。|comparison`,
commerce:`
product-card|商品卡片|Product Card|价格卡片|商品浏览与选择。|图片、名称、价格和必要规格分层，点击进入商品详情。|价格说明不能靠极小字隐藏重要条件。|product-card
sku-picker|规格选择|Product Variant Picker|SKU 选择|购买前选择颜色、尺寸等组合。|选择规格后更新价格和库存，不可售组合禁用并说明。|选中颜色不代表已经选择完整规格。|sku
quantity-selector|购买数量|Quantity Selector|购买加减器|在库存范围内修改购买数量。|加减更新数量与小计，到边界时禁用相应按钮。|库存与限购需要真实数据校验。|quantity
cart-row|购物车条目|Cart Item|购物车行|管理待购买商品。|有选择、规格、数量和价格，数量变动更新小计。|勾选商品与删除商品应有独立入口。|cart
checkout-bar|结算操作栏|Checkout Bar|底部结算栏|确认已选商品总价并去结算。|展示已选数量与总价，未选商品时说明并禁用结算。|演示结算不能宣称已付款。|checkout
address-card|地址选择卡|Address Card|收货地址|确认配送地点。|展示收件人、脱敏联系信息和地址，允许选择与编辑。|配送地址与设备实时定位不是同一个数据。|address
coupon-picker|优惠券选择|Coupon Picker|优惠选择|从可用优惠中选择一个。|区分可用不可用，显示门槛，应用后更新优惠摘要。|不可用优惠应说明原因而不是仍允许选中。|coupon
payment-result|支付结果页|Payment Result|支付状态|解释支付已成功、待确认或失败。|分开表现不同状态，待确认可查状态，失败可重试。|不能把提交支付请求当作支付成功。|payment`,
content:`
image-gallery|图片网格|Image Gallery|九宫格 / 相册网格|一条内容包含多张照片。|规则网格展示缩略图，点开可全屏浏览。|缩略图裁切不能替代完整图片查看。|gallery
image-viewer|图片缩放查看|Zoomable Image Viewer|大图查看|查看照片细节。|放大后可平移，可重置，关闭返回原上下文。|双指手势需要配替代控件。|zoom
video-player|视频播放器|Video Player|播放控件|观看一段视频。|播放暂停、进度与时长可见，离开内容暂停。|教学进度模拟不等于已经加载真实视频流。|video
audio-player|音频迷你播放器|Mini Audio Player|底部播放器|浏览其他内容时继续控制音频。|小型播放栏显示标题、播放状态和进度，可展开。|播放器不是新的底部主导航栏目。|audio
article|文章阅读页|Article Reader|图文详情|阅读较长内容。|标题、作者与正文层次明确，字号和行距支持阅读。|不要让固定操作挡住最后一段文字。|article
comment-thread|评论与回复|Comment Thread|评论列表|围绕一条内容展开讨论。|评论与回复层级清楚，可回复，发送失败保留输入。|手机端不宜无限缩进多层回复。|comments
expandable-text|长文折叠|Expandable Text|全文 / 收起|信息流中先看短摘要。|默认截取数行，点全文显示完整内容，可收起。|不要在展开后丢失作者和上下文。|show-more`,
system:`
permission-request|权限请求流程|Permission Request Flow|系统授权|用户主动使用定位或相机等能力。|先说明当前用途，再由系统请求；允许、拒绝、未询问分别处理。|自制说明页不是操作系统权限弹窗。|permission
location-picker|位置选择|Location Picker|选地点 / 地图选点|搜索或确认一个地址地点。|支持搜索、选点与手动输入，定位失败仍可继续。|设备坐标不等于用户认可的最终地址。|location
push-opt-in|通知订阅引导|Notification Opt-in|开启推送|用户希望收到订单或提醒。|解释提醒价值，允许稍后再说，真实授权交给系统。|不能把自制开关开着就当作系统已授权。|notification
biometric|生物识别验证|Biometric Authentication|Face ID / 指纹验证|快速验证当前操作人的身份。|模拟验证、取消与失败，提供允许的替代验证路径。|画出指纹图标不代表接入设备安全能力。|biometric
system-share|系统分享流程|System Sharing|跨应用分享|将链接或内容交给其他应用。|展示待分享内容，模拟选目标和取消，真实实现使用系统能力。|目标图标不是已安装应用列表的证明。|share
app-link-return|外部应用返回|External App Handoff|跳转外部应用|暂时离开 APP 完成任务再返回。|离开前保存上下文，返回后查询真实任务状态。|回到 APP 不等于外部任务已经成功。|handoff
keyboard-avoidance|键盘避让|Keyboard Avoidance|键盘顶起|输入时表单和发送按钮仍然可见。|模拟键盘出现后滚动输入区域并调整底部操作位置。|只缩小整张截图不是可靠的键盘适配。|keyboard
pull-to-sync|前后台同步|Foreground Refresh|回到前台更新|离开后返回需要刷新变化的数据。|模拟进入后台与回前台，保留界面上下文并更新状态。|后台执行与消息推送受系统限制，不能由动画证明。|sync
local-draft|本地草稿|Local Draft|自动保存|创作被打断后仍能继续。|输入后保存本地草稿，离开再回来可恢复，允许清除。|本地草稿不是跨设备云同步。|draft`,
ai:`
chat-composer|聊天输入栏|Chat Composer|消息输入框|输入消息与 AI 对话。|多行输入、发送按钮和附件入口，空白不可发送，失败保留输入。|键盘回车与发送应有明确规则。|chat
message-bubble|消息气泡|Message Bubble|聊天气泡|区分用户和助手的发言。|角色、内容与发送状态清楚，长文换行，可复制。|左右位置和颜色不能是区分角色的唯一线索。|bubbles
streaming-message|流式回答|Streaming Response|逐字输出|结果逐步到达。|边接收边显示，提供停止，结束后给出完成状态。|逐字动画本身不能证明真实流式接口已接入。|stream
typing-indicator|正在回应|Typing Indicator|思考中|等待对方开始输出。|显示正在回应，可取消或在失败后重试，不编造内部思维内容。|等待指示不应泄露或虚构模型思维过程。|typing
suggestion-chips|建议问题|Suggestion Chips|快捷提问|帮助新手开始一段对话。|点建议后填入或发送明确问题，告知两种行为的区别。|推荐语不等于已经执行外部操作。|suggestions
regenerate|重新生成|Regenerate Response|重试回答|希望得到另一个回答或重试失败任务。|重试期间显示加载，保留原答案或说明替换规则。|重试生成不应重复提交付款等有代价动作。|regenerate
action-confirmation|AI 操作确认|AI Action Confirmation|执行确认卡|AI 准备执行有实际影响的外部动作。|列出目标与影响，用户确认后执行，取消不执行，结果另行核验。|助手说完成了不代表外部系统操作成功。|ai-confirm
conversation-list|历史对话列表|Conversation List|会话列表 / Thread List|重新打开之前的 AI 对话。|显示会话标题与时间，点击恢复对应上下文，可搜索会话。|展示历史标题不代表模型已收到完整历史。|conversation-list
tool-call-card|工具执行状态卡|Tool Call Card|工具调用卡|解释助手正在查询或处理哪项任务。|区分待执行、执行中、成功与失败，显示可理解的任务结果。|工具调用成功不自动等于用户的最终目标已经完成。|tool-card
citation-chip|来源引用标记|Citation Chip|引用芯片 / Source Chip|让用户检查回答依据。|来源标记可打开对应资料，并显示清楚的来源名称。|出现一个引用编号不代表引用内容支持该条结论。|citation`,
accessibility:`
touch-target|触摸目标|Touch Target|可点击区域|图标很小但仍要方便点中。|对比图形边界与实际触摸区域，区域之间避免误触。|视觉大小与可点范围不是同一回事。|touch-target
dynamic-text|动态字体|Dynamic Type / Font Scaling|大字模式|系统字号放大后仍能使用。|切换演示字号，正文、按钮和列表允许换行或增高。|只放大文字却用固定高度裁切不算适配。|large-text
screen-reader|读屏语义|Screen Reader Semantics|VoiceOver / TalkBack|看不见屏幕时理解内容与操作。|图标有名称，角色、状态和阅读顺序清楚，状态变化可播报。|只加一个标签无法代替真机读屏测试。|reader
focus-order|焦点顺序|Focus Order|焦点管理|键盘、辅助输入或弹层打开后继续操作。|按逻辑顺序聚焦，模态内约束焦点，关闭后回到触发入口。|视觉上盖住背景不代表背景已不可聚焦。|focus
non-color-state|非颜色状态线索|Non-color State Cues|不只靠颜色|色觉差异下仍能理解状态。|用文字、图标或形状同时说明成功、错误与选中。|仅把红色改绿色不能传达完整状态。|contrast
reduced-motion|减少动态效果|Reduced Motion|减少动画|动画敏感用户需要稳定界面。|尊重减少动态偏好，提供无位移的反馈并保留操作结果。|关闭动画不应关闭功能。|reduced-motion`,
adaptation:`
responsive-window|窗口自适应|Adaptive Layout|响应式布局|手机、平板与分屏窗口都可使用。|依据可用宽度切换单列与双栏，选中内容和输入保留。|设备叫平板不意味着它一直有足够宽度。|adaptive
landscape|横屏布局|Landscape Layout|旋转适配|旋转设备后继续当前任务。|旋转后重排布局，保持输入、播放和当前页面状态。|横屏不应只是把竖屏等比拉长。|landscape
dark-mode|深色模式|Dark Mode|暗色主题|在不同环境阅读与操作。|切换语义颜色，背景、文字和边框一起适配，对比度仍可用。|不是把整张界面简单反色。|dark-mode
edge-to-edge|延伸到屏幕边缘|Edge-to-edge Layout|沉浸式布局|背景延伸到系统栏之下。|背景可延伸，文字与按钮仍避开系统遮挡区域。|沉浸式不等于忽略安全区。|edge-to-edge
text-overflow|长文本适配|Text Overflow Handling|多语言适配|名称或翻译比预期更长。|切换长文案，允许换行或合理截断，完整值有可达入口。|不能用缩到看不清的字号硬塞进固定宽度。|overflow
state-restoration|状态恢复|State Restoration|页面恢复|被中断后回到原任务。|模拟离开和恢复，保留当前页、已输入值及必要的列表位置。|进程重建与短暂切后台不是同一种生命周期。|restore`
};
