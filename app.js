{
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());const today=()=>ymd(new Date());
const md=s=>{const[,m,d]=s.split('-').map(Number);return m+'/'+d};
const EX=[
{id:'heat',n:'熱敷',hold:600,rest:0,reps:1,lab:'熱敷',d:'用溫熱毛巾或熱敷袋敷在左臉（額頭、眼周、臉頰、嘴角）約 10 分鐘，可以放鬆緊繃的肌肉、促進血液循環，讓接下來的按摩和伸展更容易做開。熱敷是幫助放鬆，不會直接修復神經。',t:['溫度以「溫熱舒服」為準（約 40–45°C）。先用手或右臉測溫：左臉感覺可能比較遲鈍，覺得剛好時其實可能已經太燙','皮膚有破損、發炎、紅腫或剛打完肉毒桿菌素時不要熱敷','毛巾變涼可以重新加熱；結束後馬上接著按摩，效果較好']},
{id:'massage1',n:'按摩放鬆（暖身）',hold:30,rest:0,reps:4,lab:'按摩',d:'用指腹在左臉以小圓圈輕柔按摩，依序：額頭 → 眼周（避開眼球）→ 臉頰 → 嘴角與下巴，每個區域約 30 秒。',t:['力道以舒服為準，不要用力拉扯皮膚','特別放鬆平常覺得緊的臉頰與嘴角','熱敷完立刻按摩，肌肉最容易放鬆']},
{id:'brow',n:'抬眉',hold:5,rest:5,reps:8,d:'看著鏡子，慢慢把兩側眉毛往上抬，像驚訝的表情，維持後慢慢放下。',t:['右側只跟著出一半的力，讓左右盡量一致','左側抬不起來時，可用手指輕輕協助往上帶','留意眼睛和嘴角不要跟著動']},
{id:'eyesoft',n:'輕閉眼',hold:5,rest:5,reps:8,d:'慢慢、輕輕地閉上雙眼，像要睡著一樣，維持後慢慢張開。',t:['只用剛好能閉合的力量','觀察左側嘴角是否被牽動，若有就再放輕','閉不緊時可用指腹輕放在上眼瞼協助']},
{id:'eyefirm',n:'稍用力閉眼',hold:3,rest:7,reps:5,d:'在輕閉眼的基礎上，再稍微加一點力把眼睛閉緊，然後完全放鬆。',t:['慢性期請勿用盡全力，大約五成力即可','若嘴角或臉頰明顯被拉動，改回只做輕閉眼','休息時間比維持時間長，讓肌肉完全放鬆']},
{id:'nose',n:'皺鼻',hold:5,rest:5,reps:8,d:'像聞到怪味一樣，輕輕把鼻子往上皺起，維持後放鬆。',t:['動作小而對稱就好','眼睛保持張開、放鬆']},
{id:'smile',n:'閉唇微笑',hold:5,rest:5,reps:8,d:'嘴唇閉合，慢慢把兩側嘴角往外上方拉成微笑，維持後放鬆。',t:['眼睛盯著左眼：微笑時左眼若變小，表示有聯帶運動，請降低力道並刻意讓眼睛保持張開','右側不要拉太多，配合左側的幅度']},
{id:'grin',n:'露齒微笑',hold:5,rest:5,reps:8,d:'慢慢露出上排牙齒的微笑，維持後放鬆。',t:['同樣留意左眼不要跟著閉','慢慢做到左側舒適的最大幅度即可']},
{id:'pucker',n:'噘嘴',hold:5,rest:5,reps:8,d:'把嘴唇往前噘起，像要吹口哨或親吻，維持後放鬆。',t:['嘴唇保持在臉的中線，不要歪向右側','可在鏡子中央貼一條直線作參考']},
{id:'puff',n:'鼓頰',hold:5,rest:5,reps:8,d:'閉緊嘴唇，把空氣含在兩頰鼓起，維持後慢慢吐氣。',t:['左側嘴角漏氣時，可用手指輕壓左嘴角協助','進階：把空氣在左右頰之間慢慢移動']},
{id:'sepEye',n:'分離練習：閉眼時嘴角不動',hold:5,rest:5,reps:6,lab:'維持',d:'一手指尖輕放在左嘴角，看著鏡子，非常慢、非常輕地閉眼。一感覺到嘴角被拉動就停在那個位置，不再繼續閉，維持幾秒後慢慢張開。目標是逐漸做到「眼睛閉得更多、嘴角仍然不動」。',t:['只用一到三成的力量，越慢越好','嘴角一動就停，不要硬閉到底；能閉的幅度小沒關係','可在這個動作錄影，記錄閉眼時左嘴角被牽動的程度']},
{id:'sepSmile',n:'分離練習：微笑時眼睛張開',hold:5,rest:5,reps:6,lab:'維持',d:'眼睛盯著鏡子裡的左眼，慢慢做小幅度的微笑。左眼一開始變小就停住，刻意讓眼睛保持張開、放鬆，維持幾秒後放鬆嘴巴。',t:['只微笑到左眼不會變小的幅度，寧可小也不要牽動眼睛','可以先用手指輕輕撐住左眉尾，幫助眼睛保持張開','可在這個動作錄影，記錄微笑時左眼被牽動的程度']},
{id:'massage2',n:'按摩伸展（收操）',hold:30,rest:0,reps:2,lab:'伸展',d:'用拇指和食指輕捏左側臉頰，往耳朵方向緩慢伸展；再用指腹由嘴角往外、往上輕推。',t:['伸展到有輕微拉感即可，不要痛','結束後做幾次深呼吸，讓整張臉放鬆']}
];
const CUE={heat:'溫熱毛巾敷左臉，放鬆',brow:'慢慢抬眉，右邊少出點力',eyesoft:'慢慢、輕輕閉眼',eyefirm:'稍微用力閉緊（五成力）',nose:'輕輕皺鼻子',smile:'閉唇，嘴角往外上方',grin:'慢慢露出上排牙齒',pucker:'嘴唇往前噘，保持中線',puff:'閉嘴，兩頰鼓起',sepEye:'非常慢地閉眼，嘴角不動',sepSmile:'小小的微笑，左眼張開'};
const MCUE={massage1:['額頭畫小圈','眼周輕按（避開眼球）','臉頰畫小圈','嘴角與下巴'],massage2:['臉頰往耳朵方向輕拉','嘴角往外上方輕推']};
// 量測方式：哪個動作量什麼
const REC={brow:'brow',eyesoft:'eye',eyefirm:'eye',sepEye:'eye',smile:'smile',grin:'smile',sepSmile:'smile',pucker:'pucker',puff:'puff',nose:'nose'};
const MIN={brow:.02,eye:.25,smile:.03,pucker:.015,puff:.008,nose:.012};
const COMMUTE=[['massage1',{reps:4}],['sepEye',{reps:6}],['sepSmile',{reps:6}],['brow',{reps:6}],['pucker',{reps:6}],['puff',{reps:6}],['massage2',{reps:2}]];
const SYN=['無','輕微','明顯','嚴重'];
const ASSESS=[['brow',{reps:3,hold:4,rest:3}],['eyesoft',{reps:3,hold:4,rest:3}],['grin',{reps:3,hold:4,rest:3}],['pucker',{reps:3,hold:4,rest:3}],['puff',{reps:3,hold:4,rest:3}]];
const ACUE={brow:'把眉毛抬到最高',eyesoft:'輕輕閉上雙眼',grin:'露齒微笑到最大',pucker:'嘴唇往前噘到最大',puff:'閉嘴把兩頰鼓到最大'};
let restS=[];
let prefs={},hist=[];
try{prefs=JSON.parse(localStorage.getItem('faceMirror.p'))||{};hist=JSON.parse(localStorage.getItem('faceMirror.sessions'))||[]}catch(e){}
const save=()=>{try{localStorage.setItem('faceMirror.p',JSON.stringify(prefs));localStorage.setItem('faceMirror.sessions',JSON.stringify(hist.slice(-400)))}catch(e){}};
// 舊版通勤次數併入
try{const old=JSON.parse(localStorage.getItem('cmMirror.log')||'null');if(old&&!prefs.migrated){for(const[k,n]of Object.entries(old))for(let i=0;i<n;i++)hist.push({date:k,mode:'commute',res:{},done:7,total:7});prefs.migrated=1;save()}}catch(e){}
let mode=prefs.mode||(hist.some(h=>h.mode==='assess')?'full':'assess');
function steps(){if(mode==='assess')return ASSESS.map(([id,o])=>({...EX.find(e=>e.id===id),...o}));if(mode==='full')return EX.map(e=>({...e}));return COMMUTE.map(([id,o])=>({...EX.find(e=>e.id===id),...o}))}
let S=steps();
const stepSec=s=>s.reps*(s.hold+s.rest)+(REC[s.id]?3:0);
const total=()=>S.reduce((a,s)=>a+stepSec(s),0);
/* ---------- 聲音 ---------- */
let actx=null;
// 靜音模式也能響：iOS 16.4+ 的 audioSession 設為 playback；舊版改用 <audio> 播放
const wav=(f,ms)=>{const sr=22050,n=Math.floor(sr*ms/1000),b=new ArrayBuffer(44+n*2),v=new DataView(b);const w=(o,t)=>{for(let i=0;i<t.length;i++)v.setUint8(o+i,t.charCodeAt(i))};
  w(0,'RIFF');v.setUint32(4,36+n*2,true);w(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,sr,true);v.setUint32(28,sr*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,n*2,true);
  for(let i=0;i<n;i++)v.setInt16(44+i*2,Math.sin(2*Math.PI*f*i/sr)*Math.exp(-4*i/n)*9000,true);return URL.createObjectURL(new Blob([b],{type:'audio/wav'}))};
