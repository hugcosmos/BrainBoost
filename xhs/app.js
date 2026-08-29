
"use strict";
/* ================= 数据 ================= */
const KEY="brainboost.v1";
const DB=(()=>{try{return Object.assign({wrong:[],custom:[],stats:{score:0,total:0,correct:0,bestStreak:0}},JSON.parse(localStorage.getItem(KEY)||"{}"))}catch(e){return{wrong:[],custom:[],stats:{score:0,total:0,correct:0,bestStreak:0}}}})();
DB.stats=Object.assign({score:0,total:0,correct:0,bestStreak:0},DB.stats);
DB.records=Object.assign({easy:0,medium:0,hard:0},DB.records);
DB.mute=!!DB.mute;
DB.theme=DB.theme==="light"?"light":"dark";
DB.lang=DB.lang==="en"?"en":"zh";
function save(){try{localStorage.setItem(KEY,JSON.stringify(DB))}catch(e){}}
const $=id=>document.getElementById(id);
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=arr=>arr[Math.floor(Math.random()*arr.length)];
const shuffle=arr=>{const a=arr.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=s=>s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

/* ================= i18n ================= */
const I18N={
zh:{
 title:"心算竞技场 · BrainBoost",langOther:"EN",
 kCorrect:"答对",kStreak:"连击",kAcc:"正确率",
 tabTrain:"训练",tabWrong:"错题集",tabCustom:"自定义题",tabTips:"口诀",
 pFree:"自由练习",pCombo:"🏁 Combo 挑战",pEasy:"🙂 轻松 10s",pMed:"⚡ 进阶 7s",pHard:"🔥 困难 5s",
  pEasyMem:"🙂 轻松",pMedMem:"⚡ 进阶",pHardMem:"🔥 困难",
 pMix:"🔀 混合",pMath:"123 速算",pMem:"ABC 记忆",
 pCap5:"⚡ 快速 5min",pCap10:"🔥 标准 10min",pCap15:"🏆 耐力 15min",
 lvEasy:"轻松",lvMed:"进阶",lvHard:"困难",
 qMul:"乘法 · 11–19",qAdd:"加法 · 三位数",qSub:"减法 · 三位数",qDiv:"除法 · 整除",
 qMem:n=>`记忆 · ${n} 位`,qRedo:"错题重练",qCustom:"自定义题",qtypeGo:q=>`${q} · 抢答`,
 stateRemember:"记住它 · 点击开始填空",stateFill:"填空！",stateGo:"选！",
 qStart:"开始练习",qComboStart:"开始挑战",pauseMsg:"已暂停 · 点击继续",
 stopEnd:"结束 ESC",memSubmit:"提交 ⏎",
 wrongTitle:"错题集",wrongDesc:"答错或超时的题会自动收进这里。重练答对后自动移出。",
 btnRedo:"重练错题",btnClear:"清空",sureQ:"确认清空？",
 emptyWrongT:"错题集是空的",emptyWrongD:"答错或超时的题会自动收进这里",
 timeout:"超时",wrongAns:"正确答案",
 customTitle:"自定义题库",customDesc:"输入题目加入训练池，支持 + − × ÷。除法必须整除；可附期望答案，App 会帮你校验。",
 fExpr:"题目 · 如 17×13 / 356+488 / 238÷14",fExpect:"期望答案（选填，用于校验）",btnAdd:"加入题库",
 switchOnly:"训练时只出自定义题",btnClearCustom:"清空题库",
 emptyCustomT:"还没有自定义题",emptyCustomD:"加一道试试，比如 156÷12",
 msgFormat:"格式不对：输入如 17×13、356+488、823-456、238÷14（支持 * x ÷ /）",
 msgDiv0:"除数不能为 0",
 msgDiv:(a,b,v)=>`不能整除：${a}÷${b} = ${v}，请换一道能整除的`,
 msgNeg:v=>`结果为负数（${v}），训练题请保证被减数 ≥ 减数`,
 msgBig:"结果太大了（>99999），换小一点的数",
 msgWrongExpect:(a,op,b,ans,exp)=>`你填的结果不对：${a} ${op} ${b} = ${ans}，不是 ${exp}`,
 msgUse:ans=>`改用 ${ans} 入池`,msgDup:"这道题已经在题库里了",
 msgAdded:(t2,ans)=>`已加入题库：${t2} = ${ans}`,
 tipsTitle:"速算口诀",tipsDesc:"11–19 乘法的核心是把两位数拆成 10+a，其余靠从左到右与凑整。",
 tagMul:"乘法",tagAdd:"加法",tagSub:"减法",tagDiv:"除法",eg:"例",
 tipMulT:"十位同为一的两位数",
 tipMulP:"口诀：头乘头（10+a+b）作前积，尾乘尾（a×b）作后积，后积不足两位在前积十位补 0。",
 tipAddT:"从左到右，凑整优先",tipAddP:"先加高位再进位，别从个位算起；接近整百的数先补到整百再减差。",tipAddB:"先补到整百再减差",
 tipSubT:"分段相减，借位变补数",tipSubP:"把减数拆成整百 + 零头；遇到难减的尾数，多减整十再补回差值。",tipSubB:"多减整十再补回差值",
 tipDivT:"乘法反推",tipDivP:"整除除法全部来自 11–19 的乘法，把下面的口诀表背熟就能秒答。",tipDivB:"把下面的口诀表背熟就能秒答",
 kGroups:"完美组",kMiss:"断连",sumAgain:"🔁 再来一次",sumBack:"返回",
 sumTime:"⏰ 时间到 · 挑战结束",sumQuit:"🫡 提前收工",
 sum0:"🌱 连击还没破零？热身而已，下一局加油！",
 sum1:"🎉 连击破零！手感来了，继续冲！",
 sum3:"🔥 火力全开，计算器看了都点赞！",
 sum5:"🏆 神级发挥，人形计算器认证！",
 sum9:"👑 登神！这就是最强大脑吗？",newRec:"🎊 新纪录！",
 footLocal:"BrainBoost · 纯本地运行",footKeys:"1 / 2 / 3 键抢答 · Esc 结束",
  footKeysMem:"键盘输入 · 退格修改 · Enter 提交 · Esc 结束",
 resetAll:"重置全部数据",resetArm:"确认重置？不可恢复",
 toastRedoDone:"错题重练完成，全部清零",toastRedoStart:n=>`错题重练 · ${n} 题`,
 toastCleared:"自定义题库已清空",toastReset:"历史记录已清空 🧹",
 toastPaused:"已暂停 · 回来点击继续",toastEmptyCustom:"题库是空的，先加几道自定义题",
 toastFree:(n,c,all)=>`本次练习 ${n} 题 · 答对 ${c} ${all&&n>0?"🔥 全对！":"💪 保持手感"}`,
 comboBroken:l=>l>0?`×${l} 连击断了`:"差一点",
 ctaA:(d,s)=>`点击开始<br>${d} 秒/题 · 最后 ${s} 秒出选项`,ctaB:(d,s)=>`${d} 秒/题 · 最后 ${s} 秒出选项`,ctaMem:(d,r)=>`展示 ${d} 秒 · 填空 ${r} 秒`,
 ctaRun:min=>`${min} 分钟 Combo 挑战`,
 recCombo:n=>`🏆 本难度最佳 Combo ×${n}`,recComboNone:"连续答对 · 错即归零",
 recStreak:n=>`🏆 历史最高连击 ×${n}`,recFree:"无压力热身 · 随时可结束",
 lvName:l=>({easy:"轻松",medium:"进阶",hard:"困难"}[l]||l),
 posterSlogan:"每天 5 分钟 · 练出反应速度",
 postCard:"📸 发布到小红书",saveCard:"💾 保存成绩卡",
 postTitle:n=>`我达成了 ×${n} 连续答对！`,
 postContent:(c,s)=>`刚在 BrainBoost 心算竞技场完成挑战：答对 ${c} 题、完美组 ${s} 组。速算 + 记忆双模式，每天 5 分钟练出反应速度。你也来试试？`,
 savedAlbum:"已保存到相册 ✅",longpressSave:"长按上方图片可保存",longpressHint:"长按图片保存到相册，或点下方按钮发布",
 postInvoked:"已唤起发布，记得带话题 #心算挑战",postOutside:"当前环境不支持直接发布，可长按图片保存后发布",
},
en:{
 title:"BrainBoost · Mental Math",langOther:"中",
 kCorrect:"Correct",kStreak:"Streak",kAcc:"Accuracy",
 tabTrain:"Train",tabWrong:"Wrong",tabCustom:"Custom",tabTips:"How-to",
 pFree:"Free practice",pCombo:"🏁 Combo run",pEasy:"🙂 Easy 10s",pMed:"⚡ Medium 7s",pHard:"🔥 Hard 5s",
 pEasyMem:"🙂 Easy",pMedMem:"⚡ Medium",pHardMem:"🔥 Hard",
 pMix:"🔀 Mixed",pMath:"123 Math",pMem:"ABC Memory",
 pCap5:"⚡ Quick 5min",pCap10:"🔥 Standard 10min",pCap15:"🏆 Endurance 15min",
 lvEasy:"Easy",lvMed:"Medium",lvHard:"Hard",
 qMul:"Multiply · 11–19",qAdd:"Add · 3-digit",qSub:"Subtract · 3-digit",qDiv:"Divide · exact",
 qMem:n=>`Memory · ${n} chars`,qRedo:"Redo wrong",qCustom:"Custom",qtypeGo:q=>`${q} · GO`,
 stateRemember:"Memorize it · tap to fill blanks",stateFill:"Fill in!",stateGo:"GO!",
 qStart:"Go!",qComboStart:"Go!",pauseMsg:"Paused · tap to resume",
 stopEnd:"END ESC",memSubmit:"Submit ⏎",
 wrongTitle:"Wrong Answers",wrongDesc:"Missed or timed-out questions land here. Nail them in redo mode and they clear automatically.",
 btnRedo:"Redo wrong",btnClear:"Clear",sureQ:"Sure?",
 emptyWrongT:"Nothing here yet",emptyWrongD:"Missed or timed-out questions land here",
 timeout:"Timeout",wrongAns:"Answer",
 customTitle:"Custom Questions",customDesc:"Add your own questions to the pool: + − × ÷. Division must be exact. Optional expected answer gets verified.",
 fExpr:"Question · e.g. 17×13 / 356+488 / 238÷14",fExpect:"Expected answer (optional, verified)",btnAdd:"Add",
 switchOnly:"Practice custom questions only",btnClearCustom:"Clear all",
 emptyCustomT:"No custom questions yet",emptyCustomD:"Add one, e.g. 156÷12",
 msgFormat:"Bad format: try 17×13, 356+488, 823-456 or 238÷14 (* x ÷ / all work)",
 msgDiv0:"Division by zero",
 msgDiv:(a,b,v)=>`Not evenly divisible: ${a}÷${b} = ${v}. Pick one that divides exactly.`,
 msgNeg:v=>`Negative result (${v}). Keep minuend ≥ subtrahend.`,
 msgBig:"Result too large (>99999). Use smaller numbers.",
 msgWrongExpect:(a,op,b,ans,exp)=>`Expected answer is wrong: ${a} ${op} ${b} = ${ans}, not ${exp}.`,
 msgUse:ans=>`Use ${ans} instead`,msgDup:"Already in the pool",
 msgAdded:(t2,ans)=>`Added: ${t2} = ${ans}`,
 tipsTitle:"Mental Math Tricks",tipsDesc:"The core of 11–19× is splitting into (10+a). Beyond that: work left-to-right and round to friendly numbers.",
 tagMul:"MULTIPLY",tagAdd:"ADD",tagSub:"SUBTRACT",tagDiv:"DIVIDE",eg:"e.g.",
 tipMulT:"Any two numbers from 11–19",
 tipMulP:"Take (10+a+b)×10 as the base and add a×b. A single-digit a×b becomes the last two digits (pad with 0).",
 tipAddT:"Left to right, round first",tipAddP:"Add hundreds before units. For numbers near 100, round up first then subtract the difference.",tipAddB:"round up first, then subtract",
 tipSubT:"Chunk it, use complements",tipSubP:"Split the subtrahend into hundreds + tail. If the tail is hard, subtract 10 too many and add the difference back.",tipSubB:"subtract 10 too many, add it back",
 tipDivT:"Reverse multiplication",tipDivP:"Exact division here is just 11–19 products in reverse. Know the table below and you answer instantly.",tipDivB:"know the table below by heart",
 kGroups:"Best streak",kMiss:"Broken",sumAgain:"🔁 Run it again",sumBack:"Back",
 sumTime:"⏰ Time's up · run over",sumQuit:"🫡 Ended early",
 sum0:"🌱 No streak yet? Just warming up — next run breaks zero!",
 sum1:"🎉 First streak broken! You're warming up — keep going!",
 sum3:"🔥 Full throttle. Calculators applaud!",
 sum5:"🏆 Legendary form. Human calculator certified!",
 sum9:"👑 Ascended! Brain or supercomputer?",newRec:"🎊 New record!",
 footLocal:"BrainBoost · runs 100% locally",footKeys:"Keys 1 / 2 / 3 answer · Esc ends",
  footKeysMem:"Type to fill · Backspace edit · Enter submit · Esc end",
 resetAll:"Reset all data",resetArm:"Sure? Cannot be undone",
 toastRedoDone:"Wrong list cleared — nice work!",toastRedoStart:n=>`Redo wrong · ${n} questions`,
 toastCleared:"Custom questions cleared",toastReset:"History cleared 🧹",
 toastPaused:"Paused · tap to resume",toastEmptyCustom:"Pool is empty — add some custom questions first",
 toastFree:(n,c,all)=>`Session: ${n} done · ${c} correct ${all&&n>0?"🔥 flawless!":"💪 keep it up"}`,
 comboBroken:l=>l>0?`×${l} streak broken`:"So close!",
 ctaA:(d,s)=>`Tap to start<br>${d}s per question · options in last ${s}s`,
 ctaB:(d,s)=>`${d}s per question · options in last ${s}s`,ctaMem:(d,r)=>`Show ${d}s · Fill ${r}s`,
 ctaRun:min=>`${min}-min Combo run`,
 recCombo:n=>`🏆 Best Combo ×${n} at this level`,recComboNone:"Consecutive correct · a miss resets",
 recStreak:n=>`🏆 Longest streak ×${n}`,recFree:"Warm-up mode · quit anytime",
 lvName:l=>({easy:"Easy",medium:"Medium",hard:"Hard"}[l]||l),
 posterSlogan:"5 minutes a day · train your reflexes",
 postCard:"📸 Post to RED",saveCard:"💾 Save score card",
 postTitle:n=>`I chained a ×${n} mental-math Combo!`,
 postContent:(c,s)=>`Just finished a BrainBoost challenge: ${c} correct, ${s} perfect sets. Math + memory drills, 5 minutes a day. Give it a try!`,
 savedAlbum:"Saved to album ✅",longpressSave:"Long-press the image above to save",longpressHint:"Long-press the image to save, or post with the button",
 postInvoked:"Publish sheet opened — add #MentalMath if you like",postOutside:"Direct posting not supported here — long-press the image to save it",
}};
const t=(key,...args)=>{
  const d=I18N[DB.lang]||I18N.zh,v=d[key]??I18N.zh[key];
  return typeof v==="function"?v(...args):(v??key);
};
function applyI18n(){
  document.title=t("title");
  document.querySelectorAll("[data-i18n]").forEach(el=>el.textContent=t(el.dataset.i18n));
  $("langBtn").textContent=t("langOther");
  if(!S.round&&S.view==="train")toIdle(); // 切语言时刷新待机题面
  renderSetup();renderStats();renderWrong();renderCustom();renderMute();
}
const qs=new URLSearchParams(location.search);
const FAST=qs.has("fast");                 // 测试用 ?fast 缩短节奏
const capOverride=qs.has("cap")?parseFloat(qs.get("cap")):null; // 测试用秒数覆盖
const capSec=()=>capOverride??S.capMin*60;
const LETTERS="ABCDEFGHJKMNPQRTUVWY"; // 剔除易混淆的 I L O S Z
const LEVELS={
  easy:{nk:"lvEasy",emoji:"🙂",dur:10,show:3},
  medium:{nk:"lvMed",emoji:"⚡",dur:7,show:3},
  hard:{nk:"lvHard",emoji:"🔥",dur:5,show:2},
};
const LV=()=>FAST?{dur:4,show:3.5,name:"TEST",emoji:"🧪"}:(l=>({...l,name:t(l.nk)}))(LEVELS[S.level]);
function roundTiming(q){ // 记忆题：纯数字0.7s/位，混合+20%；速算按难度档
  if(q.type==="mem"){
    if(FAST)return{dur:2,show:0,recall:3};
    const base={easy:{dur:6,recall:12},medium:{dur:7,recall:10},hard:{dur:8,recall:8}}[S.level];
    const dur=q.allDigit?base.dur:Math.round(base.dur*1.2);
    return{dur,show:0,recall:base.recall};
  }
  const lv=LV();return{dur:lv.dur,show:lv.show,recall:0};
}
const FB=FAST?{norm:.35,party:.6,brk:.5}:{norm:1.5,party:2.4,brk:2}; // 判分后停留秒数
const PRAISE={
  zh:[{e:"🎉",t:"首个 Combo 到手！"},{e:"🔥",t:"手感烫起来了"},{e:"⚡",t:"大脑超频中"},
      {e:"🚀",t:"根本停不下来"},{e:"🏆",t:"人形计算器实锤！"},{e:"👑",t:"已封神，凡人退散"}],
  en:[{e:"🎉",t:"First Combo locked in!"},{e:"🔥",t:"You're on fire!"},{e:"⚡",t:"Brain overclocking"},
      {e:"🚀",t:"Unstoppable!"},{e:"🏆",t:"Human calculator certified!"},{e:"👑",t:"Ascended. Bow down."}],
};
const BREAKS={
  zh:[["💔","深呼吸，下一组从头再来 💪"],["😅","手滑一下，问题不大，再来！"],
      ["🌱","摔跤也是训练的一部分 💪"],["🧘","稳住，我们能赢 💪"]],
  en:[["💔","Breathe. Next set starts fresh 💪"],["😅","Slipped once — no biggie, go again!"],
      ["🌱","Falling down is part of training 💪"],["🧘","Stay calm, you've got this 💪"]],
};

/* ================= 出题 ================= */
function genQuestion(){
  const r=Math.random();
  if(r<0.4){ // 乘法 11–19
    const a=rnd(11,19),b=rnd(11,19);
    return {type:"mul",text:`${a} × ${b}`,ans:a*b,a,b,label:t("qMul")};
  }
  if(r<0.6){ // 加法 三位数
    const a=rnd(100,999),b=rnd(100,999);
    return {type:"add",text:`${a} + ${b}`,ans:a+b,a,b,label:t("qAdd")};
  }
  if(r<0.8){ // 减法 三位数，结果保证 ≥ 20
    let a=rnd(100,999),b=rnd(100,999),tries=0;
    while(Math.abs(a-b)<20&&tries++<50){a=rnd(100,999);b=rnd(100,999)}
    if(a<b)[a,b]=[b,a];
    return {type:"sub",text:`${a} − ${b}`,ans:a-b,a,b,label:t("qSub")};
  }
  // 除法：乘法反推
  const a=rnd(11,19),b=rnd(11,19);
  const dv=Math.random()<0.5?a:b, qt=a*b/dv;
  return {type:"div",text:`${a*b} ÷ ${dv}`,ans:qt,divisor:dv,b:qt,label:t("qDiv")};
}

/* 干扰项：位数一致 + 至少一个与正确答案个位相同 */
function buildOptions(q){
  const ans=q.ans,L=String(ans).length,unit=ans%10;
  const cand=[];
  const add=n=>{if(Number.isInteger(n)&&n>0&&n!==ans&&String(n).length===L&&!cand.includes(n))cand.push(n)};
  if(q.type==="mul"){ // 常见错：乘错邻数、漏加 a×b 项
    add(q.a*(q.b+1));add(q.a*(q.b-1));add((q.a+1)*q.b);add((q.a-1)*q.b);
    add(ans-q.a);add(ans-q.b);
  }else if(q.type==="div"){ // 常见错：商±1、误选除数
    add(q.b+1);add(q.b-1);add(q.divisor);
  }else if(q.type==="add"){ // 常见错：进位错
    add(ans-100);add(ans+100);add(ans-10);add(ans+10);add(ans-1);add(ans+1);
  }else if(q.type==="sub"){ // 常见错：借位错
    add(ans+100);add(ans-100);add(ans+10);add(ans-10);add(ans+1);add(ans-1);
  }
  [10,-10,100,-100,20,-20,1,-1,2,-2,200,-200,30,-30].forEach(d=>add(ans+d));
  const s=String(ans); // 数字换位
  for(let i=0;i<s.length-1;i++){const t=s.slice(0,i)+s[i+1]+s[i]+s.slice(i+2);if(t[0]!=="0")add(+t)}
  const sameUnit=shuffle(cand.filter(n=>n%10===unit));
  const rest=cand.filter(n=>n%10!==unit); // 保持类型错优先的插入顺序
  let d1=sameUnit[0];
  let d2=rest[0]||sameUnit[1];
  if(d2==null){for(let k=1;k<=300&&d2==null;k++){const n=ans+k;if(n>0&&String(n).length===L&&n!==d1)d2=n}}
  return shuffle(d2==null?[ans,d1]:[ans,d1,d2].filter(x=>x!=null));
}

/* 记忆串：数字+大写字母，纯数字 8/10/12 位，混合减 2 位，50% 纯数字 */
/* 挖空位：纯数字 40%，混合 32%（首尾保留做锚点） */
function genBlanks(len,allDigit){
  const mid=[];for(let i=1;i<len-1;i++)mid.push(i);
  const ratio=allDigit?0.4:0.32; // 纯数字挖40%，混合挖32%
  const n=Math.max(2,Math.min(mid.length,Math.round(len*ratio)));
  return shuffle(mid).slice(0,n).sort((a,b)=>a-b);
}
function genMem(){
  const baseLen={easy:8,medium:10,hard:12}[S.level]; // 纯数字基础长度
  const allDigit=Math.random()<0.5; // 50%纯数字，50%字母混合
  const len=allDigit?baseLen:baseLen-2; // 混合难度高，减2位
  let txt="";
  for(let i=0;i<len;i++){
    if(allDigit||Math.random()<0.5)txt+=rnd(0,9);
    else txt+=LETTERS[rnd(0,LETTERS.length-1)];
  }
  return {type:"mem",text:txt,ans:txt,blanks:genBlanks(len,allDigit),label:t("qMem",len),allDigit};
}

/* ================= 音效（WebAudio，无素材） ================= */
let AC=null;
function ac(){
  if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){return null}}
  if(AC.state==="suspended")AC.resume();
  return AC;
}
function tone(f,t0,dur,vol,type){
  if(DB.mute)return;
  const a=ac();if(!a)return;
  const o=a.createOscillator(),g=a.createGain();
  o.type=type||"sine";o.frequency.value=f;
  const t=a.currentTime+t0;
  g.gain.setValueAtTime(vol,t);
  g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
  o.connect(g).connect(a.destination);
  o.start(t);o.stop(t+dur+0.02);
}
const sTick=u=>tone(u?1250:850,0,0.05,u?0.09:0.045,"square"); // 秒针 tick
const sCue=()=>{tone(660,0,0.07,0.07);tone(880,0.09,0.09,0.07)}; // 进入抢答/填空
const sGood=()=>{tone(660,0,0.08,0.08);tone(990,0.09,0.12,0.08)};
const sBad=()=>tone(196,0,0.18,0.09,"sawtooth");
const sCombo=()=>[523,659,784,1047].forEach((f,i)=>tone(f,i*0.09,0.12,0.08));

