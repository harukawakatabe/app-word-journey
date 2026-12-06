import { esc, icon, art, btn, field } from './demo-utils.js';

// Local teaching state only. This module never opens device media or sends files.
const mediaCaption='本地教学模拟；不读取相册、相机、文件或麦克风，不上传或发送真实内容。';
const pictureKinds=['','blue','clay','','blue','clay'];
const photoName=i=>['山间风景','海边散步','周末市集','湖边树影','远山薄雾','城市小路'][i]||'示例照片';
const files=[{id:0,name:'出行清单.pdf',size:'120 KB',type:'PDF 文档'},{id:1,name:'预约说明.txt',size:'2 KB',type:'文本文件'}];
const styles=`<style>
.media-actions{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin-top:12px}.media-actions .btn{flex:1}.media-title{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:12px}.media-title h3{margin:0;font-size:17px}.media-status{font-size:12px;line-height:1.7;color:var(--muted);margin:10px 0}.media-photo-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}.media-photo{position:relative;padding:3px;border:1px solid var(--line);border-radius:10px;background:var(--surface);min-width:0}.media-photo .art{height:76px}.media-photo.chosen{outline:2px solid var(--accent);outline-offset:-2px}.media-photo .badge{position:absolute;right:7px;top:7px}.media-photo small{display:block;font-size:10px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:4px 0}.media-summary-photo{width:100%;max-width:240px;margin:auto}.media-summary-photo .art{height:145px}.media-camera{height:230px;position:relative;overflow:hidden;border-radius:14px;background:#25344f;display:grid;place-items:center}.media-camera>.art{position:absolute;inset:0;height:100%;opacity:.8}.media-camera .media-camera-frame{position:relative;z-index:1;border:2px solid #fff9;width:75%;height:72%;border-radius:8px}.media-camera .media-camera-label{position:absolute;top:12px;color:white;font-size:11px;background:#22334d99;padding:3px 8px;border-radius:8px}.media-files{display:flex;flex-direction:column;gap:8px}.media-file{display:flex;align-items:center;gap:10px;text-align:left;width:100%;padding:12px;border:1px solid var(--line);border-radius:10px;background:var(--surface)}.media-file.chosen{border:2px solid var(--accent);padding:11px}.media-file strong{font-size:12px;display:block}.media-file small{display:block;font-size:10px;color:var(--muted)}.media-file .media-file-copy{flex:1;min-width:0}.media-file-icon{width:30px;height:36px;border:1px solid var(--line);border-radius:5px;display:grid;place-items:center;font-size:9px;color:var(--accent)}.media-crop-window{position:relative;overflow:hidden;max-width:100%;border:2px solid white;border-radius:12px;background:var(--soft);margin:15px auto;box-shadow:0 0 0 1px var(--line);touch-action:none;cursor:grab}.media-crop-window:after{content:'';position:absolute;inset:0;pointer-events:none;background:linear-gradient(90deg,transparent 33%,#fff8 33%,#fff8 33.5%,transparent 33.5%,transparent 66%,#fff8 66%,#fff8 66.5%,transparent 66.5%),linear-gradient(transparent 33%,#fff8 33%,#fff8 33.5%,transparent 33.5%,transparent 66%,#fff8 66%,#fff8 66.5%,transparent 66.5%)}.media-crop-image{position:absolute;inset:-35%;width:170%;height:170%;will-change:transform}.media-crop-image .art{height:100%;border-radius:0}.media-crop-result{margin:12px auto;overflow:hidden;border-radius:12px;border:1px solid var(--line);position:relative;max-width:100%}.media-record-visual{height:100px;display:flex;align-items:center;justify-content:center;gap:5px;background:var(--soft);border-radius:14px}.media-record-visual i{display:block;width:5px;height:20px;background:var(--accent);border-radius:4px}.media-record-visual i:nth-child(2n){height:40px}.media-record-visual i:nth-child(3n){height:65px}.media-hold{width:100%;min-height:48px;touch-action:none;user-select:none;-webkit-user-select:none}.media-hold[aria-pressed=true]{background:var(--danger)}.media-record-state{font-size:13px;font-weight:600;text-align:center;margin:15px 0}.media-record-log{margin-top:15px;border-top:1px solid var(--line);padding-top:10px}.media-upload-row{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:10px}.media-upload-row .media-upload-meta{font-size:11px;display:flex;justify-content:space-between;gap:8px}.media-upload-row .media-actions{margin-top:6px}.media-upload-row .btn{font-size:10px;padding:5px 8px;min-height:28px}.media-full{position:absolute;inset:0;background:#1f2c43;color:#fff;display:flex;flex-direction:column;z-index:7;min-height:0;padding:10px}.media-full .btn{color:#fff;background:#ffffff1a}.media-full .btn.secondary{color:#fff;background:#ffffff25}.media-full .small,.media-full .hint{color:#c1cee7}.media-full .media-view-top{display:flex;justify-content:space-between;align-items:center;gap:8px;flex:none}.media-gallery-image{flex:1;min-height:160px;height:auto;margin:12px 0;background:#172338;border-radius:10px}.media-gallery-image>div{width:100%;height:100%;display:flex;align-items:center;justify-content:center;transform-origin:center}.media-gallery-image .art{width:100%;height:100%;min-height:160px;border-radius:0}.media-view-controls{display:flex;justify-content:center;gap:7px;flex-wrap:wrap;flex:none}.media-view-controls .btn{min-height:34px;font-size:12px}.demo-root:has(.media-full)>.top,.demo-root:has(.media-full)>.caption{display:none}.demo-root:has(.media-full)>.screen{padding:0;overflow:hidden}.media-playback-top{height:180px;position:relative;background:#25344f;overflow:hidden;border-radius:14px;display:grid;place-items:center}.media-playback-top .art{position:absolute;inset:0;height:100%;opacity:.7}.media-playback-top .btn{position:relative;z-index:1}.media-player-line{display:flex;justify-content:space-between;gap:8px;font-size:11px;color:var(--muted);margin:7px 0}.media-audio-box{padding:18px;background:var(--surface);border:1px solid var(--line);border-radius:14px;display:flex;gap:12px;align-items:center}.media-audio-box>div{flex:1}.media-audio-box strong{font-size:14px}.media-audio-box p{margin:3px 0}.media-result-text{word-break:break-word}.media-description{font-size:11px;color:var(--muted);line-height:1.7}
</style>`;
const output=(html,caption=mediaCaption)=>({html:styles+html,caption});
const notice=text=>`<p class="notice media-result-text">${esc(text)}</p>`;
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
const selectedPhotos=s=>s.mediaDraftPhotos??s.mediaCommittedPhotos??[];
const renderPhotoGrid=(indices,selected=[],selectable=true)=>`<div class="media-photo-grid">${indices.map(i=>`<button type="button" class="media-photo ${selected.includes(i)?'chosen':''}" data-act="${selectable?'media-photo-toggle':'media-view-open'}" data-index="${i}" aria-label="${selectable?'选择':'查看'}${photoName(i)}" ${selectable?`aria-pressed="${selected.includes(i)}"`:''}>${art(pictureKinds[i])}${selected.includes(i)?`<span class="badge">${selected.indexOf(i)+1}</span>`:''}<small>${photoName(i)}</small></button>`).join('')}</div>`;
function photoPicker(s){
  const stage=s.mediaPhotoStage||'editing';
  if(stage==='editing')return output(`<div class="media-title"><h3>选择照片</h3><span class="small">示例图库</span></div>${renderPhotoGrid([0,1,2,3,4,5],selectedPhotos(s))}<p class="media-status">已选 ${selectedPhotos(s).length} 张；确认后才加入当前记录。</p><div class="media-actions">${btn('取消','media-photo-cancel','secondary')}${btn('确认选择','media-photo-confirm','',selectedPhotos(s).length?'':'disabled')}</div>`);
  const committed=s.mediaCommittedPhotos||[];
  return output(`<h3 style="font-size:17px">${stage==='confirmed'?'照片已加入记录':'已取消本次选择'}</h3>${committed.length?renderPhotoGrid(committed,[],false):'<div class="box"><p class="hint">当前记录还没有照片。</p></div>'}<p class="media-status">${committed.length?`保留 ${committed.length} 张已确认的示例照片。`:'未确认的选择没有保存。'}</p>${btn('重新选择照片','media-photo-open','full')}${viewer(s)}`);
}
function camera(s){
  const stage=s.mediaCameraStage||'viewfinder';
  if(stage==='used'||stage==='canceled')return output(`<h3 style="font-size:17px">${stage==='used'?'示例照片已使用':'拍摄已取消'}</h3>${s.mediaCameraCommitted?`<div class="media-summary-photo">${art('blue')}</div><p class="media-status">记录中保留已确认的示例照片。</p>`:'<p class="media-status">当前记录没有新照片。</p>'}${btn('重新打开相机示意','media-camera-open','full')}`);
  return output(`<div class="media-title"><h3>${stage==='captured'?'检查这张照片':'相机取景示意'}</h3><span class="tag">本地模拟</span></div><div class="media-camera">${art('blue')}<div class="media-camera-frame"></div><span class="media-camera-label">${stage==='captured'?'示例定格画面':'不会启动真实相机'}</span></div><div class="media-actions">${btn('取消','media-camera-cancel','secondary')}${stage==='captured'?btn('重拍','media-camera-retake','secondary')+btn('使用照片','media-camera-use'):btn('模拟拍摄','media-camera-capture')}</div>`);
}
function scanner(s){
  const stage=s.mediaScanStage||'scanning';
  if(stage==='manual')return output(`<h3 style="font-size:17px">手动输入</h3>${field('地点编号或示例链接','mediaManualCode',s.mediaManualCode||'','text','placeholder="例如 WEEKEND-001"')}<div class="media-actions">${btn('返回扫码','media-scan-open','secondary')}${btn('确认输入','media-scan-confirm')}</div><p class="media-description">输入内容仅保留在此示例，不打开外部链接。</p>`);
  if(stage==='success'||stage==='used')return output(`<h3 style="font-size:17px">${stage==='used'?'已使用示例结果':'识别成功（模拟）'}</h3>${notice(s.mediaScanCode||'WEEKEND-001')}<p class="media-status">结果尚未执行外部跳转，先让用户确认。</p><div class="media-actions">${btn('重新扫描','media-scan-open','secondary')}${btn('取消','media-scan-cancel','secondary')}${stage==='success'?btn('使用结果','media-scan-use'):''}</div>`);
  if(stage==='error')return output(`<h3 style="font-size:17px">暂未识别到二维码</h3><p class="media-status">可以重试，或手动输入编号继续。</p><div class="media-actions">${btn('重新扫描','media-scan-open','secondary')}${btn('手动输入','media-scan-manual')}</div>${btn('取消','media-scan-cancel','text full')}`);
  if(stage==='canceled')return output(`<h3 style="font-size:17px">已取消扫码</h3><p class="media-status">没有打开链接或提交信息。</p>${btn('重新打开扫码示意','media-scan-open','full')}`);
  return output(`<div class="media-title"><h3>扫一扫</h3><span class="tag">本地模拟</span></div><div class="media-camera">${art('blue')}<div class="media-camera-frame" style="width:140px;height:140px"></div><span class="media-camera-label">二维码取景框</span></div><div class="media-actions">${btn('模拟识别成功','media-scan-success')}${btn('模拟识别失败','media-scan-fail','secondary')}</div><div class="media-actions">${btn('手动输入','media-scan-manual','text')}${btn('取消','media-scan-cancel','text')}</div>`);
}
function filePicker(s){
  const stage=s.mediaFileStage||'editing';
  if(stage!=='editing')return output(`<h3 style="font-size:17px">${stage==='confirmed'?'附件已选择':'文件选择已取消'}</h3>${s.mediaCommittedFile!=null?notice(`${files[s.mediaCommittedFile].name} · ${files[s.mediaCommittedFile].size}`):'<p class="media-status">当前没有已确认附件。</p>'}${btn('重新选择附件','media-file-open','full')}`);
  return output(`<h3 style="font-size:17px">选择文件</h3><div class="media-files">${files.map(f=>`<button type="button" class="media-file ${s.mediaDraftFile===f.id?'chosen':''}" data-act="media-file-select" data-index="${f.id}" aria-pressed="${s.mediaDraftFile===f.id}"><span class="media-file-icon">${f.name.endsWith('.pdf')?'PDF':'TXT'}</span><span class="media-file-copy"><strong>${f.name}</strong><small>${f.type} · ${f.size}</small></span><span>${s.mediaDraftFile===f.id?'✓':'○'}</span></button>`).join('')}</div><div class="media-actions">${btn('取消','media-file-cancel','secondary')}${btn('确认附件','media-file-confirm','',s.mediaDraftFile!=null?'':'disabled')}</div><p class="media-description">示例文件列表，不读取本机文件。</p>`);
}
const cropSize=ratio=>ratio==='4:3'?{width:200,height:150}:ratio==='3:4'?{width:150,height:200}:{width:180,height:180};
const cropImage=(x=0,y=0)=>`<div class="media-crop-image" style="transform:translate(${x}px,${y}px)">${art('blue')}</div>`;
function crop(s){
  const stage=s.mediaCropStage||'editing';
  const committed=s.mediaCropCommitted;
  if(stage!=='editing'){
    const value=committed||{x:0,y:0,ratio:'1:1'};const size=cropSize(value.ratio);
    return output(`<h3 style="font-size:17px">${stage==='confirmed'?'已确认裁剪预览':'已取消本次裁剪'}</h3><div class="media-crop-result" style="width:${size.width}px;height:${size.height}px">${cropImage(value.x,value.y)}</div><p class="media-status">${committed?'保留上一次确认的裁剪结果。':'原图未修改，未保存本次调整。'}</p>${btn('重新调整裁剪','media-crop-open','full')}`);
  }
  const ratio=s.mediaCropRatio||'1:1';const size=cropSize(ratio);
  return output(`<div class="media-title"><h3>调整裁剪范围</h3><span class="small">原图暂不修改</span></div><div class="inline">${['1:1','4:3','3:4'].map(r=>`<button type="button" class="btn ${ratio===r?'':'secondary'}" data-act="media-crop-ratio" data-value="${r}" aria-pressed="${ratio===r}">${r}</button>`).join('')}</div><div class="media-crop-window" data-media-crop tabindex="0" aria-label="拖动图片调整裁剪范围，也可使用下方方向按钮" style="width:${size.width}px;height:${size.height}px">${cropImage(s.mediaCropX,s.mediaCropY)}</div><div class="inline" style="justify-content:center">${[['左移',-10,0],['右移',10,0],['上移',0,-10],['下移',0,10]].map(([label,x,y])=>btn(label,'media-crop-move','secondary',`data-dx="${x}" data-dy="${y}"`)).join('')}</div><div class="media-actions">${btn('取消','media-crop-cancel','secondary')}${btn('重置','media-crop-reset','secondary')}${btn('确认裁剪','media-crop-confirm')}</div>`,'本地裁剪预览模拟；支持比例与拖动，不生成或上传真实图片。');
}
function viewer(s,zoomOnly=false){
  if(!s.open)return '';
  const indices=s.mediaViewerIndices?.length?s.mediaViewerIndices:[0,1,2,3,4,5];const index=indices.includes(s.mediaPhotoIndex)?s.mediaPhotoIndex:indices[0];const zoom=Number(s.zoom)||1;
  return `<section class="media-full" role="dialog" aria-modal="true" aria-label="全屏图片查看" tabindex="-1"><div class="media-view-top">${btn('关闭','media-view-close','text')}<span class="small">${zoomOnly?'缩放查看':`${indices.indexOf(index)+1} / ${indices.length}`} · ${photoName(index)}</span></div><div class="zoom-box media-gallery-image" data-gesture="zoom" tabindex="0" aria-label="可缩放平移的示例图片"><div style="transform:translate(${zoom>1?s.panX||0:0}px,${zoom>1?s.panY||0:0}px) scale(${zoom})">${art(pictureKinds[index])}</div></div><div class="media-view-controls">${zoomOnly?'':btn('上一张','media-view-previous','secondary')}${btn('−','media-view-zoom-out','secondary',`aria-label="缩小图片" ${zoom<=1?'disabled':''}`)}<span class="small" style="align-self:center">${Math.round(zoom*100)}%</span>${btn('＋','media-view-zoom-in','secondary',`aria-label="放大图片" ${zoom>=3?'disabled':''}`)}${zoomOnly?'':btn('下一张','media-view-next','secondary')}</div><div class="media-view-controls" style="margin-top:8px">${btn('重置缩放','media-view-reset','text')}</div><p class="small" style="text-align:center;margin:8px 0 0">示例图片 · 双击或双指缩放，也可用按钮</p></section>`;
}
function gallery(s,type){return output(`<h3 style="font-size:17px">${type==='lightbox'?'点图片，进入全屏查看':'旅途照片'}</h3>${renderPhotoGrid([0,1,2,3,4,5],[],false)}<p class="media-status">点缩略图查看完整图；关闭后回到当前网格。</p>${viewer(s)}`,'示例图片由 CSS 绘制；全屏指手机示意区域，不会覆盖学习网站。');}
function zoomDemo(s){
  if(s.open)return output(viewer(s,true),'本地示例图片；关闭回到原来的图片入口。');
  const zoom=Number(s.zoom)||1;
  return output(`<h3 style="font-size:17px">放大查看照片</h3><p class="media-status">点图片进入全屏，再用双指、双击或按钮缩放；放大后可以拖动平移。</p><button type="button" class="zoom-box" data-act="media-view-open" data-index="1" aria-label="打开海边散步全屏图片" style="display:block;width:100%;padding:0;border:0"><div style="height:100%;transform:scale(${zoom})">${art('blue')}</div></button><div class="inline" style="justify-content:center;margin-top:10px"><button type="button" class="btn secondary" data-set="zoom:${Math.max(1,zoom-.5)}" aria-label="缩小预览">−</button><button type="button" class="btn secondary" data-set="zoom:${Math.min(3,zoom+.5)}" aria-label="放大预览">＋</button><button type="button" class="btn text" data-set="zoom:1">重置</button></div><p class="hint">预览 ${Math.round(zoom*100)}% · 点图片打开完整查看器，关闭后回到这里。</p>`,'图片由 CSS 绘制，所有查看操作均在本地示例中完成。');
}
const initialUploads=()=>[{id:'landscape',name:'山间风景.jpg',status:'waiting',progress:0},{id:'group',name:'周末合影.jpg',status:'waiting',progress:0}];
function upload(s){
  const queue=s.mediaUploads??initialUploads();const names={waiting:'等待上传',uploading:'上传中',success:'上传成功',failed:'上传失败',canceled:'已取消'};
  const success=queue.filter(x=>x.status==='success').length;const failed=queue.filter(x=>x.status==='failed').length;
  return output(`<div class="media-title"><h3>图片上传队列</h3><span class="small">${queue.length} 张</span></div><div class="stack">${queue.map(item=>`<div class="media-upload-row" data-media-upload="${item.id}"><div class="media-upload-meta"><strong>${esc(item.name)}</strong><span>${names[item.status]}${item.status==='uploading'?' '+item.progress+'%':''}</span></div><div class="progress"><span style="width:${item.progress}%"></span></div><div class="media-actions">${item.status==='uploading'?btn('模拟此张失败','media-upload-fail','text',`data-id="${item.id}"`):''}${['failed','canceled'].includes(item.status)?btn('重试此张','media-upload-retry','secondary',`data-id="${item.id}"`):''}${btn('移除','media-upload-remove','text',`data-id="${item.id}" aria-label="移除${esc(item.name)}"`)}</div></div>`).join('')||'<p class="hint">没有待上传图片。</p>'}</div><p class="media-status">${queue.length&&success===queue.length?'全部示例图片上传成功。':`成功 ${success} 张，失败 ${failed} 张；每张单独记录结果。`}</p><div class="media-actions">${btn(s.mediaUploadRunning?'队列处理中…':'开始上传','media-upload-start','',s.mediaUploadRunning||!queue.some(x=>x.status==='waiting')?'disabled':'')}${btn('重置示例队列','media-upload-reset','secondary')}</div>`,'逐张模拟上传与重试；进度来自本地计时，不发送图片。');
}
const secondsText=ms=>(Math.max(0,Number(ms)||0)/1000).toFixed(1)+' 秒';
function recording(s){
  const stage=s.mediaRecordStage||'idle';
  const recording=stage==='recording';const preview=stage==='playing';const ready=['recorded','playing','paused'].includes(stage);
  return output(`<div class="media-title"><h3>语音消息</h3><span class="tag">录音流程示意</span></div><div class="media-record-visual" aria-hidden="true">${Array.from({length:13},()=>'<i></i>').join('')}</div><p class="media-record-state" data-media-record-state>${recording?'录制中':preview?'试听状态模拟':stage==='paused'?'试听已暂停':ready?'录制结束，先试听再发送':stage==='sent'?'示例语音已加入本地会话':'准备好再开始'}</p><p class="media-status" style="text-align:center" data-media-record-time>${recording?secondsText(s.mediaRecordElapsed):ready?secondsText(s.mediaRecordedMs):'尚未开始录制'}</p>${recording?'':`<button type="button" class="btn media-hold" data-media-record-hold aria-pressed="false">按住模拟录音 · 上滑取消</button>`}<div class="media-actions">${btn(recording?'结束录制':'点击开始录制',recording?'media-record-stop':'media-record-start','secondary')}${recording||ready?btn('取消本段','media-record-cancel','text'):''}</div>${ready?`<div class="media-actions">${btn(preview?'暂停试听':'试听模拟',preview?'media-record-pause':'media-record-preview','secondary')}${btn('发送到本地示例','media-record-send','',preview?'disabled':'')}</div><div class="progress"><span data-media-record-progress style="width:${s.mediaPreviewProgress||0}%"></span></div><p class="media-description">试听只演示播放状态与进度，不播放真实音频。</p>`:''}${s.mediaSentRecordings?.length?`<div class="media-record-log"><span class="small">本地会话</span>${s.mediaSentRecordings.map(ms=>`<p class="notice">✓ 示例语音 · ${secondsText(ms)}</p>`).join('')}</div>`:''}`,'计时与试听状态均为本地模拟；不访问麦克风、不产生音频、不向联系人发送。');
}
const clock=value=>`${Math.floor(Math.max(0,value)/60)}:${String(Math.floor(Math.max(0,value)%60)).padStart(2,'0')}`;
function playback(s,type){
  const position=clamp(Number(s.mediaPlaybackPosition)||0,0,180);const playing=!!s.mediaPlaybackPlaying;
  return output(`${type==='video'?`<div class="media-playback-top">${art('blue')}${btn(icon(playing?'pause':'play'),'media-playback-toggle','icon',`aria-label="${playing?'暂停':'播放'}视频示意"`)}</div>`:`<div class="media-audio-box"><div><strong>周末白噪音</strong><p class="small">山野与风 · 音频示意</p></div>${btn(icon(playing?'pause':'play'),'media-playback-toggle','icon',`aria-label="${playing?'暂停':'播放'}音频示意"`)}</div>`}<div class="media-player-line"><span data-media-play-time>${clock(position)}</span><span>3:00</span></div><label class="field">播放进度<input type="range" min="0" max="180" step="1" data-bind="mediaPlaybackPosition" data-live aria-label="播放进度" value="${position}"></label><p class="media-status">${position===180?'模拟播放已结束':playing?'模拟播放中':'已暂停'}</p><div class="media-actions">${btn(playing?'暂停':'播放','media-playback-toggle')}${btn('回到开头','media-playback-reset','secondary')}</div>`,'播放器控件与进度为本地计时模拟；没有加载真实音视频流。');
}