const AU={};for(const f of[520,880,1040])AU[f]=new Audio(wav(f,f===1040?500:200));
function unlockAudio(){try{if(navigator.audioSession)navigator.audioSession.type=prefs.silent===false?'auto':'playback'}catch(e){}
  if(prefs.silent!==false&&!navigator.audioSession)for(const a of Object.values(AU)){try{a.muted=true;a.play().then(()=>{a.pause();a.currentTime=0;a.muted=false}).catch(()=>{})}catch(e){}}}
function beep(f,ms){if(prefs.sound===false)return;
  if(prefs.silent!==false&&!navigator.audioSession&&AU[f]){try{AU[f].currentTime=0;AU[f].play().catch(()=>{})}catch(e){}return}try{if(!actx)return;const o=actx.createOscillator(),g=actx.createGain();o.frequency.value=f;o.connect(g);g.connect(actx.destination);g.gain.setValueAtTime(.15,actx.currentTime);g.gain.exponentialRampToValueAtTime(.001,actx.currentTime+ms/1000);o.start();o.stop(actx.currentTime+ms/1000)}catch(e){}}
/* ---------- 鏡頭與分析 ---------- */
let stream=null,FL=null,flP=null,lastTs=0,anaT=null,live=null;
const video=$('#camv');
function loadFL(){if(flP)return flP;$('#anaMsg').textContent='載入分析模型中…';
  flP=(async()=>{const m=await import('./mp/vision_bundle.mjs');const fs=await m.FilesetResolver.forVisionTasks(new URL('./mp/wasm',location.href).href);
    FL=await m.FaceLandmarker.createFromOptions(fs,{canvas:document.createElement('canvas'),baseOptions:{modelAssetPath:new URL('./mp/face_landmarker.task',location.href).href,delegate:'CPU'},runningMode:'VIDEO',numFaces:1});
    $('#anaMsg').textContent='分析就緒：練習中會自動量測左右臉';return FL})().catch(e=>{flP=null;$('#anaMsg').textContent='分析模型載入失敗（'+String(e&&e.message||e).slice(0,80)+'），仍可當鏡子使用';throw e});return flP}