/* ================= 状态 ================= */
const S={view:"train",mode:DB.lastMode==="combo"?"combo":"free",
         source:"normal",queue:[],round:null,streak:0,lastText:"",raf:0,
         level:LEVELS[DB.lastLevel]?DB.lastLevel:"easy",run:null,free0:null,
         capMin:[5,10,15].includes(DB.lastCap)?DB.lastCap:10,
         mix:["all","math","mem"].includes(DB.lastMix)?DB.lastMix:"all",
         lang:DB.lang==="en"?"en":"zh"};
const RING_C=295.3;
const stage=$("stage"),qEl=$("question"),typeEl=$("qtype"),chipEl=$("timerchip"),
      stateEl=$("stateline"),optsEl=$("options"),ctaEl=$("startcta"),
      ringEl=$("ring"),progEl=$("ringprog");

function ringSet(frac,urgent){
  progEl.style.strokeDashoffset=RING_C*(1-Math.max(0,Math.min(1,frac)));
  ringEl.classList.toggle("urgent",!!urgent);
}
function toast(msg){
  const t=$("toast");t.textContent=msg;t.classList.add("show");
  clearTimeout(toast._t);toast._t=setTimeout(()=>t.classList.remove("show"),2400);
}
function renderStats(){
  $("stCorrect").textContent=DB.stats.correct;
  $("stStreak").textContent=S.streak>=2?"×"+S.streak:"—";
  $("stAcc").textContent=DB.stats.total?Math.round(DB.stats.correct/DB.stats.total*100)+"%":"—";
  $("wrongCount").textContent=DB.wrong.length?" "+DB.wrong.length:"";
  $("customCount").textContent=DB.custom.length?" "+DB.custom.length:"";
}

