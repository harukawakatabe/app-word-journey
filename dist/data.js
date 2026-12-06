import {commonAliasAdditions,misleadingAliases,termWorkTerms} from './work-terms.js';
import {englishAliasExtras} from './term-aliases.js';
import { foundation } from './terms-foundation.js';
import { interaction } from './terms-interaction.js';
import { experience } from './terms-experience.js';
import {pageTerms} from './terms-pages.js';

export const stages = [
  { id:'start', name:'起手', en:'LAY THE GROUND', line:'先有一张舒服的屏幕。', intro:'从安全区到卡片和列表，搭出一只手也用得顺的 APP 骨架。', scene:'做一个周末出行 APP，先把首页搭起来。', tone:'sage' },
  { id:'guide', name:'引路', en:'SHOW THE WAY', line:'让人知道自己在哪，能去哪。', intro:'分清底部导航、页内标签和返回；让每一次切换都有来路。', scene:'从首页找到收藏，再打开一家店的详情。', tone:'blue' },
  { id:'dialogue', name:'对话', en:'LET THEM SPEAK', line:'每一次触摸，都有自己的说法。', intro:'按钮、输入、选择、上传与手势，把用户的想法接稳。', scene:'选好时间、人数和照片，提交一次预约。', tone:'clay' },
  { id:'respond', name:'回应', en:'ANSWER EVERY ACTION', line:'点下去之后，别让人猜。', intro:'弹层、提示、加载和异常状态，交代动作的结果与下一步。', scene:'预约提交中、提交成功，或者没网了，分别怎么回应？', tone:'gold' },
  { id:'present', name:'呈现', en:'MAKE IT READABLE', line:'把内容，放进生活的场景里。', intro:'信息流、图文、数据和交易，不再是一屏挤满的后台表格。', scene:'让用户逛内容、看图片、挑商品，并看懂订单。', tone:'sage' },
  { id:'arrive', name:'抵达', en:'FROM SCREEN TO APP', line:'把组件，连成页面与真实任务。', intro:'从首页、登录、订单到完整流程，再补齐系统能力、AI 和无障碍。', scene:'串起发现、搜索、收藏或购物等任务，再考虑权限、网络与设备边界。', tone:'blue' }
];
const apple='https://developer.apple.com/design/human-interface-guidelines/';
const android='https://developer.android.com/develop/ui/compose/components';
const config=[
  ['layout','屏幕与布局','Layout','start','交互模式','安全区和系统栏会随设备、窗口与系统变化；不要照着一张截图写死上下间距。','layout'],
  ['cards','卡片','Cards','start','组件','两端都可使用卡片；圆角、层次、按下态跟随产品设计系统，不靠悬停反馈。','cards'],
  ['lists','列表与分组','Lists','start','组件','iOS 常见分组列表；Android 常见 Material 列表。整行触摸区域与辅助操作应分清。','lists-and-tables'],
  ['navigation','导航与返回','Navigation','guide','交互模式','iOS 的 Tab Bar 与 Android 的 Navigation Bar 都可承载主入口；Android 还有系统返回，需要保持返回栈一致。','tab-bars'],
  ['tabs','标签与切换','Tabs','guide','组件','分段控制与标签页要按语义选择；样式可随平台变化，不能只靠外形判断它们是否相同。','segmented-controls'],
  ['menus','菜单','Menus','guide','组件','手机依赖轻点或长按打开菜单，不能依赖鼠标右键或悬停；操作表与底部内容面板需分清。','menus'],
  ['steps','引导与步骤','Onboarding','guide','交互模式','引导不是强制轮播广告。应允许跳过非必要介绍，并保留已完成步骤的数据。','onboarding'],
  ['accordion','展开与收起','Disclosure','guide','组件','在两端都要让整行可点、展开状态可读；不要把手机详情页硬塞成深层文件树。','disclosure-controls'],
  ['buttons','按钮与操作','Buttons','dialogue','组件','iOS 与 Android 的按钮外观各有惯例；示例展示结构和反馈，生产实现应使用目标平台的组件与触摸尺寸。','buttons'],
  ['inputs','输入与编辑','Inputs','dialogue','组件','数字、电话、邮箱等输入要配置合适的键盘；网页演示无法替代两端的真实输入法测试。','text-fields'],
  ['selection','选择与开关','Selection','dialogue','组件','iOS 常使用 Picker、Switch；Android 常使用单选、复选与 Switch。选择值与立即执行动作不是一回事。','pickers'],
  ['sliders','滑块与数值','Sliders','dialogue','组件','滑块适合近似调节。需要精确值时补充数字输入或步进按钮，不能只让用户靠手指猜。','sliders'],
  ['datetime','日期与时间','Date & Time','dialogue','组件','系统日期选择器随平台与系统版本而变化；请描述选择语义、范围和时区，不要求两端像素相同。','date-pickers'],
  ['media','照片与上传','Media Input','dialogue','系统能力','优先评估系统照片选择器；相机、照片权限及取消路径需分别处理，教学模拟不会访问设备媒体。','photo-pickers'],
  ['gestures','触摸与手势','Gestures','dialogue','交互模式','iOS 边缘返回与 Android 系统返回有平台差异；隐藏手势要配可见替代入口。','gestures'],
  ['overlays','弹层与面板','Overlays','respond','组件','iOS Sheet 与 Android Bottom Sheet 并非所有行为都一一对应；动作选择、临时表单与警告确认要分别描述。','sheets'],
  ['feedback','提示与反馈','Feedback','respond','组件','Snackbar 是 Material 常见反馈；iOS 可用适合当前任务的内联或临时反馈。不要自制成系统通知。','feedback'],
  ['loading','加载与进度','Loading','respond','组件','可预测进度与未知进度要区分；网页里的振动或系统级反馈不能靠动画证明实现。','progress-indicators'],
  ['states','空白与异常','States','respond','交互模式','空数据、搜索无结果、网络失败、权限拒绝的原因不同；需要给出各自可执行的下一步。','loading'],
  ['feeds','信息流与浏览','Feeds','present','交互模式','横向浏览、纵向滚动与加载更多应避免手势冲突；要为读屏和键盘提供可操作入口。','scroll-views'],
  ['data','数据与记录','Data','present','组件','手机优先列表、摘要和详情，只有真正需要横向对照的数据才使用表格。图表还要有文字结论。','charts'],
  ['commerce','购物与交易','Commerce','present','交互模式','交易 UI 演示不会产生订单或支付。真实支付、订阅及系统购买能力需要各自接入与验证。','in-app-purchase'],
  ['content','图片与内容','Content','present','组件','照片查看、视频与音频需要处理暂停、加载和失败；系统播放器的样式不保证跨平台一致。','images'],
  ['system','系统能力','System','arrive','系统能力','系统权限、分享、生物识别和通知由操作系统控制；演示中的系统界面是示意，不能代替原生集成。','privacy'],
  ['ai','AI 与对话','AI Interfaces','arrive','交互模式','AI 生成不是确定结果。等待、流式输出、停止、重试、失败与外部操作确认都需要独立处理。','generative-ai'],
  ['accessibility','无障碍','Accessibility','arrive','交互模式','iOS VoiceOver、Android TalkBack 需要分别实测；大字、焦点和状态播报不是加上几个标签就完成。','accessibility'],
  ['adaptation','设备与适配','Adaptation','arrive','交互模式','布局跟随可用窗口，而非只判断设备型号；刘海、系统栏、键盘、横屏及大字都可能改变可用空间。','layout']
];
config.splice(config.findIndex(c=>c[0]==='navigation')+1,0,['page-navigation','页面跳转与历史','Page Navigation','guide','交互模式','Push、模态呈现、Replace 与 Reset 改变历史的方式不同；两端按各自系统返回和生命周期实现。','navigation-and-search']);
config.splice(config.findIndex(c=>c[0]==='system'),0,['page-patterns','常见页面范式','Page Patterns','arrive','页面范式','完整页面由多个组件组成。示例使用本地数据；是否需要交易、登录或消息取决于产品任务。','patterns']);
const verifiedApple={navigation:'tab-bars',overlays:'sheets'};
const verifiedAndroid={navigation:android+'/navigation-bar',overlays:android+'/bottom-sheets',system:'https://developer.android.com/guide/topics/permissions/overview',accessibility:'https://developer.android.com/guide/topics/ui/accessibility'};
export const categories=config.map(([id,name,en,stage,kind,note])=>({id,name,en,stage,kind,note,sources:[{label:'Apple HIG',url:apple+(verifiedApple[id]||'')},{label:'Android 官方参考',url:verifiedAndroid[id]||android}]}));
const groups={...foundation,...interaction,...experience};
const baseTerms=categories.flatMap(c=>(groups[c.id]||'').trim().split('\n').filter(Boolean).map(line=>{
  const [id,name,en,aliases,use,spec,mistake,demo]=line.split('|').map(x=>x.trim());
  if(!demo) throw new Error('Invalid term: '+id);
  return {id,name,en,aliases:aliases.split(' / '),use,spec,mistake,demo,category:c.id,stage:c.stage,kind:c.kind,platforms:['ios','android'],platformNote:c.note};
}));
const upgradedIds=new Set(pageTerms.map(t=>t.id));
export const terms=[...baseTerms.filter(t=>!upgradedIds.has(t.id)),...pageTerms].map(t=>{
  const base=t.aliases.filter(a=>!(misleadingAliases[t.id]||[]).includes(a));
  const seen=new Set(base.map(a=>a.toLowerCase()));
  const extras=[...(commonAliasAdditions[t.id]||[]),...(englishAliasExtras[t.id]?[englishAliasExtras[t.id]]:[])].filter(a=>{const key=a.toLowerCase();if(seen.has(key))return false;seen.add(key);return true});
  return {...t,aliases:[...base,...extras],optionalEnglishAlias:extras[0],optionalEnglishAliases:extras,workTermIds:termWorkTerms[t.id]||[]};
});
export const getTerm=id=>terms.find(t=>t.id===id);
export const getCategory=id=>categories.find(c=>c.id===id);
export const getStage=id=>stages.find(s=>s.id===id);
const englishBrief={
'page-patterns':'Build a coherent consumer app screen with an appropriate header, content hierarchy, state feedback and task actions. Distinguish whole-page patterns from individual controls. Keep the local demo flow coherent across forward, back and cancel actions; do not conflate order review, payment initiation and final payment outcome.',
'page-navigation':'Make the navigation history visible in the example. Distinguish pushing and popping a page, presenting and dismissing a temporary task, replacing the current entry, and resetting the navigation stack. Preserve the appropriate source-page state.',
layout:'Create a mobile layout with clear content hierarchy, safe-area handling and scrollable content that is not hidden by fixed actions.',
cards:'Group one subject into a card with readable title, supporting text and relevant media. Preserve the visual and interaction variant named above. Separate internal actions from whole-card navigation.',
lists:'Use touch-friendly rows with clear primary and secondary content. Preserve the grouping and row actions indicated by the component name. Returning from details should restore list context.',
navigation:'Provide clear current location, destinations and a coherent back stack. Keep navigation separate from task actions. Preserve the selected destination and relevant browsing context.',
tabs:'Show a clear selected option and update the matching content or value. Match the named tab or segmented-control variant. Keep long tab rows horizontally scrollable rather than shrinking touch targets.',
menus:'Open the relevant actions on tap or long press, with a visible alternative to hidden gestures. Dismiss on cancellation and describe whether an item selects a value or executes an action.',
steps:'Show the current page or step clearly. Permit skipping nonessential onboarding. Preserve entered data when moving back and validate before proceeding when appropriate.',
accordion:'Provide an explicit expansion control, expose expanded state and show related content in place. Large content should have a dedicated detail view.',
buttons:'Implement the named button variant with a clear action label and pressed feedback. Handle disabled, selected and pending states where relevant, and prevent repeated submission.',
inputs:'Use a persistent label, appropriate keyboard and readable helper text. Preserve input on failure. Implement the named input variant with paste, clear, validation or visibility controls as relevant.',
selection:'Represent the selected value clearly. Distinguish single choice, multiple choice and immediate boolean settings. State whether changes apply immediately or only after confirmation.',
sliders:'Expose the current numerical value and respect bounds. Use one thumb for one value, ordered thumbs for a range, discrete stops for stepped values, or increment/decrement buttons for exact quantities.',
datetime:'Make the chosen date, time, duration or interval unambiguous. Respect allowed ranges and disabled options. Specify the time zone when relevant, and distinguish duration from clock time.',
media:'Provide selection, preview, confirmation and cancellation. Model pending, success and failure states where relevant. Use clearly labelled sample media; native picker, camera and microphone integration is a separate task.',
gestures:'Implement the named touch interaction with meaningful feedback, cancellation thresholds and visible alternative controls. Avoid conflicting with operating-system navigation gestures.',
overlays:'Open the named overlay variant in the current task context. Provide explicit confirmation and cancellation. Trap focus only for modal content, restore it on dismissal and distinguish action lists from content sheets.',
feedback:'Explain the result near the relevant action. Use a suitable duration and placement. Important decisions must remain visible. If an undo action is offered, it must actually restore the previous state.',
loading:'Distinguish unknown-duration activity from measured progress. Provide meaningful waiting, completion and failure states, retaining previously loaded content. Simulated progress must be labelled as simulated.',
states:'Clearly distinguish empty data, zero matching results, failed requests, offline content, missing permission and unavailable content. Explain the cause and provide a relevant next step.',
feeds:'Keep the browsing order and scroll context clear. Support the named vertical, horizontal or paged pattern with accessible controls. Include loading, retry and end-of-content states.',
data:'Make values, labels, units and time ranges readable on a small screen. Provide a text summary for charts. Use horizontal comparison only when the comparison genuinely requires it.',
commerce:'Use local sample products, prices and stock. Keep selection, quantity, totals, confirmation and payment outcome distinct. Do not create real orders or initiate payment.',
content:'Present readable content and explicit media controls. Keep viewing context on return. Preserve user input on failure and provide alternatives to gesture-only controls.',
system:'Provide a clearly labelled simulation of the system-capability flow. Include cancellation, refusal, failure and recovery. Explain that actual platform APIs and real-device verification are still required.',
ai:'Use local sample conversation data. Distinguish waiting, streaming, completion, stopping and retry. Preserve input and require explicit confirmation before any external action.',
accessibility:'Provide accessible names, roles, states and logical focus order. Support readable text scaling, sufficient touch targets and non-color state cues. Respect reduced-motion preferences.',
adaptation:'Adapt to the available window, safe areas, keyboard, long text and user font settings. Preserve the current task state when layout or theme changes.'
};
export function promptFor(t,platform='both',language='zh') {
  const target=platform==='ios'?'iOS':platform==='android'?'Android':'iOS 与 Android';
  if(language==='en') return `Build a mobile ${t.en} for ${platform==='both'?'iOS and Android':target}.\n${englishBrief[t.category]}\nInclude relevant default, pressed, selected, disabled, loading, error and empty states. Use platform-appropriate controls, accessible labels, sufficient touch targets and safe-area/keyboard handling. Reuse an existing design system when available. Explain platform differences and provide observable acceptance criteria. Use local demo data; do not imply that system permissions, payments or backend services are connected.`;
  return `请为 ${target} 的 C 端 APP 实现「${t.name}」（${t.en}）。\n使用场景：${t.use}\n结构与交互：${t.spec}\n注意区分：${t.mistake}\n请补齐与此场景有关的默认、按下、选中、禁用、加载和失败状态；处理安全区、键盘避让、触摸区域和无障碍名称。已有设计系统时沿用其规范。请说明两端差异，使用本地示例数据；系统权限、支付与后端能力需要另行接入，不要将界面演示当作真实连接。`;
}