async function camOn(){try{stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:640},height:{ideal:480}},audio:false});video.srcObject=stream;await video.play().catch(()=>{});
    $('#ph').hidden=true;$('#lbl').hidden=false;$('#camOff').hidden=false;loadFL().catch(()=>{});clearInterval(anaT);anaT=setInterval(analyze,125);draw()}
  catch(e){$('#camMsg').textContent=e&&e.name==='NotAllowedError'?'鏡頭權限被拒絕：請到 iPhone 設定 → Safari → 相機，允許後重試。':'無法開啟鏡頭（'+(e&&e.name||e)+'）'}}
function camOffF(){drawLines(null);if(stream)stream.getTracks().forEach(t=>t.stop());stream=null;video.srcObject=null;clearInterval(anaT);$('#ph').hidden=false;$('#lbl').hidden=true;$('#camOff').hidden=true;$('#meter').hidden=true}
$('#camBtn').onclick=camOn;$('#camOff').onclick=camOffF;
function feat(lm){const W=video.videoWidth||640,H=video.videoHeight||480;const pt=i=>[lm[i].x*W,lm[i].y*H];const a=pt(133),b=pt(362),O=[(a[0]+b[0])/2,(a[1]+b[1])/2],ro=pt(33),lo=pt(263);
  const s=Math.hypot(lo[0]-ro[0],lo[1]-ro[1])||1;let e=[b[0]-a[0],b[1]-a[1]];const nn=Math.hypot(e[0],e[1])||1;e=[e[0]/nn,e[1]/nn];const ey=[-e[1],e[0]];
  const f=i=>{const p=pt(i),d=[p[0]-O[0],p[1]-O[1]];return[(d[0]*e[0]+d[1]*e[1])/s,(d[0]*ey[0]+d[1]*ey[1])/s]};
  const side=(up,lo2,br,mo,ch,ala)=>{const u=f(up),l=f(lo2),m=f(mo);return{eye:Math.hypot(u[0]-l[0],u[1]-l[1]),brow:-f(br)[1],mx:Math.abs(m[0]),m,cx:Math.abs(f(ch)[0]),ala:-f(ala)[1]}};
  return{R:side(159,145,105,61,205,129),L:side(386,374,334,291,425,358)}}