/* ---------- 模式 / 难度 / Combo ---------- */
function renderSetup(){
  if(stage.classList.contains("idle"))qEl.textContent=S.mode==="combo"&&S.source!=="wrongbook"?t("qComboStart"):t("qStart");
  [...$("modePills").children].forEach(b=>b.classList.toggle("on",b.dataset.mode===S.mode));
  const lvMap={easy:["pEasy","pEasyMem"],medium:["pMed","pMedMem"],hard:["pHard","pHardMem"]};
  [...$("levelPills").children].forEach(b=>{
    b.classList.toggle("on",b.dataset.level===S.level);
    b.textContent=t(lvMap[b.dataset.level][S.mix==="math"?0:1]);
  });
  [...$("mixPills").children].forEach(b=>b.classList.toggle("on",b.dataset.mix===S.mix));
  [...$("capPills").children].forEach(b=>b.classList.toggle("on",+b.dataset.cap===S.capMin));
  $("capPills").style.display=S.mode==="combo"?"":"none";
  const lv=LV();
  const memTime={easy:{dur:6,recall:12},medium:{dur:7,recall:10},hard:{dur:8,recall:8}}[S.level];
  let cta;
  if(S.mix==="mem"){
    cta=t("ctaMem",memTime.dur,memTime.recall);
  }else if(S.mix==="all"){
    cta=DB.lang==="en"?"Random questions":"随机出题";
  }else{
    cta=t("ctaB",lv.dur,lv.show);
  }
  if(S.mode==="combo")cta+="<br>"+t("ctaRun",S.capMin);
  $("startcta").innerHTML=cta;
  const rec=DB.records[S.level]||0;
  $("recordline").textContent=S.mode==="combo"
    ?(rec>0?t("recCombo",rec):t("recComboNone"))
    :(DB.stats.bestStreak>0?t("recStreak",DB.stats.bestStreak):t("recFree"));
  const ftm=document.querySelector(".ftm");
  if(ftm)ftm.textContent=S.mix==="mem"?t("footKeysMem"):t("footKeys");
}
function runElapsed(){const r=S.run;return r?(r.elapsedBase+(r.paused?0:performance.now()-r.start))/1000:0}
function renderRunbar(){
  const r=S.run;if(!r)return;
  const lv=LV();
  $("rungroup").textContent=`${lv.emoji} ${lv.name} · 最高 ${r.maxCombo}`;
  $("rundots").innerHTML="";
  $("runcombo").textContent=r.combo>0?`🔥 连击 ×${r.combo}`:"";
  const left=Math.max(0,capSec()-runElapsed()),rt=$("runtime");
  rt.textContent=String(Math.floor(left/60)).padStart(2,"0")+":"+String(Math.floor(left%60)).padStart(2,"0");
  rt.classList.toggle("low",left<=60);
}
let celT=0;
function celebrate(e,t1,t2,sad){
  const c=$("celebrate");
  c.querySelector(".big").textContent=e;
  c.querySelector(".t1").textContent=t1;
  c.querySelector(".t2").textContent=t2||"";
  c.classList.toggle("sad",!!sad);
  c.classList.add("show");
  clearTimeout(celT);
}
function celebrateHide(){clearTimeout(celT);$("celebrate").classList.remove("show")}
function startRun(){
  S.run={combo:0,maxCombo:0,miss:0,start:performance.now(),elapsedBase:0,paused:false,
         total0:DB.stats.total,correct0:DB.stats.correct};
  $("runbar").classList.add("on");
  renderRunbar();
}
function pauseRun(){const r=S.run;if(r&&!r.paused){r.paused=true;r.pauseAt=performance.now()}}
function resumeRun(){const r=S.run;if(r&&r.paused){r.elapsedBase+=performance.now()-r.pauseAt;r.paused=false}}
function sumMessage(c,newRec){
  const k=c===0?"sum0":c<5?"sum1":c<10?"sum3":c<20?"sum5":"sum9";
  return t(k)+(newRec?` <span class="newrec">${t("newRec")}</span>`:"");
}
function endRun(reason){
  const r=S.run;if(!r)return;
  S.run=null;
  const total=DB.stats.total-r.total0,corr=DB.stats.correct-r.correct0;
  const peak=r.maxCombo; // 结算看峰值而不是断连后归零的当前值
  const newRec=peak>(DB.records[S.level]||0);
  if(newRec)DB.records[S.level]=peak;
  save();renderStats();
  $("sumTitle").textContent=reason==="time"?t("sumTime"):t("sumQuit");
  $("sumCombo").innerHTML=`×${peak} <small>COMBO</small>`;
  $("sumGroups").textContent=r.maxCombo;
  $("sumCorrect").textContent=corr;
  $("sumAcc").textContent=(total?Math.round(corr/total*100):0)+"%";
  $("sumMiss").textContent=r.miss;
  $("sumMsg").innerHTML=sumMessage(r.maxCombo,newRec);
  resetStageIdle();
  $("summary").classList.add("on");
  renderSetup();
}
function stopPlay(){
  if(S.round&&!S.round.judged)cancelAnimationFrame(S.raf);
  S.round=null;
  if(S.run)return endRun("quit");
  const n=S.free0?DB.stats.total-S.free0.total:0,c=S.free0?DB.stats.correct-S.free0.correct:0;
  if(n>0)toast(t("toastFree",n,c,c===n));
  S.free0=null;
  toIdle();
}