export function installMediaRefinements(views){
  views['photo-picker']=photoPicker;views.camera=camera;views.scanner=scanner;views['file-picker']=filePicker;views.crop=crop;views.upload=upload;views.recording=recording;
  views.gallery=s=>gallery(s,'gallery');views.lightbox=s=>gallery(s,'lightbox');views.zoom=zoomDemo;
  views.video=s=>playback(s,'video');views.audio=s=>playback(s,'audio');
}

function render(host){host.render();return true;}
function closeViewer(host){
  host.state.open=false;host.state.zoom=1;host.state.panX=0;host.state.panY=0;host.nextScrollTop=host.mediaReturnScroll||0;host.render();
  const screen=host.shadowRoot?.querySelector('.screen');if(screen)screen.scrollTop=host.mediaReturnScroll||0;
  host.shadowRoot?.querySelector(`[data-act="media-view-open"][data-index="${host.mediaReturnIndex??host.state.mediaPhotoIndex??0}"]`)?.focus({preventScroll:true});
  return true;
}
function openViewer(host,index){
  host.mediaReturnScroll=host.shadowRoot?.querySelector('.screen')?.scrollTop||0;
  const type=host.getAttribute?.('type')||host.type;
  host.mediaReturnIndex=index;
  const indices=type==='zoom'?[1]:type==='photo-picker'&&host.state.mediaCommittedPhotos?.length?[...host.state.mediaCommittedPhotos]:[0,1,2,3,4,5];
  Object.assign(host.state,{open:true,mediaPhotoIndex:indices.includes(index)?index:indices[0],mediaViewerIndices:indices,zoom:1,panX:0,panY:0});host.nextScrollTop=0;host.render();
  host.shadowRoot?.querySelector('.media-full')?.focus({preventScroll:true});return true;
}
function cropDraftFromCommitted(s){const c=s.mediaCropCommitted||{x:0,y:0,ratio:'1:1'};Object.assign(s,{mediaCropX:c.x,mediaCropY:c.y,mediaCropRatio:c.ratio});}
function startRecord(host,held=false){
  const s=host.state;const token=(s.mediaRecordToken||0)+1;
  Object.assign(s,{mediaRecordStage:'recording',mediaRecordToken:token,mediaRecordStarted:Date.now(),mediaRecordElapsed:0,mediaPreviewProgress:0});
  if(!held)host.render();
  const tick=()=>{if(s.mediaRecordToken!==token||s.mediaRecordStage!=='recording')return;s.mediaRecordElapsed=Date.now()-s.mediaRecordStarted;const el=host.shadowRoot?.querySelector('[data-media-record-time]');if(el)el.textContent=secondsText(s.mediaRecordElapsed);host.later(tick,100);};
  host.later(tick,100);
}
function stopRecord(host,cancel=false){
  const s=host.state;s.mediaRecordToken=(s.mediaRecordToken||0)+1;
  if(cancel){Object.assign(s,{mediaRecordStage:'idle',mediaRecordedMs:0,mediaRecordElapsed:0,mediaPreviewProgress:0});}
  else{Object.assign(s,{mediaRecordStage:'recorded',mediaRecordedMs:Math.max(1,Date.now()-(s.mediaRecordStarted||Date.now())),mediaPreviewProgress:0});}
  return render(host);
}
function previewRecord(host){
  const s=host.state;const token=(s.mediaRecordToken||0)+1;const duration=Math.max(300,s.mediaRecordedMs||0);const start=Date.now();
  Object.assign(s,{mediaRecordToken:token,mediaRecordStage:'playing',mediaPreviewProgress:0});host.render();
  const tick=()=>{if(s.mediaRecordToken!==token||s.mediaRecordStage!=='playing')return;s.mediaPreviewProgress=Math.min(100,(Date.now()-start)/duration*100);const p=host.shadowRoot?.querySelector('[data-media-record-progress]');if(p)p.style.width=s.mediaPreviewProgress+'%';if(s.mediaPreviewProgress>=100){s.mediaRecordStage='recorded';host.render();return}host.later(tick,100)};
  host.later(tick,100);
}
function uploadQueue(host){
  const s=host.state;if(!s.mediaUploads)s.mediaUploads=initialUploads();
  if(s.mediaUploadRunning)return;
  const token=(s.mediaUploadToken||0)+1;s.mediaUploadToken=token;s.mediaUploadRunning=true;
  const pump=()=>{
    if(s.mediaUploadToken!==token)return;
    const item=s.mediaUploads.find(row=>row.status==='waiting');
    if(!item){s.mediaUploadRunning=false;host.render();return}
    item.status='uploading';host.render();
    const tick=()=>{
      if(s.mediaUploadToken!==token)return;
      if(!s.mediaUploads.some(row=>row.id===item.id)||item.status!=='uploading'){pump();return}
      item.progress=Math.min(100,item.progress+20);
      if(item.progress===100){item.status='success';host.render();host.later(pump,100);return}
      host.render();host.later(tick,180);
    };
    host.later(tick,180);
  };
  pump();
}
function startPlayback(host){
  const s=host.state;const token=(s.mediaPlaybackToken||0)+1;
  if((s.mediaPlaybackPosition||0)>=180)s.mediaPlaybackPosition=0;
  s.mediaPlaybackToken=token;s.mediaPlaybackPlaying=true;host.render();
  const tick=()=>{if(s.mediaPlaybackToken!==token||!s.mediaPlaybackPlaying)return;s.mediaPlaybackPosition=Math.min(180,(s.mediaPlaybackPosition||0)+1);const time=host.shadowRoot?.querySelector('[data-media-play-time]');if(time)time.textContent=clock(s.mediaPlaybackPosition);const range=host.shadowRoot?.querySelector('[data-bind="mediaPlaybackPosition"]');if(range&&host.shadowRoot.activeElement!==range)range.value=s.mediaPlaybackPosition;if(s.mediaPlaybackPosition>=180){s.mediaPlaybackPlaying=false;host.render();return}host.later(tick,1000)};
  host.later(tick,1000);
}