const avgF=arr=>{const o={};for(const S2 of['L','R']){o[S2]={};for(const k of['eye','brow','mx','cx','ala'])o[S2][k]=arr.reduce((s,x)=>s+x[S2][k],0)/arr.length;o[S2].m=[0,1].map(j=>arr.reduce((s,x)=>s+x[S2].m[j],0)/arr.length)}return o};
function disp(kind,x,z,S2){const a=x[S2],b=z[S2];return kind==='brow'?a.brow-b.brow:kind==='eye'?1-a.eye/(b.eye||1):kind==='smile'?Math.hypot(a.m[0]-b.m[0],a.m[1]-b.m[1]):kind==='pucker'?b.mx-a.mx:kind==='puff'?a.cx-b.cx:a.ala-b.ala}
function synV(kind,x,z){return kind==='eye'?(Math.hypot(x.L.m[0]-z.L.m[0],x.L.m[1]-z.L.m[1])-Math.hypot(x.R.m[0]-z.R.m[0],x.R.m[1]-z.R.m[1])):((1-x.L.eye/(z.L.eye||1))-(1-x.R.eye/(z.R.eye||1)))}
// 量測狀態
let baseBuf=[],base=null,repPeak=null,stepRec=null;
function drawLines(lm){const c=$('#ov'),W=c.clientWidth,H=c.clientHeight;if(c.width!==W||c.height!==H){c.width=W;c.height=H}const x=c.getContext('2d');x.clearRect(0,0,W,H);
  if(!lm||prefs.lines===false){$('#tilt').hidden=true;return}
  const vw=video.videoWidth||640,vh=video.videoHeight||480,k=Math.max(W/vw,H/vh),ox=(W-vw*k)/2,oy=(H-vh*k)/2,P=i=>[lm[i].x*vw*k+ox,lm[i].y*vh*k+oy];
  const line=(a,b,col,ext)=>{const p=P(a),q=P(b),dx=q[0]-p[0],dy=q[1]-p[1];x.strokeStyle=col;x.lineWidth=2.5;x.beginPath();x.moveTo(p[0]-dx*ext,p[1]-dy*ext);x.lineTo(q[0]+dx*ext,q[1]+dy*ext);x.stroke();
    for(const t of[p,q]){x.fillStyle=col;x.beginPath();x.arc(t[0],t[1],4,0,7);x.fill()}};
  line(33,263,'rgba(92,197,204,.95)',.35);line(61,291,'rgba(255,138,107,.95)',.6);
  const e1=P(33),e2=P(263),ang=Math.atan2(e2[1]-e1[1],e2[0]-e1[0])*180/Math.PI;$('#tilt').hidden=Math.abs(ang)<4;}
function analyze(){if(!FL||!stream||video.readyState<2)return;
  const ts=performance.now();if(ts<=lastTs)return;lastTs=ts;let r;try{r=FL.detectForVideo(video,ts)}catch(e){return}
  const lm=r&&r.faceLandmarks&&r.faceLandmarks[0];drawLines(lm);
  const s=S[st.i];const kind=s&&REC[s.id];if(!kind||st.paused||!['prep','hold','rest'].includes(st.ph)){$('#meter').hidden=true;return}
  if(!lm){$('#mtxt').textContent='找不到臉，請讓臉在畫面中央';$('#meter').hidden=false;return}
  const x=feat(lm);
  if(st.ph!=='hold'){baseBuf.push(x);if(baseBuf.length>6)baseBuf.shift();$('#meter').hidden=true;return}
  if(!base){base=avgF(baseBuf.length?baseBuf:[x]);if(mode==='assess')restS.push(base)}
  const dl=disp(kind,x,base,'L'),dr=disp(kind,x,base,'R'),sy=synV(kind,x,base);
  if(!repPeak||dl+dr>repPeak.dl+repPeak.dr)repPeak={dl,dr,sy};
  const show=dr>MIN[kind]*0.6;const ratio=show?Math.max(0,Math.min(1.5,dl/dr)):null;
  $('#meter').hidden=false;$('#mbarL').style.width=(ratio==null?0:Math.min(100,ratio*100))+'%';
  $('#mtxt').textContent=ratio==null?'動作做明顯一點…':`左臉 ${Math.round(ratio*100)}%（右臉 = 100%）`}
function repEnd(){if(repPeak&&stepRec){stepRec.reps.push(repPeak)}repPeak=null;base=null}
/* ---------- 錄影 ---------- */
let rec=null,chunks=[],clips={};
function recStart(i){if(!stream||!window.MediaRecorder||prefs.record===false)return;try{chunks=[];const types=['video/mp4','video/webm;codecs=vp8','video/webm'];const t=types.find(x=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(x));
  rec=new MediaRecorder(stream,t?{mimeType:t,videoBitsPerSecond:900000}:{videoBitsPerSecond:900000});rec.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};const my=chunks;rec.onstop=()=>{if(my.length)clips[i]=URL.createObjectURL(new Blob(my,{type:rec&&rec.mimeType||t||'video/mp4'}))};rec.start(1000)}catch(e){rec=null}}