/* ================= 回合 ================= */
function pickQuestion(){
  if(S.source==="wrongbook"&&S.queue.length){
    const it=S.queue[0];
    return {type:it.type||"math",text:it.text,ans:it.ans,label:"错题重练"};
  }
  if($("customOnly").checked&&DB.custom.length){
    const it=pick(DB.custom);
    return {type:"custom",text:it.text,ans:it.ans,label:"自定义题"};
  }
  if(S.mix==="mem"||(S.mix==="all"&&Math.random()<0.3))return genMem();
  let q,guard=0;
  do{q=genQuestion()}while(q.text===S.lastText&&guard++<20);
  return q;
}
function newRound(){
  if(S.view!=="train"||document.hidden)return toIdle();
  if(S.run&&runElapsed()>=capSec())return endRun("time");
  const q=pickQuestion();
  if(S.source==="wrongbook")S.queue.shift();
  if(q.type==="mem"&&!q.blanks)q.blanks=genBlanks(q.ans.length,q.allDigit!==false); // 错题重练的旧条目
  S.lastText=q.text;
  const T=roundTiming(q);
  S.round={q,options:q.type==="mem"?[]:buildOptions(q),
           start:performance.now(),shown:false,judged:false,
           dur:T.dur,show:T.show,recall:T.recall,inRecall:false,lastSec:null};
  stage.classList.remove("idle");stage.classList.add("playing");
  $("setupbar").classList.add("hidden");
  $("summary").classList.remove("on");
  celebrateHide();
  typeEl.textContent=q.label+(S.run?"":" · "+LV().emoji+LV().name);
  typeEl.classList.remove("warn");
  if(q.type==="mem"){
    qEl.className="mem n"+q.ans.length;
    qEl.innerHTML=[...q.text].map(c=>/[0-9]/.test(c)?`<span class="d">${c}</span>`:`<span class="l">${c}</span>`).join("");
    stateEl.textContent=t("stateRemember");
  }else{
    qEl.className="";
    qEl.innerHTML=q.text.replace(/([+−×÷])/g,'<span class="op">$1</span>');
    stateEl.textContent="";
  }
  stateEl.className="";
  optsEl.innerHTML="";ctaEl.style.display="none";
  ringSet(1,false);
  cancelAnimationFrame(S.raf);
  S.raf=requestAnimationFrame(tick);
}
function tick(now){
  const r=S.round;if(!r||r.judged)return;
  if(S.run&&runElapsed()>=capSec())return endRun("time");
  let remain=r.dur-(now-r.start)/1000;
  if(r.q.type==="mem"&&!r.inRecall&&remain<=0){enterRecall(r);S.raf=requestAnimationFrame(tick);return}
  remain=Math.max(0,remain);
  const urgent=remain<=((r.q.type==="mem"&&r.inRecall)?(FAST?1.5:5):r.show)+0.001;
  ringSet(remain/r.dur,urgent);
  chipEl.textContent=remain.toFixed(1)+"s";
  chipEl.classList.toggle("urgent",urgent);
  typeEl.classList.toggle("warn",urgent);
  const sec=Math.ceil(remain);
  if(sec!==r.lastSec){r.lastSec=sec;sTick(urgent)} // 每秒 tick
  if(S.run)renderRunbar();
  if(urgent&&!r.shown){
    r.shown=true;
    typeEl.textContent=t("qtypeGo",r.q.label);
    stateEl.textContent=t("stateGo");
    stateEl.className="";
    if(!DB.mute)sCue();
    r.options.forEach((n,i)=>{
      const b=document.createElement("button");
      b.className="opt";
      b.style.animationDelay=(i*0.08)+"s";
      b.innerHTML=`<span class="key">${i+1}</span>${n}`;
      b.addEventListener("click",e=>{e.stopPropagation();judge(i)});
      optsEl.appendChild(b);
    });
  }
  if(remain<=0){judge(null);return}
  S.raf=requestAnimationFrame(tick);
}
/* 记忆题：进入填空阶段 */
function enterRecall(r){
  if(r.inRecall)return;
  r.inRecall=true;r.start=performance.now();r.dur=r.recall;r.lastSec=null;r.shown=true;
  const s=r.q.ans,bl=r.q.blanks;
  qEl.innerHTML=[...s].map((c,i)=>bl.includes(i)
    ?`<input class="mblank ${/[0-9]/.test(c)?"hint-d":"hint-l"}" maxlength="1" autocomplete="off" spellcheck="false">`
    :`<span class="${/[0-9]/.test(c)?"d":"l"}">${c}</span>`).join("");
  stateEl.textContent=t("stateFill");stateEl.className="";
  optsEl.innerHTML=`<button class="btn primary" id="memSubmitBtn">${t("memSubmit")}</button>`;
  $("memSubmitBtn").addEventListener("click",e=>{e.stopPropagation();submitMem()});
  const ins=[...qEl.querySelectorAll(".mblank")];
  ins.forEach((inp,k)=>{
    inp.addEventListener("input",()=>{inp.value=inp.value.toUpperCase().slice(0,1);if(inp.value&&ins[k+1])ins[k+1].focus()});
    inp.addEventListener("keydown",e=>{
      if(e.key==="Enter"){e.preventDefault();submitMem();return;}
      if(e.key==="Backspace"&&!inp.value&&ins[k-1]){e.preventDefault();ins[k-1].focus();ins[k-1].value="";return;}
      if(e.key==="ArrowLeft"&&ins[k-1]){e.preventDefault();ins[k-1].focus();return;}
      if(e.key==="ArrowRight"&&ins[k+1]){e.preventDefault();ins[k+1].focus();return;}
    });
  });
  ins[0]&&ins[0].focus();
  if(!DB.mute)sCue();
}
function submitMem(){
  const r=S.round;
  if(!r||r.judged||r.q.type!=="mem"||!r.inRecall)return;
  const q=r.q,ins=[...qEl.querySelectorAll(".mblank")];
  const vals=ins.map(i=>i.value.toUpperCase());
  const correct=vals.every((v,k)=>v===q.ans[q.blanks[k]]);
  finishRound(r,correct,vals.join(""));
  ins.forEach((inp,k)=>{
    inp.disabled=true;const cc=q.ans[q.blanks[k]];
    if(vals[k]===cc){inp.value=cc;inp.classList.add("ok")}
    else{inp.value=cc;inp.classList.add("no")}
  });
}
function revealMem(r,vals){ // 填空答案揭晓
  const q=r.q;
  qEl.querySelectorAll(".mblank").forEach((inp,k)=>{
    const cc=q.ans[q.blanks[k]];inp.disabled=true;
    if(vals&&vals[k]===cc){inp.value=cc;inp.classList.add("ok")}
    else{inp.value=cc;inp.classList.add(vals?"no":"ok")}
  });
}
function judge(idx){
  const r=S.round;if(!r||r.judged)return;
  const btns=[...optsEl.children];
  if(idx!=null&&!btns[idx])return; // 选项未渲染或回合已更替，忽略本次判分
  const q=r.q,chosen=idx==null?null:r.options[idx],correct=chosen===q.ans;
  btns.forEach(b=>b.classList.add("locked"));
  if(correct){
    btns[idx].classList.add("good");
    btns.forEach((b,i)=>{if(i!==idx)b.classList.add("dim")});
  }else{
    if(idx!=null)btns[idx].classList.add("bad");
    btns.forEach((b,i)=>{if(r.options[i]===q.ans){b.classList.remove("dim");b.classList.add("good")}
      else if(i!==idx)b.classList.add("dim")});
  }
  finishRound(r,correct,chosen);
}
function finishRound(r,correct,chosen){
  r.judged=true;cancelAnimationFrame(S.raf);
  const q=r.q;
  DB.stats.total++;
  const run=S.run;
  let fb=FB.norm;
  if(correct){
    DB.stats.correct++;S.streak++;
    DB.stats.bestStreak=Math.max(DB.stats.bestStreak,S.streak);
    stateEl.textContent="✓";stateEl.className="ok";
    const f=document.createElement("div");f.className="float";f.textContent="✓";
    stage.appendChild(f);setTimeout(()=>f.remove(),1000);
    if(S.source==="wrongbook"){
      const i=DB.wrong.findIndex(w=>w.text===q.text);
      if(i>-1)DB.wrong.splice(i,1);
    }
    if(run){
      run.combo++;
      run.maxCombo=Math.max(run.maxCombo,run.combo);
      if(run.combo%5===0){
        const ps=PRAISE[DB.lang]||PRAISE.zh;
        const p=ps[Math.min(Math.floor(run.combo/5),ps.length)-1];
        celebrate(p.e,`连击 ×${run.combo}`,p.t,false);
        if(!DB.mute)sCombo();
        fb=FB.party;
      }
      renderRunbar();
    }
    if(!DB.mute)sGood();
  }else{
    S.streak=0;
    if(q.type==="mem")revealMem(r,chosen==null?null:String(chosen).split(""));
    stateEl.textContent=chosen==null?`${t("timeout")} · ${t("wrongAns")} ${q.ans}`:`✗ ${t("wrongAns")} ${q.ans}`;
    stateEl.className="no";
    const exist=DB.wrong.find(w=>w.text===q.text);
    if(exist){exist.chosen=chosen;exist.ts=Date.now();exist.miss=(exist.miss||1)+1}
    else DB.wrong.unshift({text:q.text,ans:q.ans,chosen,ts:Date.now(),miss:1,type:q.type});
    if(DB.wrong.length>300)DB.wrong.length=300;
    if(run){
      run.miss++;
      const lost=run.combo,had=lost>0||run.gc>0;
      run.gc=0;run.combo=0;
      if(had){const br=BREAKS[DB.lang]||BREAKS.zh;
        const pick=br[Math.floor(Math.random()*br.length)];
        celebrate(pick[0],t("comboBroken",lost),pick[1],true);}
      fb=had?FB.brk:FB.norm;
      renderRunbar();
    }
    if(!DB.mute)sBad();
  }
  save();renderStats();renderWrong();renderCustomCounts();
  S.lastRun = { peak: run ? run.maxCombo : 0, corr: DB.stats.correct - (run ? run.correct0 : 0),
    total: DB.stats.total - (run ? run.total0 : 0), sets: run ? run.sets : 0,
    miss: run ? run.miss : 0, level: S.level };
  const thisRound=r;
  setTimeout(()=>{
    if(S.round!==thisRound)return; // 反馈期内已开新回合（如重练/点击跳过），不得推进
    if(S.source==="wrongbook"&&!S.queue.length){
      toast(t("toastRedoDone"));
      S.source="normal";
      if(S.mode==="combo")return toIdle();
    }
    if(S.run&&runElapsed()>=capSec())return endRun("time");
    if(S.view==="train"&&!document.hidden)newRound();else toIdle();
  },fb*1000);
}
function resetStageIdle(msg){
  cancelAnimationFrame(S.raf);S.round=null;
  stage.classList.add("idle");stage.classList.remove("playing");
  ringEl.classList.add("idlespin");
  ringSet(0,false);
  typeEl.textContent="READY";typeEl.classList.remove("warn");
  qEl.textContent=msg||(S.mode==="combo"&&S.source!=="wrongbook"?t("qComboStart"):t("qStart"));
  chipEl.textContent="";chipEl.classList.remove("urgent");
  stateEl.textContent="";stateEl.className="";
  optsEl.innerHTML="";ctaEl.style.display="";
  celebrateHide();
  $("setupbar").classList.toggle("hidden",!!S.run);
}
function toIdle(msg){
  resetStageIdle(msg);
  $("summary").classList.remove("on");
  renderSetup();
}
function startTrain(){
  if(S.round&&!S.round.judged)return; // 仅进行中的回合挡启动；已判分的残留回合可被替换
  $("summary").classList.remove("on");
  if(S.mode==="combo"&&S.source!=="wrongbook"){
    if(!S.run)startRun();else resumeRun();
  }else if(S.run){S.run=null;$("runbar").classList.remove("on")}
  if(S.mode==="free"&&!S.free0)S.free0={total:DB.stats.total,correct:DB.stats.correct};
  stage.classList.remove("idle");ringEl.classList.remove("idlespin");
  newRound();
}
stage.addEventListener("click",()=>{
  const r=S.round;
  if(!r||r.judged)return startTrain();
  if(r.q.type==="mem"&&!r.inRecall)enterRecall(r); // 记住了？提前进入填空
});