export function handleMediaAction(host,action,el){
  const s=host.state;const type=host.getAttribute?.('type')||host.type;
  if(action==='close'&&['gallery','lightbox','photo-picker','zoom'].includes(type)&&s.open)return closeViewer(host);
  if(!action?.startsWith('media-'))return false;
  switch(action){
    case 'media-photo-toggle':{const values=[...selectedPhotos(s)],i=+el.dataset.index;const pos=values.indexOf(i);if(pos>=0)values.splice(pos,1);else values.push(i);s.mediaDraftPhotos=values;break;}
    case 'media-photo-open':s.mediaDraftPhotos=[...(s.mediaCommittedPhotos||[])];s.mediaPhotoStage='editing';break;
    case 'media-photo-cancel':s.mediaDraftPhotos=[...(s.mediaCommittedPhotos||[])];s.mediaPhotoStage='canceled';break;
    case 'media-photo-confirm':if(!selectedPhotos(s).length){host.notify('请先选择至少一张示例照片');return true}s.mediaCommittedPhotos=[...selectedPhotos(s)];s.mediaPhotoStage='confirmed';break;
    case 'media-camera-open':case 'media-camera-retake':s.mediaCameraStage='viewfinder';break;
    case 'media-camera-capture':s.mediaCameraStage='captured';break;
    case 'media-camera-use':if(s.mediaCameraStage!=='captured')return true;s.mediaCameraCommitted=true;s.mediaCameraStage='used';break;
    case 'media-camera-cancel':s.mediaCameraStage='canceled';break;
    case 'media-scan-open':s.mediaScanStage='scanning';break;
    case 'media-scan-success':s.mediaScanCode='WEEKEND-001';s.mediaScanStage='success';break;
    case 'media-scan-fail':s.mediaScanStage='error';break;
    case 'media-scan-manual':s.mediaScanStage='manual';break;
    case 'media-scan-confirm':if(!s.mediaManualCode?.trim()){host.notify('请先输入示例地点编号或链接');return true}s.mediaScanCode=s.mediaManualCode.trim();s.mediaScanStage='success';break;
    case 'media-scan-use':s.mediaScanStage='used';break;
    case 'media-scan-cancel':s.mediaScanStage='canceled';break;
    case 'media-file-open':s.mediaDraftFile=s.mediaCommittedFile??null;s.mediaFileStage='editing';break;
    case 'media-file-select':s.mediaDraftFile=+el.dataset.index;break;
    case 'media-file-cancel':s.mediaDraftFile=s.mediaCommittedFile??null;s.mediaFileStage='canceled';break;
    case 'media-file-confirm':if(s.mediaDraftFile==null){host.notify('请先选择一个示例附件');return true}s.mediaCommittedFile=s.mediaDraftFile;s.mediaFileStage='confirmed';break;
    case 'media-crop-open':cropDraftFromCommitted(s);s.mediaCropStage='editing';break;
    case 'media-crop-ratio':if(['1:1','4:3','3:4'].includes(el.dataset.value))s.mediaCropRatio=el.dataset.value;break;
    case 'media-crop-move':s.mediaCropX=clamp((s.mediaCropX||0)+(+el.dataset.dx||0),-40,40);s.mediaCropY=clamp((s.mediaCropY||0)+(+el.dataset.dy||0),-40,40);break;
    case 'media-crop-reset':Object.assign(s,{mediaCropX:0,mediaCropY:0});break;
    case 'media-crop-cancel':cropDraftFromCommitted(s);s.mediaCropStage='canceled';break;
    case 'media-crop-confirm':s.mediaCropCommitted={x:s.mediaCropX||0,y:s.mediaCropY||0,ratio:s.mediaCropRatio||'1:1'};s.mediaCropStage='confirmed';break;
    case 'media-view-open':return openViewer(host,+el.dataset.index||0);
    case 'media-view-close':return closeViewer(host);
    case 'media-view-next':case 'media-view-previous':{const indices=s.mediaViewerIndices?.length?s.mediaViewerIndices:[0,1,2,3,4,5];const current=Math.max(0,indices.indexOf(s.mediaPhotoIndex));s.mediaPhotoIndex=indices[(current+(action==='media-view-next'?1:indices.length-1))%indices.length];Object.assign(s,{zoom:1,panX:0,panY:0});break;}
    case 'media-view-zoom-in':s.zoom=clamp((s.zoom||1)+.5,1,3);break;
    case 'media-view-zoom-out':s.zoom=clamp((s.zoom||1)-.5,1,3);if(s.zoom===1){s.panX=0;s.panY=0}break;
    case 'media-view-reset':Object.assign(s,{zoom:1,panX:0,panY:0});break;
    case 'media-upload-start':uploadQueue(host);return true;
    case 'media-upload-reset':s.mediaUploadToken=(s.mediaUploadToken||0)+1;s.mediaUploadRunning=false;s.mediaUploads=initialUploads();break;
    case 'media-upload-fail':{const item=s.mediaUploads?.find(row=>row.id===el.dataset.id);if(item?.status==='uploading')item.status='failed';break;}
    case 'media-upload-remove':if(!s.mediaUploads)s.mediaUploads=initialUploads();s.mediaUploads=s.mediaUploads.filter(row=>row.id!==el.dataset.id);break;
    case 'media-upload-retry':{const item=s.mediaUploads?.find(row=>row.id===el.dataset.id);if(item&&['failed','canceled'].includes(item.status)){item.status='waiting';item.progress=0;uploadQueue(host)}return true;}
    case 'media-record-start':startRecord(host);return true;
    case 'media-record-stop':return stopRecord(host);
    case 'media-record-cancel':return stopRecord(host,true);
    case 'media-record-preview':if(['recorded','paused'].includes(s.mediaRecordStage))previewRecord(host);return true;
    case 'media-record-pause':s.mediaRecordToken=(s.mediaRecordToken||0)+1;s.mediaRecordStage='paused';break;
    case 'media-record-send':if(!['recorded','paused'].includes(s.mediaRecordStage))return true;s.mediaRecordToken=(s.mediaRecordToken||0)+1;s.mediaSentRecordings=[...(s.mediaSentRecordings||[]),s.mediaRecordedMs||1];s.mediaRecordStage='sent';break;
    case 'media-playback-toggle':if(s.mediaPlaybackPlaying){s.mediaPlaybackToken=(s.mediaPlaybackToken||0)+1;s.mediaPlaybackPlaying=false;break}startPlayback(host);return true;
    case 'media-playback-reset':s.mediaPlaybackPosition=0;break;
    default:return false;
  }
  return render(host);
}