function recStop(){try{if(rec&&rec.state!=='inactive')rec.stop()}catch(e){}rec=null}
/* ---------- 計時引擎 ---------- */
let st={i:0,rep:1,ph:'idle',end:0,left:0,paused:false,t:null},results={},doneSteps=0;
function phase(ph){const s=S[st.i];st.ph=ph;st.end=Date.now()+(ph==='prep'?3:ph==='hold'?s.hold:s.rest)*1000;if(ph==='hold')beep(880,180);else if(ph==='rest')beep(520,180)}
function startStep(){const s=S[st.i];st.rep=1;baseBuf=[];base=null;repPeak=null;stepRec=REC[s.id]?{kind:REC[s.id],reps:[]}:null;if(REC[s.id]){recStart(st.i);phase('prep')}else phase('hold')}
function finishStep(){const s=S[st.i];recStop();doneSteps++;
  if(stepRec&&stepRec.reps.length){const rs=stepRec.reps.filter(r=>r.dr>MIN[stepRec.kind]*0.5);const use=rs.length?rs:stepRec.reps;
    const rat=use.map(r=>r.dr>0?Math.min(1.5,Math.max(0,r.dl/r.dr)):0).sort((a,b)=>a-b),med=rat[rat.length>>1];
    const sy=use.map(r=>r.sy).sort((a,b)=>a-b)[use.length>>1],sg=stepRec.kind==='eye'?(sy<.02?0:sy<.045?1:sy<.08?2:3):(sy<.1?0:sy<.25?1:sy<.45?2:3);
    results[s.id]={r:Math.round(med*100)/100,sy:sg,n:use.length,low:!rs.length}}}
function advance(){const s=S[st.i];
  if(st.ph==='prep'){phase('hold');return}
  if(st.ph==='hold'){if(stepRec)repEnd();if(st.rep<s.reps){if(s.rest>0){phase('rest');return}st.rep++;phase('hold');return}}
  else if(st.ph==='rest'){st.rep++;phase('hold');return}
  finishStep();if(st.i<S.length-1){st.i++;startStep();return}finishAll()}
function tick(){if(st.paused||!['prep','hold','rest'].includes(st.ph))return;let g=0;while(Date.now()>=st.end&&['prep','hold','rest'].includes(st.ph)&&g++<60)advance();draw()}
function elapsed(){if(st.ph==='idle')return 0;if(st.ph==='done')return total();let a=0;for(let j=0;j<st.i;j++)a+=stepSec(S[j]);const s=S[st.i],left=st.paused?st.left:Math.max(0,(st.end-Date.now())/1000);
  const pre=REC[s.id]?3:0;if(st.ph==='prep')return a+3-left;return a+pre+(st.rep-1)*(s.hold+s.rest)+(st.ph==='hold'?s.hold-left:s.hold+s.rest-left)}
function draw(){const s=S[st.i],left=st.paused?st.left:Math.max(0,(st.end-Date.now())/1000),sec=Math.ceil(left);
  const mm=x=>x>=60?Math.floor(x/60)+':'+pad(x%60):x;
  $('#step').textContent=st.ph==='done'?'完成！':`${st.i+1} / ${S.length}　${s.n}`;
  const cue=mode==='assess'&&ACUE[s.id]?ACUE[s.id]:MCUE[s.id]?MCUE[s.id][Math.min(MCUE[s.id].length-1,st.rep-1)]:CUE[s.id]||s.n;
  $('#cue').textContent=st.ph==='idle'?'準備好就按開始':st.ph==='done'?'今天的練習完成了':st.paused?'暫停中':st.ph==='prep'?'放鬆臉，準備…':st.ph==='rest'?'放鬆':cue;
  $('#cue').className='cue'+(st.ph==='rest'||st.ph==='prep'?' rest':'');
  $('#sec').textContent=st.ph==='idle'?Math.round(total()/60)+' 分鐘':st.ph==='done'?'✓':mm(sec);
  $('#rep').textContent=['idle','done','prep'].includes(st.ph)?(st.ph==='prep'&&REC[s.id]&&stream?'● 錄影量測中':''):s.hold>=30&&s.reps>1?`第 ${st.rep} / ${s.reps} 段`:s.reps>1?`第 ${st.rep} / ${s.reps} 次`:'';
  const lastA=hist.filter(h=>h.mode==='assess').pop(),dA=lastA?Math.floor((new Date(today())-new Date(lastA.date))/864e5):null;
  $('#tip').textContent=st.ph==='idle'?(mode==='assess'?(stream?'5 個動作各做 3 次，每次先放鬆再做到最大。臉放在畫面中央、頭不要動。建議每月一次。':'請先開啟上方鏡頭，檢測需要量測臉部。'):(dA==null?'還沒做過檢測，建議先切到「檢測」建立基準線。 ':dA>=30?'距上次檢測超過一個月，可以切到「檢測」重測。 ':'')+'聽到高音「嗶」開始動作、低音放鬆，會自動換下一個。'):(s.t&&s.t[0])||'';
  $('#bar').style.width=(elapsed()/total()*100)+'%';
  $('#go').textContent=st.ph==='idle'?'開始':st.ph==='done'?'再做一次':st.paused?'繼續':'暫停';
  $('#skip').disabled=$('#stop').disabled=st.ph==='idle'||st.ph==='done';
  $('#recDot').hidden=!(rec&&!st.paused)}