/* 键盘 */
document.addEventListener("keydown",e=>{
  if(e.key==="Escape"){
    if($("summary").classList.contains("on")){$("summary").classList.remove("on");toIdle();return}
    if(S.round||S.run||S.free0)stopPlay();
    return;
  }
  if(S.view!=="train")return;
  if(e.key>="1"&&e.key<="3"){
    const i=+e.key-1,b=optsEl.children[i];
    if(b&&!b.classList.contains("locked")&&b.classList.contains("opt"))judge(i);
  }else if(e.key==="Enter"&&S.round&&!S.round.judged&&S.round.q.type==="mem"&&!S.round.inRecall){
    enterRecall(S.round);
  }else if((e.key===" "||e.key==="Enter")&&(!S.round||S.round.judged)){
    e.preventDefault();startTrain();
  }
});
document.addEventListener("visibilitychange",()=>{
  if(document.hidden&&S.round&&!S.round.judged){
    pauseRun();
    resetStageIdle(t("pauseMsg"));
    toast(t("toastPaused"));
  }
});

/* ================= 标签页 ================= */
$("tabs").addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;
  S.view=b.dataset.view;
  [...$("tabs").children].forEach(x=>x.classList.toggle("on",x===b));
  document.querySelectorAll(".panel").forEach(p=>p.classList.toggle("on",p.id==="view-"+S.view));
  if(S.view!=="train"){
    if(S.round&&!S.round.judged){
      pauseRun();
      resetStageIdle(t("pauseMsg"));
    }
  }
});