export function handleMediaPointer(host,type,event){
  const target=event.target?.closest?.('[data-media-crop],[data-media-record-hold]');
  if(type==='pointerdown'){
    if(!target)return false;
    if(target.hasAttribute('data-media-record-hold')){
      host.mediaPointer={kind:'record',startX:event.clientX,startY:event.clientY,pointerId:event.pointerId,target};
      target.setAttribute('aria-pressed','true');target.textContent='录制中 · 松开后预览，上滑取消';
      const state=host.shadowRoot?.querySelector('[data-media-record-state]');if(state)state.textContent='录制中';
      const alternative=host.shadowRoot?.querySelector('[data-act="media-record-start"]');if(alternative)alternative.disabled=true;
      startRecord(host,true);
    }else{
      host.mediaPointer={kind:'crop',startX:event.clientX,startY:event.clientY,x:host.state.mediaCropX||0,y:host.state.mediaCropY||0,pointerId:event.pointerId,target};
    }
    try{target.setPointerCapture(event.pointerId)}catch{}
    event.preventDefault?.();return true;
  }
  const pointer=host.mediaPointer;if(!pointer)return false;
  if(event.pointerId!=null&&event.pointerId!==pointer.pointerId)return false;
  if(type==='pointermove'){
    const dx=event.clientX-pointer.startX,dy=event.clientY-pointer.startY;
    if(pointer.kind==='crop'){
      host.state.mediaCropX=clamp(pointer.x+dx,-40,40);host.state.mediaCropY=clamp(pointer.y+dy,-40,40);
      const image=host.shadowRoot?.querySelector('.media-crop-window .media-crop-image');if(image)image.style.transform=`translate(${host.state.mediaCropX}px,${host.state.mediaCropY}px)`;
    }else{
      const cancel=dy< -50;pointer.target.textContent=cancel?'松开取消本段录音':'录制中 · 松开后预览，上滑取消';
    }
    event.preventDefault?.();return true;
  }
  if(type==='pointerup'||type==='pointercancel'){
    host.mediaPointer=null;try{pointer.target.releasePointerCapture(pointer.pointerId)}catch{}
    if(pointer.kind==='record')return stopRecord(host,type==='pointercancel'||event.clientY-pointer.startY< -50);
    if(type==='pointercancel'){host.state.mediaCropX=pointer.x;host.state.mediaCropY=pointer.y;}
    return render(host);
  }
  return false;
}