$('#go').onclick=()=>{unlockAudio();try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();actx.resume&&actx.resume()}catch(e){}
  try{navigator.wakeLock&&navigator.wakeLock.request('screen').catch(()=>{})}catch(e){}
  if(st.ph==='idle'||st.ph==='done'){S=steps();results={};doneSteps=0;clips={};restS=[];$('#sum').hidden=true;st={i:0,rep:1,ph:'idle',end:0,left:0,paused:false,t:null};startStep();clearInterval(st.t);st.t=setInterval(tick,200);modeLock(true)}
  else if(!st.paused){st.paused=true;st.left=Math.max(0,(st.end-Date.now())/1000);try{rec&&rec.state==='recording'&&rec.pause()}catch(e){}}
  else{st.paused=false;st.end=Date.now()+st.left*1000;try{rec&&rec.state==='paused'&&rec.resume()}catch(e){}}
  draw()};
$('#skip').onclick=()=>{if(['idle','done'].includes(st.ph))return;st.paused=false;recStop();stepRec=null;if(st.i<S.length-1){st.i++;startStep()}else finishAll();draw()};
$('#stop').onclick=()=>{if(['idle','done'].includes(st.ph))return;if(doneSteps>0)finishAll();else{clearInterval(st.t);recStop();st.ph='idle';modeLock(false)}draw()};
document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()});
/* ---------- 結束回饋 ---------- */
const CHEER=['神經恢復是一場馬拉松，你今天又穩穩往前跑了一段。','每一次慢慢、對稱的動作，都是在幫大腦重新找回對左臉的控制。','願意每天面對鏡子練習，本身就很不容易，給自己一點掌聲。','進步常常是一點一滴、看不太出來的，持續下去，數字會替你說話。','今天的你，又比放棄的那個版本強了一點。','練習的品質比次數重要，你今天做得很好。'];
function streak(){const ds=new Set(hist.map(h=>h.date));let n=0,d=new Date();if(!ds.has(ymd(d)))d.setDate(d.getDate()-1);while(ds.has(ymd(d))){n++;d.setDate(d.getDate()-1)}return n}
function prevFor(id){for(let j=hist.length-2;j>=0;j--){const r=hist[j].res&&hist[j].res[id];if(r)return r}return null}
function firstFor(id){for(const h of hist){const r=h.res&&h.res[id];if(r)return r}return null}
function finishAll(){clearInterval(st.t);recStop();st.ph='done';beep(1040,500);modeLock(false);
  const entry={date:today(),mode,res:results,done:doneSteps,total:S.length,ts:Date.now()};
  if(mode==='assess'){const g=r=>r<.1?1:r<.35?2:r<.6?3:r<.85?4:5;const ks=ASSESS.map(a=>a[0]);
    if(ks.every(k=>results[k])){const vol=ks.reduce((a,k)=>a+g(results[k].r),0)*4,syn=ks.reduce((a,k)=>a+results[k].sy,0);
      let rv=0;if(restS.length){const md2=a=>a.slice().sort((p,q)=>p-q)[a.length>>1];const er=md2(restS.map(b=>b.L.eye/(b.R.eye||1))),my=md2(restS.map(b=>b.L.m[1]-b.R.m[1])),bw=md2(restS.map(b=>b.L.brow-b.R.brow));
        rv=(Math.abs(1-er)>.15?1:0)+(Math.abs(my)>.04?1:0)+(Math.abs(bw)>.05?1:0);entry.rest={eye:Math.round(er*100)/100}}
      entry.score={vol,syn,restS:rv*5,total:Math.max(0,vol-rv*5-syn)}}}
  hist.push(entry);save();setTimeout(showSum,400);draw()}
