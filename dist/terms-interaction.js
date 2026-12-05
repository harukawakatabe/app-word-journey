export const interaction={
buttons:`
primary-button|主按钮|Primary Button|主操作 / CTA|当前页面最希望用户完成的动作。|用填充强调主动作，按下有反馈，提交中防止重复操作。|一屏不要让所有按钮都争当主按钮。|primary-button
secondary-button|次按钮|Secondary Button|辅助按钮|与主动作并列的次要选择。|视觉弱于主按钮，但仍有清楚边界与触摸反馈。|次要不等于低对比度到看不见。|secondary-button
outline-button|描边按钮|Outlined Button|边框按钮|轻量但需要可见边界的动作。|细描边、明确文字，按下时背景变化，禁用时说明原因。|描边按钮仍然执行动作，不是输入框。|outline-button
text-button|文字按钮|Text Button|无底按钮 / Ghost Button|取消、跳过等低优先级动作。|文字周围保留足够触摸区域，按下有可见反馈。|只有几个字的视觉大小不等于真实触摸区域。|text-button
icon-button|图标按钮|Icon Button|图标操作|收藏、关闭等熟悉动作。|图标有无障碍名称，点按区域大于图形本身。|不要用无说明的陌生图标承载关键动作。|icon-button
fab|悬浮操作按钮|Floating Action Button|FAB|创建等高频主动作需要随时可达。|按钮浮在内容上方，避开系统区域和其他底部操作。|不是打开所有功能的万能菜单。|fab
extended-fab|扩展悬浮按钮|Extended FAB|带文字悬浮按钮|需要用文字解释创建动作。|图标加短文字悬浮显示，滚动和底部区域不遮挡内容。|不要把完整表单都塞进悬浮按钮。|extended-fab
destructive-button|危险操作按钮|Destructive Button|删除按钮|删除或清空等有代价的动作。|用明确动作文字，必要时二次确认，完成后给反馈。|红色不能代替说明要删除什么。|danger-button
loading-button|加载按钮|Loading Button|提交中按钮|操作正在等待结果。|点按进入加载，保留操作语义，成功或失败后退出等待。|只转圈却仍能重复提交会制造重复订单。|loading-button
disabled-button|禁用按钮|Disabled Button|不可用按钮|条件未满足前阻止提交。|说明还缺什么，条件满足后立即可用，禁用时不触发动作。|不要只变灰却不给用户修复路径。|disabled-button
toggle-button|状态切换按钮|Toggle Button|收藏开关 / Pressed Button|收藏、关注等二态操作。|点按切换图标和文字，当前状态可以被读屏读取。|动作按钮与值开关的语义需结合场景。|toggle-button
toolbar|底部工具栏|Toolbar|编辑工具栏|编辑照片、文本时集中操作。|若干工具与内容关联，当前工具高亮，关键操作有文字说明。|工具栏执行动作，不是主导航。|toolbar`,
inputs:`
text-field|单行输入框|Text Field|文本输入 / Text Input|姓名、标题等短文本。|标签始终可辨认，支持输入和清空，失焦后保留值。|占位文字不是永久标签。|text-input
outlined-field|描边输入框|Outlined Text Field|边框输入|用边框明确输入区域。|标签与输入边框协调，聚焦和错误状态清楚。|不要用外观假装已做输入校验。|outlined-input
filled-field|填充输入框|Filled Text Field|底色输入|在表单中建立输入区域层次。|浅底色显示输入区域，聚焦、禁用、错误都有明确反馈。|背景填充不意味着输入内容已提交。|filled-input
textarea|多行输入框|Multiline Text Field|Textarea / 评论框|留言、反馈等长文本。|支持多行与字数提示，超限说明原因，不裁掉正文。|输入法回车可能是换行，不应误发消息。|textarea
search-field|搜索框|Search Field|Search Bar / 搜索栏|按关键词查内容。|输入后出现建议或结果，支持清空与取消，空结果有下一步。|搜索建议与最终查询结果不是同一件事。|search-input
password-field|密码输入框|Password Field|密码框|输入敏感口令。|默认隐藏，允许显隐切换，切换不丢失光标和内容。|不能把隐藏显示当作安全存储。|password
phone-field|手机号输入|Phone Number Field|电话输入 / Tel Input|手机号登录或联系信息。|区号与号码分开，使用电话键盘，清楚说明格式要求。|手机号不一定只有一种国家格式。|phone
otp-input|验证码输入|One-time Code Input|OTP / 验证码|短信或邮件一次性验证码。|支持整段粘贴、删除和重发倒计时，输入完整再提交。|分格外观不应阻止一次性粘贴完整验证码。|otp
input-error|表单错误提示|Field Validation|校验提示 / Inline Error|输入不满足明确规则。|错误贴近对应字段，说明具体问题，修正后消失。|别只弹一个全页错误让人猜哪个字段有问题。|validation
inline-edit|行内编辑|Inline Edit|就地编辑|修改昵称等少量现有内容。|点编辑进入输入状态，提供保存与取消，取消恢复原值。|输入框失焦不一定等于用户确认保存。|inline-edit
mention-input|提及输入|Mention Input|@ 输入 / Mentions|在评论中提及联系人。|输入 @ 展示候选，选中后插入可识别的提及对象。|显示蓝色文字不代表已经关联真实用户。|mentions
rich-text-editor|轻量富文本编辑|Mobile Rich Text Editor|格式编辑器|创作笔记或长评论。|编辑区配紧凑格式工具栏，可选加粗与对齐，保存后预览。|手机不应照搬占满屏幕的桌面编辑器工具栏。|rich-editor
currency-input|金额输入|Currency Input|预算输入 / Money Field|设置旅行预算或记录支出。|币种与金额分开，支持小数输入，提交时明确精度与校验规则。|不同币种不应默认拥有相同的小数规则。|currency
color-picker|色板选择器|Color Picker|颜色选择 / Swatch Picker|自定义封面或分类颜色。|用带名称的色板选择颜色，选中状态不只靠颜色表示。|选择颜色与套用整套主题不是同一件事。|color-picker`,
selection:`
checkbox|复选框|Checkbox|多选框|允许同时选择多项。|方框勾选表示是否选中，点标签也可切换。|多选不要用每项只能选一个的单选组表达。|checkbox
radio-group|单选组|Radio Group|单选按钮|几个选项中恰好选择一个。|点任意项更新唯一选中值，整行可点。|单选只是选值，未必立即提交表单。|radio
switch|开关|Switch|Toggle Switch|立即开启或关闭一个设置。|开关与文字反映同一值，修改后给出对应状态。|开启权限仍可能被系统拒绝，不能直接承诺成功。|switch
checklist|多选列表|Multiple Selection List|勾选列表|批量选内容或偏好。|每行有选择状态，顶部显示数量，允许清空。|未选、全选和部分选中需要区分。|checklist
picker-wheel|滚轮选择器|Wheel Picker|滚筒选择 / Picker|从有限有序选项里选一个值。|上下滚动选项，中间高亮当前值，确认后更新表单。|滚轮是一种样式，不是日期选择的唯一做法。|wheel
bottom-picker|底部单选面板|Selection Sheet|底部选择器|选城市、语言等有限列表。|底部展示选项，当前值标记，确认或取消后关闭。|不要沿用桌面密密麻麻的小下拉框。|bottom-picker
searchable-picker|可搜索选择器|Searchable Picker|搜索选择|候选很多，需要先搜后选。|搜索过滤选项，选中后显示选择值，无匹配时说明。|搜索框里的临时关键词不是最终选值。|search-picker
cascading-picker|级联选择器|Cascading Picker|省市区选择|后一级选项依赖前一级。|依次选择省、市、区；改上一级时清除无效下级值。|不能保留已经不属于新上级的旧选项。|cascade
filter-chips|筛选标签|Filter Chips|筛选芯片 / Choice Chips|快速开关一组筛选条件。|点按切换选中态，结果或数量随条件变化，可清空。|类别标签不可交互，筛选标签会改变条件。|filter-chips
removable-chip|可移除标签|Removable Chip|输入标签 / Token|展示已选联系人或筛选条件。|标签显示选中对象，点关闭只移除对应项，关闭操作有明确名称。|关闭标签与点标签打开详情应有独立触摸入口。|removable-chip`,
sliders:`
slider|连续滑块|Continuous Slider|数值滑块 / Range Input|调音量、亮度等近似连续值。|拖动圆点改变数值，同时显示当前值，支持键盘微调。|它不是切换内容标签的指示条。|slider
range-slider|范围滑块|Range Slider|双端滑块|选择预算的最低与最高值。|两个滑块分别调整上下限，数值不会交叉，显示当前范围。|只调整单个值时不需要两个手柄。|range-slider
stepped-slider|分档滑块|Discrete Slider|步进滑块|只能选几个固定档位。|滑块吸附到已定义档位，文字说明当前档位。|连续动画不能让用户以为中间值也可选。|stepped-slider
numeric-stepper|数量步进器|Numeric Stepper|加减器 / Spinbutton|选人数或购买数量。|减号、数值、加号排列，到最小最大值时禁用对应动作。|它与多步表单的 Stepper 不是一回事。|stepper
vertical-slider|竖向滑块|Vertical Slider|垂直调节|播放器或设备控制中的亮度调节。|上下拖动调节数值，顶部与底部含义明确，同时显示当前值。|竖向滑块不能与页面滚动争抢所有手势。|vertical-slider`,
datetime:`
date-picker|日期选择器|Date Picker|选日期|预约某一天。|日历或目标平台日期控件，选中后可确认，禁用不可预约日期。|显示一个日历不等于已经处理可预约范围。|date
date-range|日期范围选择|Date Range Picker|入住离店日期|选择连续的起止日期。|先选开始再选结束，高亮区间，结束不得早于开始。|两个互不相关的日期框不自动构成正确区间。|date-range
time-picker|时间选择器|Time Picker|选时间|选择预约时刻。|小时与分钟可调整，明确采用的时间制与可用时间范围。|不要把时长和具体时刻混淆。|time
datetime-picker|日期时间选择|Date and Time Picker|DateTime Picker|选择具体一天的某个时间。|先选日期再选时间，摘要同时显示日期、时间和必要时区。|只展示本地时间却跨时区使用会产生歧义。|datetime
month-picker|月份选择器|Month Picker|选年月|按月份查看账单或记录。|按年切换月份，当前月与选中月有区别。|月选择不需要强迫用户选择某一天。|month
duration-picker|时长选择器|Duration Picker|倒计时时长|选运动或计时持续多久。|分别调整小时与分钟，摘要表达一段时长。|30 分钟是时长，10:30 是时刻。|duration
appointment-slots|可预约时段|Time Slot Picker|时间段选择|在商家提供的固定时段中选择。|时段按钮显示余量或不可用状态，选中唯一可用时段。|不能把售罄时段表现得和可选时段一样。|time-slots`,
media:`
photo-picker|照片选择器|Photo Picker|相册选择|选一张或多张照片用于发布。|教学模拟中选择示例照片，显示选择数量，支持取消与确认。|画出的相册不等于已经访问手机相册。|photo-picker
camera-capture|相机拍摄|Camera Capture|拍照入口|拍一张照片附到当前任务。|模拟打开相机、拍摄、重拍和使用照片的完整路径。|相机权限与相册权限不是同一个能力。|camera
image-upload|图片上传队列|Image Upload Queue|上传列表|多图逐张上传。|每张图有等待、上传中、成功或失败，可移除与重试。|整体成功不能掩盖其中某一张上传失败。|upload
image-crop|图片裁剪|Image Cropper|头像裁剪|调整头像或封面可见范围。|选择裁剪比例，拖动图像位置，确认预览，取消保留原图。|裁剪预览不是已上传保存。|crop
file-picker|文件选择器|Document Picker|文件上传|从设备文件选择附件。|模拟文件列表、类型和大小，确认所选附件或取消。|桌面拖放上传区不适合成为手机唯一入口。|file-picker
voice-recording|语音录制|Voice Recording|按住说话|录制一段消息。|开始后计时，可取消或结束，录完可试听再发送。|点开始不应立即向真实联系人发送。|recording
qr-scanner|扫码器|QR Scanner|扫一扫|识别二维码进入内容。|模拟取景、识别成功与失败，提供相册或手动输入替代入口。|取景框动画不代表相机和识别服务已经接入。|scanner
rating|星级评分|Rating Control|Star Rating / 评价|选择一到五星的评价。|点星星选择评分，显示文字含义，可以重新选择。|未评分不是默认给出五星。|rating`,
gestures:`
tap|轻点与按下态|Tap and Pressed State|点按|触发普通操作。|手指按下有视觉反馈，松开后执行，移出区域可取消。|移动端的主要反馈不能依赖 Hover。|tap
long-press|长按|Long Press|按住|对内容显示次要操作。|按住后出现操作面板，普通轻点仍保留原动作。|不能把唯一重要入口藏在没有提示的长按里。|long-press
swipe-dismiss|滑动关闭|Swipe to Dismiss|滑掉 / 划走|关闭临时内容或移除项目。|拖动达到阈值后移除，未达到则回弹，提供撤销。|横向滑动不应同时触发页面返回。|swipe-dismiss
pull-refresh|下拉刷新|Pull to Refresh|下拉更新|在列表顶部重新拉取数据。|下拉出现刷新提示，松手进入加载，完成后回到列表。|刷新是重新取数据，不是继续加载下一页。|refresh
drag-reorder|拖动排序|Drag to Reorder|拖拽手柄|改变项目先后顺序。|拖动有占位与落点提示，完成后新顺序保留，提供上移替代。|拖动排序不等于拖放文件上传。|reorder
pinch-zoom|双指缩放|Pinch to Zoom|捏合缩放|查看图片细节。|双指缩放可平移，提供放大缩小和重置替代按钮。|缩放内容不应放大整个 APP 的导航栏。|zoom
double-tap|双击缩放|Double-tap to Zoom|双击|快速切换图片的查看比例。|双击在原始与放大间切换，同时保留单击的明确含义。|不要把无法发现的双击当作唯一缩放入口。|double-tap
edge-back|边缘返回|Edge Back / System Back|侧滑返回 / Predictive Back|从详情回到上一级。|教学模拟拖动返回，也有可见返回按钮，返回后恢复上一页状态。|网页模拟不等于已实现两端系统返回集成。|edge-back`
};
