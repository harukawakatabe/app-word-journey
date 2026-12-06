export const foundation={
layout:`
safe-area|安全区|Safe Area|安全边距 / Window Insets|内容不被刘海、系统栏和底部手势区域挡住。|展示顶底安全区，切换设备后让内容边距跟随变化。|安全区不是每台手机都相同的固定留白。|safearea
screen-scaffold|屏幕骨架|Screen Scaffold|页面壳 / Scaffold|先确定顶栏、滚动内容与底部操作的位置。|顶部标题、中间滚动区、底部操作分层，内容不被操作栏覆盖。|不要把所有内容做成一张无限长的截图。|scaffold
single-column|单列布局|Single-column Layout|纵向布局|窄屏阅读、设置和表单。|内容纵向排列，用间距区分分组，长文自动换行。|单列不是把桌面三栏等比缩小。|single
two-column-grid|双列网格|Two-column Grid|商品网格 / Grid|同类商品或内容需要并排浏览。|两列等宽卡片，间距一致；点击卡片打开对应内容。|普通网格与高低不齐的瀑布流不同。|grid
sticky-header|吸顶标题|Sticky Header|固定分组标题|长内容滚动时仍需知道当前章节。|滚动列表，分组标题到顶后停留，下一组将其替换。|吸顶不代表所有顶栏永远占满屏幕。|sticky
bottom-action|底部操作栏|Bottom Action Bar|固定 CTA 栏|提交、预订等主要动作需要随时可达。|按钮固定在屏幕底部安全区之上，正文预留等高空间。|它执行动作，不是切换主栏目的底部导航。|bottom-action
collapsing-header|可收起顶栏|Collapsing Header|大标题收起 / Collapsing App Bar|浏览时希望给内容更多空间。|滚动时大标题缩成紧凑顶栏，回到顶部恢复。|不要让标题收起导致正文突然跳动。|collapsing
scroll-hide-header|随滚动隐藏顶栏|Hide-on-scroll App Bar|滚动隐藏导航栏|浏览时希望连整条应用栏也暂时让出空间。|上滑内容时隐藏整条应用栏，向下回滑或回到顶部时恢复。|大标题缩成小标题，与整条顶栏隐藏，是两个不同模式。|hide-on-scroll-bar
inset-group|内嵌分组|Inset Group|圆角分组 / Section|设置项需要按用途分组。|组内行共享容器，组间留白，每组有明确标题。|分组容器不是每行都加一张阴影卡。|inset`,
cards:`
basic-card|基础卡片|Card|内容卡片|把同一主题的信息聚在一起。|一张卡内放标题、摘要与辅助信息，层级清楚。|卡片是容器，不代表默认整卡可点。|card
elevated-card|抬升卡片|Elevated Card|阴影卡片|需要表现与背景的层次。|用轻微阴影和留白抬升内容，按下时有反馈。|不要靠鼠标悬停才显示主要信息。|elevated
outlined-card|描边卡片|Outlined Card|边框卡片|在浅色背景上安静地区分内容。|一圈细描边，无强阴影，文本仍有足够对比度。|描边只是视觉变体，不会自动增加选择功能。|outlined
interactive-card|可点击卡片|Interactive Card|整卡点击|点击一个目的地进入详情。|整卡触摸区域可进入详情，内部收藏按钮独立响应。|避免整卡点击与内部按钮同时触发。|interactive-card
selectable-card|可选卡片|Selectable Card|套餐选择卡|用户从多个套餐中选择一个。|选中后出现清晰边框和勾选标记，再次选择会更新当前值。|选择套餐不等于立刻购买套餐。|selectable-card
media-card|图文卡片|Media Card|图片卡片|展示地点、文章或商品。|图片在上、标题与说明在下，图片失败时保留占位。|不要把关键文字烧进图片里。|media-card
horizontal-card|横向卡片|Horizontal Card|左图右文|订单、门店等摘要需要节省高度。|左侧缩略图，右侧标题与两行摘要，尾部有明确入口。|别挤进太多字段使一行文字只剩几个字。|horizontal-card
membership-card|会员卡片|Membership Card|权益卡|集中展示身份与可用权益。|展示会员名称、等级和权益入口，敏感编号可隐藏。|不是支付银行卡，不应暗示可直接扣款。|membership
expandable-card|可展开卡片|Expandable Card|展开详情卡|摘要之后还有少量补充信息。|点展开显示更多说明，收起后保留摘要和当前状态。|大量内容应进入详情页，而非无限展开。|expandable-card`,
lists:`
basic-list|单行列表|Single-line List|简单列表|设置项和短条目。|每行一个主标题，点击有明确结果，行间层次清晰。|不要让用户猜哪一行可点击。|list
two-line-list|双行列表|Two-line List|标题摘要列表|通知、消息、订单摘要。|主标题下放一行次要说明，过长摘要截断但详情完整。|次要文字不应比主标题更抢眼。|two-line
avatar-list|头像列表|Avatar List|联系人列表|联系人或消息会话。|头像、名称、消息摘要和时间分层展示。|头像只是内容，不能代替姓名的无障碍标签。|avatar-list
grouped-list|分组列表|Grouped List|设置列表|多组设置和偏好。|分组标题说明用途，组内点击行进入对应设置。|分组不是可排序后台数据表。|grouped-list
disclosure-row|详情入口行|Disclosure Row|右侧箭头行|从摘要进入下一级页面。|行末方向标记表示进入，点整行进入详情，可返回。|行末开关表示立即修改，不能与进入详情混淆。|disclosure-row
swipe-actions|侧滑操作行|Swipe Actions|左滑操作 / 滑动删除|对列表项收藏或删除。|向左滑出操作，删除可撤销，并提供可见更多入口。|隐藏的手势不应是唯一操作入口。|swipe
reorder-list|长按排序列表|Reorderable List|拖拽排序|调整收藏或播放顺序。|进入编辑模式后拖动手柄排序，同时提供上移下移替代操作。|拖拽排序和左右滑出操作是两种交互。|reorder
indexed-list|字母索引列表|Indexed List|通讯录索引|大量联系人按首字母查找。|右侧索引跳到分组，当前位置有标题，索引项可轻点。|不要把索引字母当成分页页码。|indexed`,
navigation:`
tab-bar|底部主导航|Tab Bar / Navigation Bar|底部导航|切换首页、收藏、消息、我的等同级主栏目。|图标加文字，当前项清晰；切换保留各栏目的浏览位置。|它切换主入口，不是商品页的购买按钮。|bottom-nav
top-app-bar|顶部应用栏|Top App Bar|导航栏 / Navigation Bar|显示当前页标题与常用操作。|标题、返回或主入口、少量操作对齐；更多操作收进菜单。|iOS Navigation Bar 的叫法与 Android 底部 Navigation Bar 有歧义。|topbar
back-stack|返回栈|Back Stack|页面返回|从列表进入详情再回到原来位置。|点进详情后可返回，恢复原列表滚动位置和筛选条件。|返回不应总把人送回首页。|backstack
search-page|独立搜索页|Search Screen|搜索入口|搜索前显示历史，搜索后显示结果。|点击入口打开搜索页，支持输入、清空、取消和空结果。|搜索入口不是只能看不能输入的装饰框。|search-page
navigation-drawer|侧边导航抽屉|Navigation Drawer|汉堡菜单|收纳次要入口或多层内容入口。|点菜单展开侧边面板，当前入口高亮，点遮罩关闭。|不要把核心高频入口全部藏进抽屉。|drawer
deep-link|深链接|Deep Link|直达链接|从分享或通知直达具体内容。|模拟打开目标详情，找不到内容时给出说明和回首页入口。|深链接不是简单更换网页地址文字。|deep-link
anchor-sections|页内目录|Section Navigation|锚点导航|长商品详情按介绍、评价、须知跳转。|轻点栏目滚到对应段，滚动时更新当前栏目。|它在同一页定位，不是换一个主栏目。|anchors
navigation-rail|大屏导航轨|Navigation Rail|侧边图标导航|平板或较宽窗口承载主入口。|窄窗口用底部导航，宽窗口改侧边导航轨，选中目标不变。|不要把窄屏手机硬做成桌面侧栏。|rail
list-detail|列表详情布局|List-detail Layout|主从布局|手机分步浏览，平板并排看列表与详情。|窄屏点列表进入详情；宽屏列表与详情并排，选中项保留。|它不是可拖改宽度的桌面属性面板。|list-detail`,
tabs:`
underline-tabs|下划线标签|Underlined Tabs|线型标签|切换同一模块里的不同内容面板。|推荐、关注、附近横排，当前文字下有指示线，内容随选中项变。|标签页与连续数值滑块不同。|tabs
sliding-tabs|滑动指示标签|Tabs with Sliding Indicator|动画标签|切换栏目时需要连续的位置反馈。|点击标签，指示线平滑移动，对应面板同步切换。|不要只移动底线而不更新内容。|sliding-tabs
pill-tabs|胶囊标签|Pill Tabs|圆角标签|少量内容分区需要明显选中态。|各项是分离的胶囊，选中项填充，点选切换面板。|独立胶囊与共用轨道的分段控制不同。|pills
segmented-control|分段控制|Segmented Control|分段按钮 / Segmented Buttons|切换日、周、月等相近视图或少量互斥值。|选项在一个紧凑组中，当前项明显，选中值始终唯一。|不要仅凭外形断言它与所有 Tabs 的用途完全互斥。|segmented
scrollable-tabs|可滚动标签|Scrollable Tabs|横滑标签栏|内容栏目多于一屏。|标签保持单行可横向滑动，选中项滚到可见位置。|不要压缩到每个字都难点中。|scroll-tabs
icon-label-tabs|图文标签|Icon and Label Tabs|图标标签页|图标能帮助识别局部内容分区。|每项带图标与文字，当前项用多种线索标记。|只显示图标会让新手难以识别含义。|icon-tabs
badge-tabs|带角标标签|Badged Tabs|未读标签|标出消息分类中的待处理数量。|标签文字旁有数字，打开面板后按明确规则更新未读。|角标是提示，不是一个独立导航入口。|badge-tabs
swipe-pages|横滑分页内容|Swipeable Pages|左右滑页 / Pager|几组相关内容可用滑动切换。|左右滑动切换面板，顶部标签和内容同步，也可点标签。|不要劫持屏幕边缘的系统返回手势。|swipe-pages`,
menus:`
overflow-menu|更多菜单|Overflow Menu|三点菜单 / Kebab Menu|收纳当前内容的次要操作。|轻点更多打开菜单，点击某项执行并关闭，点外部取消。|主操作不应藏在更多里才能找到。|menu
pull-down-menu|下拉操作菜单|Pull-down Menu|按钮菜单|在按钮附近选择排序或操作。|按钮下方出现锚定菜单，选中项有标记，点外关闭。|选择排序值与执行删除动作需分清。|pull-menu
context-menu|长按上下文菜单|Context Menu|长按菜单|围绕一条消息或图片进行操作。|长按目标打开相关操作，同时提供可见更多按钮。|手机不能依赖鼠标右键。|context
action-sheet|操作表|Action Sheet|动作面板|让用户在几项相关动作里选择。|底部显示动作列表与取消，危险动作单独标记。|Action Sheet 不等于所有 Bottom Sheet。|action-sheet
share-sheet|系统分享面板|System Share Sheet|分享菜单|把链接或内容交给其他应用。|演示分享目标、复制和取消；真实 APP 调用系统分享能力。|网页画出的分享面板不代表已调用系统。|share
filter-menu|筛选面板|Filter Sheet|筛选抽屉|选择多个筛选条件后一次应用。|面板内改条件，点应用才提交，支持重置和取消。|取消不应偷偷保存未确认的筛选值。|filter`,
steps:`
onboarding|首次使用引导|Onboarding|新手引导|解释首次使用所需的关键价值和动作。|少量介绍页可滑动，可跳过，最后进入产品主界面。|不是每次启动都强迫用户看完。|onboarding
page-indicator|分页指示器|Page Indicator|轮播圆点 / Page Control|告诉用户当前在几页内容中的哪一页。|当前圆点有形状或大小区别，点圆点也能切页。|圆点不是有业务完成状态的步骤条。|page-dots
step-progress|多步表单进度|Step Progress|步骤条 / Stepper|预约需要时间、信息、确认三步。|展示当前步和总步数，下一步校验当前输入，返回保留值。|不要把步骤条和加减数量的 Stepper 混为一谈。|steps
coach-mark|操作引导气泡|Coach Mark|功能指引 / Spotlight|介绍一个不易发现的新功能。|突出目标位置，说明用途，提供我知道了与跳过。|它不是仅在鼠标悬停出现的 Tooltip。|coach
order-tracker|订单进度追踪|Order Tracker|物流进度 / Progress Tracker|查看订单已经走到哪一步。|已完成、当前、未来步骤区分，显示关键时间。|订单状态追踪不允许随便点成已完成。|tracker`,
accordion:`
accordion|手风琴|Accordion|折叠分组|常见问题分组展开。|点标题显示对应答案，展开状态明确，可设置同时仅开一项。|展开内容仍属于当前页，不是进入新页面。|accordion
show-more|展开更多|Show More|全文展开|长文先展示摘要。|点展开显示全文，按钮改为收起，收起后回到摘要。|不要截断后不给查看完整内容的入口。|show-more
nested-category|逐级分类|Hierarchical Categories|层级分类|从地区或分类逐级找目标。|每次选择进入下一层，显示当前位置，可返回上层。|手机多级分类不用照搬桌面文件树。|hierarchy`
};