function showSum(){if(mode==='assess')return showAssess();const ids=Object.keys(results),k=streak(),n=hist.filter(h=>h.date===today()).length;
  const rows=ids.map(id=>{const e=EX.find(x=>x.id===id),r=results[id],p=prevFor(id),f=firstFor(id);return{id,n:e.n,r,p,f}});
  const ok=rows.filter(x=>!x.r.low&&(!x.p||!x.p.low));const up=ok.filter(x=>x.p&&x.r.r-x.p.r>=.05),down=ok.filter(x=>x.p&&x.r.r-x.p.r<=-.08),syn=rows.filter(x=>!x.r.low&&x.r.sy>=2),best=rows.filter(x=>!x.r.low).sort((a,b)=>Math.min(b.r.r,1)-Math.min(a.r.r,1))[0];
  const fb=[];
  fb.push(`完成 ${doneSteps} / ${S.length} 個步驟${k>1?`，已經連續練習 ${k} 天`:''}${n>1?`（今天第 ${n} 回）`:''}。`);
  if(!ids.length)fb.push(stream?'這次沒有量到足夠的臉部動作，下次讓臉保持在畫面中央、光線亮一點。':'開啟上方鏡頭的話，練習時會自動量測左右臉，結束後就能看到數據回饋。');
  else{if(best)fb.push(`今天左臉表現最好的是「${best.n}」，大約做到右臉的 ${Math.round(best.r.r*100)}%。`);
    if(!best)fb.push('這次量到的動作幅度偏小，數字可能不準：讓臉在畫面中央、頭不要動、動作做明顯一點會更準。');
    if(up.length)fb.push(`比上次進步的有：${up.map(x=>x.n).join('、')}，很棒！`);
    if(down.length)fb.push(`${down.map(x=>x.n).join('、')} 比上次低一點，可能是疲勞或角度不同，不用擔心，下次放慢再試。`);
    if(syn.length)fb.push(`${syn.map(x=>x.n).join('、')} 時聯帶運動比較明顯，下次再放慢、減少力道，讓其他部位保持不動。`);}
  const cheer=CHEER[Math.floor(Math.random()*CHEER.length)];
  $('#sumTxt').innerHTML=`<p class="cheer">${esc(cheer)}</p><ul>${fb.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`;
  $('#sumTbl').innerHTML=rows.length?`<table><thead><tr><th>動作</th><th class="n">今天</th><th class="n">上次</th><th class="n">第一次</th><th class="n">聯帶</th><th></th></tr></thead><tbody>${rows.map(x=>{const i=S.findIndex(s=>s.id===x.id);return`<tr><td>${esc(x.n)}${x.r.low?' <span class="warn">*</span>':''}</td><td class="n">${Math.round(x.r.r*100)}%</td><td class="n">${x.p?Math.round(x.p.r*100)+'%':'—'}</td><td class="n">${x.f&&x.f!==x.r?Math.round(x.f.r*100)+'%':'—'}</td><td class="n">${SYN[x.r.sy]}</td><td>${clips[i]?`<button class="play" data-i="${i}">重播</button>`:''}</td></tr>`}).join('')}</tbody></table><p class="small">% 為左臉動作幅度相對右臉（右臉 = 100%），由影像估算，僅供自己前後比較。${rows.some(x=>x.r.low)?' * 動作偵測幅度太小，數字可能不準。':''}</p>`:'';
  for(const b of document.querySelectorAll('.play'))b.onclick=()=>{const v=$('#replay');v.src=clips[+b.dataset.i];v.hidden=false;v.play().catch(()=>{});v.scrollIntoView({behavior:'smooth',block:'center'})};
  $('#sum').querySelector('h2').textContent='今天的回饋';$('#sum').hidden=false;$('#sum').scrollIntoView({behavior:'smooth'});renderHist()}
