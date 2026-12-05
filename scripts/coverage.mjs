import { readFile,writeFile,mkdir } from 'node:fs/promises';
import {terms,categories} from '../src/data.js';
const original=JSON.parse(await readFile(new URL('../../docs/reference-audit.json',import.meta.url),'utf8'));
const normalize=s=>s.toLowerCase().replace(/[^a-z0-9\u4e00-\u9fff]/g,'');
const redirects={cd:'cards',ly:'layout',tabs:'tabs',step:'steps',mn:'menus',nv:'navigation',ac:'accordion',tr:'accordion',btn:'buttons',in:'inputs',sel:'selection',ck:'selection',sl:'sliders',dt:'datetime',sp:'inputs',up:'media',tg:'feedback',ov:'overlays',fb:'feedback',ld:'loading',em:'states',da:'data',ai:'ai',mb:'gestures',dk:'adaptation'};
const special={
 'ly-res':['responsive-window','窗口响应式替换桌面可调面板，不宣称等价。'],'ly-split':['list-detail','采用窄屏分步、宽屏并排的列表详情模式。'],'ly-splitr':['list-detail','不保留桌面分隔条操作；讲解手机与大屏的布局切换。'],'ly-rss':['navigation-drawer','侧栏宽度拖动退出手机基础范围，改讲抽屉导航。'],
 'tabs-closable':['tab-bar','不保留浏览器式可关闭文档页签；改讲 APP 主入口。'],'tabs-draggable':['scrollable-tabs','文档页签排序退出基础范围，改讲移动栏目切换。'],'tabs-folder':['pill-tabs','文件夹页签外观替换为手机内容标签。'],
 'mn-bar':['overflow-menu','桌面菜单栏改为触摸可达的更多操作。'],'mn-mega':['navigation-drawer','多列站点菜单改为 APP 次要导航。'],'mn-ctx':['context-menu','右键入口替换为长按与可见更多入口。'],
 'nv-bc':['back-stack','面包屑改为明确的页面层级与返回路径。'],'nv-page':['load-more','长列表以保留上下文的分批加载教学。'],
 'tr-view':['nested-category','深层树结构改讲逐级分类，不宣称控件等价。'],'tr-file':['nested-category','开发文件树不保留；改讲消费者分类浏览。'],'tr-grid':['nested-category','树形业务网格不保留；改讲逐级分类。'],
 'sp-rte':['rich-text-editor','替换为轻量手机编辑与紧凑工具栏。'],'sp-md':['article','Markdown 编辑不作为消费端基础重点，改讲内容阅读。'],'sp-code':['rich-text-editor','开发代码编辑器退出本版范围，替换为消费端创作输入。'],'sp-color':['color-picker','手机带名称色板选择。'],'sp-cur':['currency-input','手机金额输入与格式检查。'],
 'up-drop':['photo-picker','桌面文件拖放替换为系统选择流程示意。'],
 'da-grid':['key-value','业务单元格网格改为手机摘要与详情。'],'da-edit':['inline-edit','电子表格式编辑改为单项就地编辑。'],'da-tt':['nested-category','树形数据表改为层级分类。'],'da-kanban':['vertical-feed','后台任务看板退出基础范围，替换为消费内容浏览。'],'da-gantt':['calendar-agenda','项目甘特图退出基础范围，替换为个人日程。'],
 'ai-think':['typing-indicator','不展示或虚构模型内部思维；使用等待状态。'],'ai-ag':['tool-call-card','使用可理解的执行状态而非内部推理。'],'ai-term':['tool-call-card','开发终端退出消费端基础范围，改讲任务执行状态。'],'ai-diff':['unsaved-changes','开发代码差异退出范围，改讲编辑保存与离开边界。'],'ai-ft':['conversation-list','开发文件树替换为用户历史对话浏览。'],'ai-json':['key-value','原始 JSON 树替换为可读结果信息。'],'ai-log':['notification-card','开发日志退出范围，改为可读的站内通知。'],'ai-pal':['search-page','命令面板替换为手机可达的搜索入口。'],'ai-cmd':['overflow-menu','键盘命令交互替换为触摸操作。'],
 'mb-safe':['safe-area','补充系统栏与安全区教学。'],'mb-lg':['collapsing-header','补充移动大标题收起模式。'],
 'dk-3':['list-detail','三栏开发工作台替换为手机列表详情及大屏适配。'],'dk-act':['tab-bar','开发活动栏替换为 APP 主导航，不宣称等价。'],'dk-exp':['nested-category','资源浏览器替换为逐级分类。'],'dk-et':['scrollable-tabs','编辑器页签不保留，改讲手机内容栏目。'],'dk-ep':['rich-text-editor','开发编辑面板替换为消费端轻量创作。'],'dk-prop':['inset-group','桌面属性面板替换为手机分组设置。'],'dk-st':['banner','桌面状态栏替换为可理解的页内反馈。'],'dk-cb':['toolbar','桌面命令栏替换为触摸工具栏。'],'dk-dock':['responsive-window','停靠面板不保留，改讲可用窗口响应式。'],'dk-float':['modal-sheet','桌面浮动面板替换为临时手机面板。']
};
const migrations=original.observed_structure.terms.map(source=>{
 const exact=terms.find(t=>normalize(t.en)===normalize(source.en)||t.name===source.zh);
 const override=special[source.id];
 if(override)return {source_id:source.id,source_name:source.zh,strategy:'教学替换；非等价映射',target_term:override[0],reason:override[1]};
 if(exact)return {source_id:source.id,source_name:source.zh,strategy:'保留概念，重写手机场景与演示',target_term:exact.id};
 const category=redirects[source.id.split('-')[0]];
 if(!category)throw new Error('Unknown original category '+source.id);
 return {source_id:source.id,source_name:source.zh,strategy:'按 APP 任务重新编排，非逐项等价',target_category:category,reason:'原站的桌面外观或细分命名不强行逐一保留；在该类中讲解手机适用的结构、状态与交互。'};
});
for(const m of migrations){if(m.target_term&&!terms.some(t=>t.id===m.target_term))throw new Error('Invalid target '+m.target_term);if(m.target_category&&!categories.some(c=>c.id===m.target_category))throw new Error('Invalid category '+m.target_category)}
await mkdir(new URL('../docs',import.meta.url),{recursive:true});
await writeFile(new URL('../docs/content-coverage.json',import.meta.url),JSON.stringify({reviewed_on:'2026-12-06',note:'本文件记录教学编排去向，不是跨平台组件等价表。APP 词条与说明重新编写。',original_terms:migrations.length,app_terms:terms.length,app_categories:categories.length,migrations},null,2)+'\n');
console.log(`Coverage recorded: all ${migrations.length} reference entries reviewed; ${terms.length} APP terms in ${categories.length} categories.`);