/* ================= 错题集 ================= */
function fmtTs(ts){
  const d=new Date(ts);
  return `${d.getMonth()+1}/${d.getDate()} ${String(d.getHours()).padStart(2,"0")}:${String(d.getMinutes()).padStart(2,"0")}`;
}
function renderWrong(){
  const el=$("wrongList");
  if(!DB.wrong.length){
    el.innerHTML=`<div class="empty"><b>${t("emptyWrongT")}</b>${t("emptyWrongD")}</div>`;
    $("btnRepractice").disabled=$("btnClearWrong").disabled=true;
    $("btnClearWrong").textContent=t("btnClear");$("btnClearWrong").classList.remove("danger-armed");
    return;
  }
  $("btnRepractice").disabled=$("btnClearWrong").disabled=false;
  el.innerHTML=DB.wrong.map((w,i)=>`
    <div class="wrong-item">
      <div class="expr">${esc(w.text)}</div>
      <div class="meta">${w.chosen==null?`<span class="no">${t("timeout")}</span>`:`<span class="no">${w.chosen}</span>`} → <span class="ok">${w.ans}</span><br>${fmtTs(w.ts)}${w.miss>1?t("missTimes",w.miss):""}</div>
      <button class="del" data-i="${i}" title="删除">✕</button>
    </div>`).join("");
}
$("wrongList").addEventListener("click",e=>{
  const d=e.target.closest(".del");if(!d)return;
  DB.wrong.splice(+d.dataset.i,1);save();renderWrong();renderStats();
});
$("btnClearWrong").addEventListener("click",e=>{
  const b=e.currentTarget;
  if(!b.classList.contains("danger-armed")){
    b.classList.add("danger-armed");b.textContent=t("sureQ");
    setTimeout(()=>{b.classList.remove("danger-armed");b.textContent=t("btnClear")},3000);
    return;
  }
  DB.wrong=[];save();renderWrong();renderStats();
});
$("btnRepractice").addEventListener("click",()=>{
  if(!DB.wrong.length)return;
  S.run=null;$("runbar").classList.remove("on");
  S.queue=shuffle(DB.wrong.slice());S.source="wrongbook";
  $("tabs").querySelector('[data-view="train"]').click();
  startTrain();
  toast(t("toastRedoStart",S.queue.length));
});