function showAssess(){const as=hist.filter(h=>h.mode==='assess'),cur=as[as.length-1],first=as[0],prev=as.length>1?as[as.length-2]:null;
  const sc=h=>h&&h.score?h.score.total:null;const g=r=>r<.1?1:r<.35?2:r<.6?3:r<.85?4:5;
  const fb=[];
  if(sc(cur)==null)fb.push(stream?'這次有些動作沒有量到臉，分數算不出來。請讓臉在畫面中央、光線亮一點，再檢測一次。':'檢測需要開啟上方鏡頭才能量測，請開啟鏡頭後再做一次。');
  else if(as.length===1)fb.push(`這是你的第一次檢測，分數 ${sc(cur)} 會當作「基準線」。之後建議每月檢測一次，就能看出變化。`);
  else{const d=sc(cur)-sc(first);fb.push(`和基準線（${md(first.date)}，${sc(first)??'—'} 分）相比${sc(first)==null?'':d>=3?`進步了 ${d} 分，持續練習有效果！`:d<=-3?`低了 ${-d} 分，可能是當天疲勞或角度不同，下次同樣光線、距離再測一次確認。`:'大致持平。神經恢復常以月為單位，穩定也是好事。'}`)}
  const cheer=CHEER[Math.floor(Math.random()*CHEER.length)];
  $('#sumTxt').innerHTML=`<p class="small" style="margin:0">檢測分數（仿 Sunnybrook 概念的影像估算）</p><p class="sec" style="text-align:left;font-size:56px">${sc(cur)??'—'}<span class="small"> / 100</span></p><p class="cheer">${esc(cheer)}</p><ul>${fb.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`;
  const ks=ASSESS.map(a=>a[0]);
  $('#sumTbl').innerHTML=`<table><thead><tr><th>動作</th><th class="n">左/右</th><th class="n">等級</th><th class="n">聯帶</th><th class="n">${prev?'上次':''}</th><th class="n">基準線</th><th></th></tr></thead><tbody>${ks.map(id=>{const e=EX.find(x=>x.id===id),r=cur.res[id],i=S.findIndex(s=>s.id===id),p=prev&&prev.res[id],f=as.length>1&&first.res[id];
    return`<tr><td>${esc(e.n)}${r&&r.low?' <span class="warn">*</span>':''}</td><td class="n">${r?Math.round(r.r*100)+'%':'—'}</td><td class="n">${r?g(r.r)+'/5':'—'}</td><td class="n">${r?SYN[r.sy]:'—'}</td><td class="n">${p?Math.round(p.r*100)+'%':''}</td><td class="n">${f?Math.round(f.r*100)+'%':'—'}</td><td>${clips[i]?`<button class="play" data-i="${i}">重播</button>`:''}</td></tr>`}).join('')}</tbody></table>
    ${cur.score?`<p class="small">分數 = 主動動作 ${cur.score.vol} − 靜止不對稱 ${cur.score.restS} − 聯帶運動 ${cur.score.syn}。左/右 % 為左臉動作幅度相對右臉。這是影像估算，不等同醫師的臨床評分或肌電圖檢查。</p>`:''}`;
  for(const b of document.querySelectorAll('.play'))b.onclick=()=>{const v=$('#replay');v.src=clips[+b.dataset.i];v.hidden=false;v.play().catch(()=>{});v.scrollIntoView({behavior:'smooth',block:'center'})};
  $('#sum').querySelector('h2').textContent='檢測結果';$('#sum').hidden=false;$('#sum').scrollIntoView({behavior:'smooth'});renderHist()}
function renderHist(){const h=hist.slice().reverse().slice(0,20);$('#hist').innerHTML=h.length?h.map(x=>{const rs=Object.values(x.res||{});const av=rs.length?Math.round(rs.reduce((s,r)=>s+r.r,0)/rs.length*100)+'%':'—';return`<li><span>${esc(md(x.date))} ${x.mode==='commute'?'通勤版':x.mode==='assess'?'檢測':'完整版'}</span><span class="small">${x.mode==='assess'?(x.score?'分數 '+x.score.total:'未完成'):x.done+'/'+x.total+' 步'} · 平均左臉 ${av}</span></li>`}).join(''):'<li class="small">還沒有紀錄</li>'}
/* ---------- 模式與設定 ---------- */
function modeLock(on){for(const b of document.querySelectorAll('.mode button'))b.disabled=on}
function setMode(m){mode=m;prefs.mode=m;save();S=steps();for(const b of document.querySelectorAll('.mode button'))b.classList.toggle('on',b.dataset.m===m);
  $('#mAs').textContent='檢測 約 3 分';
  $('#mFull').textContent=`完整版 約 ${Math.round(EX.reduce((a,s)=>a+stepSec(s),0)/60)} 分`;$('#mCom').textContent=`通勤版 約 ${Math.round(COMMUTE.reduce((a,[id,o])=>a+stepSec({...EX.find(e=>e.id===id),...o}),0)/60)} 分`;
  $('#list').innerHTML=S.map(s=>`<li>${esc(s.n)}${REC[s.id]?' <span class="small">● 量測</span>':''}<span class="small">${s.hold>=60?Math.round(s.hold/60)+' 分鐘':s.hold>=30?Math.round(s.reps*s.hold/60)+' 分鐘':s.reps+' 次'}</span></li>`).join('');st.ph==='idle'&&draw()}
for(const b of document.querySelectorAll('.mode button'))b.onclick=()=>setMode(b.dataset.m);
$('#snd').checked=prefs.sound!==false;$('#snd').onchange=e=>{prefs.sound=e.target.checked;save()};
$('#sil').checked=prefs.silent!==false;$('#sil').onchange=e=>{prefs.silent=e.target.checked;save();unlockAudio()};
$('#lns').checked=prefs.lines!==false;$('#lns').onchange=e=>{prefs.lines=e.target.checked;save()};
$('#rcd').checked=prefs.record!==false;$('#rcd').onchange=e=>{prefs.record=e.target.checked;save()};
setMode(mode);renderHist();draw();
}