/* ================= 自定义题 ================= */
function parseExpr(str){
  const m=str.replace(/−/g,"-").match(/^\s*(\d{1,4})\s*([+\-x×*÷/])\s*(\d{1,4})\s*$/i);
  if(!m)return null;
  const a=+m[1],b=+m[3];let op=m[2].replace("*","×").replace(/x/i,"×").replace("/","÷");
  return {a,b,op};
}
function compute(a,op,b){
  if(op==="+")return a+b;
  if(op==="-")return a-b;
  if(op==="×")return a*b;
  return a/b;
}
function addCustom(){
  const exprEl=$("customExpr"),expectEl=$("customExpect"),msg=$("customMsg");
  const p=parseExpr(exprEl.value);
  msg.className="";msg.textContent="";
  if(!p){msg.className="err";msg.textContent=t("msgFormat");return}
  const {a,b,op}=p;
  if(op==="÷"&&(b===0||a%b!==0)){
    msg.className="err";
    msg.textContent=b===0?t("msgDiv0"):t("msgDiv",a,b,(a/b).toFixed(2));
    return;
  }
  const ans=compute(a,op,b);
  if(ans<0){msg.className="err";msg.textContent=t("msgNeg",ans);return}
  if(ans>99999){msg.className="err";msg.textContent=t("msgBig");return}
  const expect=expectEl.value.trim();
  if(expect&&+expect!==ans){
    msg.className="warn";
    msg.innerHTML=`${t("msgWrongExpect",a,op,b,ans,esc(expect))}
      <button class="btn" id="btnUseComputed" style="margin-left:8px;padding:4px 12px">${t("msgUse",ans)}</button>`;
    $("btnUseComputed").onclick=()=>commitCustom(a,op,b,ans,exprEl,expectEl,msg);
    return;
  }
  commitCustom(a,op,b,ans,exprEl,expectEl,msg);
}
function commitCustom(a,op,b,ans,exprEl,expectEl,msg){
  const text=`${a} ${op} ${b}`;
  if(DB.custom.some(c=>c.text===text)){msg.className="err";msg.textContent=t("msgDup");return}
  DB.custom.unshift({text,ans,ts:Date.now()});
  if(DB.custom.length>200)DB.custom.length=200;
  save();renderCustom();renderCustomCounts();renderStats();
  exprEl.value="";expectEl.value="";
  msg.className="ok";msg.textContent=t("msgAdded",text,ans);
}
$("btnAddCustom").addEventListener("click",addCustom);
$("customExpr").addEventListener("keydown",e=>{if(e.key==="Enter")addCustom()});
$("customExpect").addEventListener("keydown",e=>{if(e.key==="Enter")addCustom()});
function renderCustom(){
  const el=$("customList");
  $("btnClearCustom").disabled=!DB.custom.length;
  if(!DB.custom.length){
    el.innerHTML=`<div class="empty"><b>${t("emptyCustomT")}</b>${t("emptyCustomD")}</div>`;
    return;
  }
  el.innerHTML=DB.custom.map((c,i)=>`
    <div class="wrong-item">
      <div class="expr">${esc(c.text)}</div>
      <div class="meta"><span class="ok">= ${c.ans}</span><br>${fmtTs(c.ts)}</div>
      <button class="del" data-i="${i}" title="删除">✕</button>
    </div>`).join("");
}
function renderCustomCounts(){
  $("customCount").textContent=DB.custom.length?" "+DB.custom.length:"";
}
$("customList").addEventListener("click",e=>{
  const d=e.target.closest(".del");if(!d)return;
  DB.custom.splice(+d.dataset.i,1);save();renderCustom();renderCustomCounts();
});
$("btnClearCustom").addEventListener("click",e=>{
  const b=e.currentTarget;
  if(!b.classList.contains("danger-armed")){
    b.classList.add("danger-armed");b.textContent=t("sureQ");
    setTimeout(()=>{b.classList.remove("danger-armed");b.textContent=t("btnClearCustom")},3000);
    return;
  }
  DB.custom=[];save();renderCustom();renderCustomCounts();toast(t("toastCleared"));
});
$("btnResetAll").addEventListener("click",e=>{
  const b=e.currentTarget;
  if(!b.classList.contains("armed")){
    b.classList.add("armed");b.textContent=t("resetArm");
    setTimeout(()=>{b.classList.remove("armed");b.textContent=t("resetAll")},4000);
    return;
  }
  if(S.round||S.run)stopPlay(); // 对局中先收工，避免计数错乱
  DB.wrong=[];DB.custom=[];
  DB.stats={total:0,correct:0,bestStreak:0};
  DB.records={easy:0,medium:0,hard:0};
  S.streak=0;S.free0=null;
  save();renderStats();renderWrong();renderCustom();renderCustomCounts();renderSetup();
  toast(t("toastReset"));
});
$("customOnly").addEventListener("change",e=>{
  if(e.target.checked&&!DB.custom.length){
    e.target.checked=false;toast(t("toastEmptyCustom"));
  }
});

/* ================= 口诀表 ================= */
(function(){
  const t=$("multTable");
  let h="<thead><tr><th>×</th>";
  for(let b=11;b<=19;b++)h+=`<th>${b}</th>`;
  h+="</tr></thead><tbody>";
  for(let a=11;a<=19;a++){
    h+=`<tr><th>${a}</th>`;
    for(let b=11;b<=19;b++)h+=`<td>${a*b}</td>`;
    h+="</tr>";
  }
  t.innerHTML=h+"</tbody>";
})();

/* ================= 模式 / 难度 / 结算 交互 ================= */
$("modePills").addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;
  S.mode=b.dataset.mode;
  if(S.mode==="free"&&S.run){S.run=null;$("runbar").classList.remove("on")}
  DB.lastMode=S.mode;save();renderSetup();
});
$("levelPills").addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;
  S.level=b.dataset.level;DB.lastLevel=S.level;save();renderSetup();
});
$("mixPills").addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;
  S.mix=b.dataset.mix;DB.lastMix=S.mix;save();renderSetup();
});
$("capPills").addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;
  S.capMin=+b.dataset.cap;DB.lastCap=S.capMin;save();renderSetup();
  if(S.run)renderRunbar();
});
$("btnAgain").addEventListener("click",()=>startTrain());
$("btnBack").addEventListener("click",()=>toIdle());
$("stopBtn").addEventListener("click",e=>{e.stopPropagation();stopPlay()});
$("muteBtn").addEventListener("click",()=>{DB.mute=!DB.mute;save();renderMute()});
function renderMute(){$("muteBtn").textContent=DB.mute?"🔇":"🔊"}
function applyTheme(){
  document.documentElement.dataset.theme=DB.theme==="light"?"light":"dark";
  $("themeBtn").textContent=DB.theme==="light"?"🌙":"☀️";
}
$("themeBtn").addEventListener("click",()=>{DB.theme=DB.theme==="light"?"dark":"light";save();applyTheme()});
$("langBtn").addEventListener("click",()=>{DB.lang=DB.lang==="en"?"zh":"en";save();applyI18n()});

/* ================= 启动 ================= */
renderStats();renderWrong();renderCustom();renderCustomCounts();
applyTheme();applyI18n();
if(qs.has("autoplay"))startTrain(); // 测试用

/* 测试钩子 */
window.BB={genQuestion,genMem,buildOptions,DB,S,judge,parseExpr,compute,LEVELS,LV,
  capSec,startTrain,startRun,endRun,runElapsed,pauseRun,stopPlay,save,renderStats,
  memFill:str=>{const r=S.round;if(!r||r.q.type!=="mem")return;
    [...qEl.querySelectorAll(".mblank")].forEach((inp,k)=>inp.value=str[r.q.blanks[k]]||"")},
  memSubmit:()=>submitMem(),
  skipMem:()=>{const r=S.round;if(r&&r.q.type==="mem"&&!r.inRecall&&!r.judged)enterRecall(r)},
  optionsOf:()=>S.round?S.round.options:[],answerOf:()=>S.round?S.round.q.ans:null};


/* ================= 小红书容器：成绩卡 / 发布 / 保存 ================= */
S.lastRun = null;
function drawScoreCard() {
  const r = S.lastRun; if (!r) return null;
  const c = document.createElement("canvas"); c.width = 1080; c.height = 1440;
  const x = c.getContext("2d");
  x.fillStyle = "#14110b"; x.fillRect(0, 0, 1080, 1440);
  const g = x.createRadialGradient(540, -100, 0, 540, -100, 900);
  g.addColorStop(0, "rgba(255,150,40,.22)"); g.addColorStop(1, "rgba(0,0,0,0)");
  x.fillStyle = g; x.fillRect(0, 0, 1080, 1440);
  x.strokeStyle = "#37301d"; x.lineWidth = 5;
  x.beginPath(); x.arc(540, 560, 300, 0, Math.PI * 2); x.stroke();
  x.strokeStyle = "#ff6a2b"; x.lineWidth = 14; x.lineCap = "round";
  x.beginPath(); x.arc(540, 560, 300, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (r.peak ? 0.75 : 0.15)); x.stroke();
  x.textAlign = "center";
  x.fillStyle = "#9a8f74"; x.font = "30px 'IBM Plex Mono',monospace";
  x.fillText("C O M B O", 540, 500);
  x.fillStyle = "#ff6a2b"; x.font = "700 190px Georgia,serif";
  x.fillText("×" + r.peak, 540, 660);
  x.fillStyle = "#9a8f74"; x.font = "26px sans-serif";
  const d = new Date();
  x.fillText(t("lvName", r.level) + "    " + (d.getMonth() + 1) + "/" + d.getDate(), 540, 980);
  const cells = [[r.corr, t("kCorrect")], [r.sets, t("kGroups")],
    [(r.total ? Math.round(r.corr / r.total * 100) : 0) + "%", t("kAcc")]];
  cells.forEach(([v, k], i) => {
    const cx = 240 + i * 300;
    x.fillStyle = "#f4eddb"; x.font = "600 64px Georgia,serif"; x.fillText(String(v), cx, 1110);
    x.fillStyle = "#9a8f74"; x.font = "24px sans-serif"; x.fillText(k, cx, 1160);
  });
  x.fillStyle = "#f4eddb"; x.font = "40px 'Songti SC',serif";
  x.fillText(t("posterSlogan"), 540, 1300);
  x.fillStyle = "#6f6650"; x.font = "26px 'IBM Plex Mono',monospace";
  x.fillText("Brain·Boost", 540, 1360);
  return c.toDataURL("image/png");
}
function xhsAPI() { return (window.xhs && window.xhs.miniTool) || null; }
function showCard(url) { $("cardImg").src = url; $("cardOverlay").classList.add("on"); }
$("btnSaveCard").addEventListener("click", async () => {
  const url = drawScoreCard(); if (!url) return toast(t("noRun"));
  const api = xhsAPI();
  try {
    if (api) { await api.saveImageToPhotosAlbum({ filePath: url }); toast(t("savedAlbum")); return; }
  } catch (e) {}
  showCard(url); toast(t("longpressSave"));
});
$("btnPostCard").addEventListener("click", async () => {
  const url = drawScoreCard(); if (!url) return toast(t("noRun"));
  const r = S.lastRun, api = xhsAPI();
  const title = t("postTitle", r.peak).slice(0, 20);
  const content = t("postContent", r.corr, r.sets);
  try {
    if (api) {
      await api.postNote({ title, content, mediaInfo: { image_resources: [{ url }] } });
      toast(t("postInvoked")); return;
    }
  } catch (e) {}
  showCard(url); toast(t("postOutside"));
});
$("cardClose").addEventListener("click", () => $("cardOverlay").classList.remove("on"));
