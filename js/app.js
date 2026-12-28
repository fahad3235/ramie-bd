"use strict";
const $=id=>document.getElementById(id);
const store={get(k,d){try{const v=JSON.parse(localStorage.getItem("ramie-bd-"+k));return v??d;}catch{return d;}},set(k,v){localStorage.setItem("ramie-bd-"+k,JSON.stringify(v));}};
let lang=store.get("lang","en"), favs=store.get("favs",[]), log=store.get("log",[]), process=store.get("process",[]), best=store.get("best",0);
const T={
 en:{sub:"Offline bilingual guide to ramie (রামি, Boehmeria nivea) for Bangladesh — a very strong, silky bast fibre that is not an established Bangladeshi field crop in verified sources. Every figure is source-labelled; planner bands are estimates, not promises. No live prices, no degumming recipes, no medical claims.",
 tabs:{guide:"Guide",uses:"Uses",plan:"Planner",process:"Process",log:"Log & data",quiz:"Quiz"},
 search:"Search uses… (EN / বাংলা)",all:"All",cats:{textile:"Fabric",blend:"Blends",industrial:"Industrial",garden:"Ornamental"},
 noUses:"No uses match — try another search.",area:"Area",unit:"Unit",spacing:"Spacing",custom:"Custom clumps/ha (30,000–60,000)",cuts:"Cuts per year (2–6)",gumLoss:"Degumming weight loss % (0–40)",price:"Your price (Tk/kg degummed fibre — optional)",calc:"Calculate",
 units:{decimal:"decimal (শতক)",bigha:"bigha (33 decimal)",acre:"acre",hectare:"hectare"},
 spacings:{"0.5x0.5":"0.5×0.5 m (40,000/ha)","0.5x0.4":"0.5×0.4 m (50,000/ha)",custom:"Custom clumps/ha"},
 planErr:"Check the numbers: area positive, density 30,000–60,000/ha, cuts 2–6, gum loss 0–40%, price not negative.",
 ha:"Area (hectares)",clumps:"Clumps needed",dryStem:"Dry stem (t/year, 3.4–4.5 t/ha)",undegummed:"Undegummed fibre (kg/year, estimate)",degummed:"Degummed fibre (kg/year, estimate)",perCut:"Degummed per cut (kg, estimate)",value:"Value at your price (Tk/year)",
 planNote:"Estimates only: dry stem 3.4–4.5 t/ha/year; undegummed fibre scaled proportionally from the reported 4.5 t stem → 1,600 kg/ha/year (so 3.4 t → about 1,209 kg), then your degumming-loss % is applied (reported loss up to ~25%; gum is 20–35% of raw ribbon). Assam guidance separately gives 1,200–1,800 kg/ha/year fibre — shown apart, not averaged. Density band 30,000–60,000/ha follows the cited density study. Value uses only a price you type.",
 degumH:"Degumming mini-calculator",raw:"Raw ribbon (kg)",gumPct:"Gum % (guidance band 20–35; allowed 0–60)",gumKg:"Gum removed (kg)",degummedKg:"Degummed fibre (kg)",
 degumErr:"Check the numbers: raw ribbon positive, gum 0–60%. Arithmetic only — degumming itself is a professional alkaline process.",
 blendH:"Blend calculator",blendTotal:"Total blend (kg)",blendPct:"Ramie % (0–100)",ramieKg:"Ramie needed (kg)",otherKg:"Other fibre needed (kg)",
 blendErr:"Check the numbers: total positive, ramie 0–100%.",
 processNote:"Checklist is saved on this device only. Degumming is a professional alkaline process (PPE and effluent handling at the mill); retting does not remove ramie gum, and no home recipe is given here.",
 logDate:"Date",logKind:"Kind",logKg:"Amount (kg)",logNote:"Note (optional)",add:"Add entry",
 kinds:{plant:"Plant (rhizomes/cuttings)",cut:"Cut / harvest stalks",decorticate:"Decorticate (bark ribbon)",degum:"Degum (fibre out)",sell:"Sell"},
 logErr:"Entry rejected: pick a valid past date and a positive amount. Future dates are not allowed.",
 noLog:"No entries yet — add your first planting, cut, decortication, degumming or sale above.",del:"Delete",totals:"Totals by kind (kg)",
 data:"Your data (JSON)",dataH:"Export / import / erase",export:"Export JSON",import:"Import JSON",eraseLabel:"Type DELETE to erase everything",erase:"Erase all data",
 dataErr:"Import rejected: paste a valid ramie-bd export. Nothing was changed.",imported:"Imported. Your log, favourites, checklist and quiz best were replaced.",
 quizBest:"Best score",quizOf:"of",quizDone:"Quiz complete — score",quizAgain:"Play again",footer:"Ramie BD · Factory run #770 · Works fully offline; your log never leaves this device. Sources are named on every fact card."},
 bn:{sub:"বাংলাদেশের জন্য রামি (Boehmeria nivea) নিয়ে অফলাইন দ্বিভাষিক গাইড — খুব শক্ত, রেশমি বাকল-আঁশ, যা যাচাইকৃত সূত্রে বাংলাদেশের প্রতিষ্ঠিত মাঠ-ফসল নয়। প্রতিটি হিসাব সূত্রসহ লেবেল করা; প্ল্যানারের ব্যান্ড অনুমান, প্রতিশ্রুতি নয়। লাইভ দাম নেই, ডিগামিং রেসিপি নেই, চিকিৎসা দাবি নেই।",
 tabs:{guide:"গাইড",uses:"ব্যবহার",plan:"প্ল্যানার",process:"প্রক্রিয়া",log:"লগ ও ডেটা",quiz:"কুইজ"},
 search:"ব্যবহার খুঁজুন… (EN / বাংলা)",all:"সব",cats:{textile:"কাপড়",blend:"মিশ্রণ",industrial:"শিল্প",garden:"শোভাবর্ধক"},
 noUses:"কোনো ব্যবহার মেলেনি — অন্য শব্দে খুঁজুন।",area:"জমির পরিমাণ",unit:"একক",spacing:"দূরত্ব",custom:"নিজস্ব ঝাড়/হেক্টর (৩০,০০০–৬০,০০০)",cuts:"বছরে কাটা (২–৬)",gumLoss:"ডিগামিংয়ে ওজন হ্রাস % (০–৪০)",price:"আপনার দাম (টাকা/কেজি ডিগামড আঁশ — ঐচ্ছিক)",calc:"হিসাব করুন",
 units:{decimal:"শতক (decimal)",bigha:"বিঘা (৩৩ শতক)",acre:"একর",hectare:"হেক্টর"},
 spacings:{"0.5x0.5":"০.৫×০.৫ মিটার (৪০,০০০/হেক্টর)","0.5x0.4":"০.৫×০.৪ মিটার (৫০,০০০/হেক্টর)",custom:"নিজস্ব ঝাড়/হেক্টর"},
 planErr:"সংখ্যাগুলো দেখুন: জমি ধনাত্মক, ঘনত্ব ৩০,০০০–৬০,০০০/হেক্টর, কাটা ২–৬, গাম হ্রাস ০–৪০%, দাম ঋণাত্মক নয়।",
 ha:"জমি (হেক্টর)",clumps:"ঝাড় লাগবে",dryStem:"শুকনো কাণ্ড (টন/বছর, ৩.৪–৪.৫ টন/হেক্টর)",undegummed:"অ-ডিগামড আঁশ (কেজি/বছর, অনুমান)",degummed:"ডিগামড আঁশ (কেজি/বছর, অনুমান)",perCut:"প্রতি কাটায় ডিগামড (কেজি, অনুমান)",value:"আপনার দামে মূল্য (টাকা/বছর)",
 planNote:"শুধু অনুমান: শুকনো কাণ্ড বছরে ৩.৪–৪.৫ টন/হেক্টর; অ-ডিগামড আঁশ জানানো ৪.৫ টন কাণ্ড → বছরে ১,৬০০ কেজি/হেক্টর থেকে আনুপাতিকভাবে (তাই ৩.৪ টন → প্রায় ১,২০৯ কেজি), তারপর আপনার ডিগামিং-হ্রাস % বসানো হয় (জানানো হ্রাস সর্বোচ্চ ~২৫%; কাঁচা ফিতার ২০–৩৫% গাম)। আসাম নির্দেশনায় আলাদাভাবে বছরে ১,২০০–১,৮০০ কেজি/হেক্টর আঁশ — আলাদা দেখানো, গড় নয়। ঘনত্বের ব্যান্ড ৩০,০০০–৬০,০০০/হেক্টর উদ্ধৃত ঘনত্ব-গবেষণা অনুযায়ী। মূল্যে শুধু আপনার দেওয়া দাম।",
 degumH:"ডিগামিং ছোট ক্যালকুলেটর",raw:"কাঁচা ফিতা (কেজি)",gumPct:"গাম % (নির্দেশনা ব্যান্ড ২০–৩৫; চলবে ০–৬০)",gumKg:"গাম সরবে (কেজি)",degummedKg:"ডিগামড আঁশ (কেজি)",
 degumErr:"সংখ্যাগুলো দেখুন: কাঁচা ফিতা ধনাত্মক, গাম ০–৬০%। শুধু অঙ্ক — ডিগামিং নিজে পেশাদার ক্ষারীয় প্রক্রিয়া।",
 blendH:"ব্লেন্ড ক্যালকুলেটর",blendTotal:"মোট মিশ্রণ (কেজি)",blendPct:"রামি % (০–১০০)",ramieKg:"রামি লাগবে (কেজি)",otherKg:"অন্য আঁশ লাগবে (কেজি)",
 blendErr:"সংখ্যাগুলো দেখুন: মোট ধনাত্মক, রামি ০–১০০%।",
 processNote:"চেকলিস্ট শুধু এই ডিভাইসে সংরক্ষিত। ডিগামিং পেশাদার ক্ষারীয় প্রক্রিয়া (মিলে PPE ও বর্জ্য-পানি ব্যবস্থাপনা); পচালে রামির গাম ওঠে না, আর এখানে ঘরের রেসিপি দেওয়া হয় না।",
 logDate:"তারিখ",logKind:"ধরন",logKg:"পরিমাণ (কেজি)",logNote:"নোট (ঐচ্ছিক)",add:"যোগ করুন",
 kinds:{plant:"রোপণ (রাইজোম/কাটিং)",cut:"কাটা / কাণ্ড সংগ্রহ",decorticate:"বাকল ছাড়ানো (ফিতা)",degum:"ডিগামিং (আঁশ বের)",sell:"বিক্রি"},
 logErr:"যোগ হয়নি: সঠিক অতীত তারিখ ও ধনাত্মক পরিমাণ দিন। ভবিষ্যতের তারিখ চলবে না।",
 noLog:"এখনো কোনো এন্ট্রি নেই — উপরে প্রথম রোপণ, কাটা, বাকল ছাড়ানো, ডিগামিং বা বিক্রি যোগ করুন।",del:"মুছুন",totals:"ধরন অনুযায়ী মোট (কেজি)",
 data:"আপনার ডেটা (JSON)",dataH:"এক্সপোর্ট / ইমপোর্ট / মুছুন",export:"JSON এক্সপোর্ট",import:"JSON ইমপোর্ট",eraseLabel:"সব মুছতে DELETE লিখুন",erase:"সব ডেটা মুছুন",
 dataErr:"ইমপোর্ট হয়নি: সঠিক ramie-bd এক্সপোর্ট বসান। কিছুই বদলায়নি।",imported:"ইমপোর্ট হয়েছে। লগ, পছন্দ, চেকলিস্ট ও কুইজের সেরা স্কোর বদলে গেছে।",
 quizBest:"সেরা স্কোর",quizOf:"/",quizDone:"কুইজ শেষ — স্কোর",quizAgain:"আবার খেলুন",footer:"Ramie BD · Factory run #770 · সম্পূর্ণ অফলাইনে চলে; আপনার লগ এই ডিভাইস ছাড়ে না। প্রতিটি তথ্য কার্ডে সূত্রের নাম আছে।"}
};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const t=()=>T[lang];
let activeTab="guide", quizIdx=0, quizScore=0, quizAnswered=false;
function renderTabs(){$("tabs").innerHTML=Object.keys(t().tabs).map(k=>`<button type="button" role="tab" data-tab="${k}" aria-selected="${k===activeTab}">${t().tabs[k]}</button>`).join("");
 document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{activeTab=b.dataset.tab;render();});}
function renderFacts(){$("facts").innerHTML=FACTS.map(f=>`<article class="card"><h3><span class="icon">${f.icon}</span> ${esc(f[lang].t)}</h3><p>${esc(f[lang].b)}</p><p class="src">${esc(f[lang].s)}</p></article>`).join("");}
function renderUses(){const q=$("useSearch").value.trim().toLowerCase(),cat=$("useCat").value;
 const list=USES.filter(u=>(cat==="all"||u.cat===cat)&&(!q||(u.en.t+" "+u.en.b+" "+u.bn.t+" "+u.bn.b).toLowerCase().includes(q)));
 $("uses").innerHTML=list.map(u=>`<article class="card"><button class="fav" data-fav="${u.id}" aria-label="favourite">${favs.includes(u.id)?"★":"☆"}</button><span class="tag">${t().cats[u.cat]}</span><h3><span class="icon">${u.icon}</span> ${esc(u[lang].t)}</h3><p>${esc(u[lang].b)}</p></article>`).join("");
 $("useEmpty").hidden=list.length>0;$("useEmpty").textContent=t().noUses;
 document.querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{const id=b.dataset.fav;favs=favs.includes(id)?favs.filter(x=>x!==id):[...favs,id];store.set("favs",favs);renderUses();});}
function row(label,val){return `<tr><td>${label}</td><td>${val}</td></tr>`;}
function range(a,dec=1){return fmt(a[0],lang,dec)+"–"+fmt(a[1],lang,dec);}
function doPlan(ev){ev.preventDefault();$("planErr").textContent="";
 try{const price=$("price").value===""?null:Number($("price").value);
  const density=$("spacing").value==="custom"?Number($("customClumps").value):SPACINGS[$("spacing").value];
  const r=plan(Number($("area").value),$("unit").value,density,Number($("cuts").value),Number($("gumLoss").value),price);
  let h="<table>"+row(t().ha,fmt(r.ha,lang,3))+row(t().clumps,fmt(r.clumps,lang,0))
   +row(t().dryStem,range(r.dryStemT))+row(t().undegummed,range(r.undegummedKg,0))
   +row(t().degummed,range(r.degummedKg,0))+row(t().perCut,range(r.perCutKg,0));
  if(r.value)h+=row(t().value,range(r.value,0));
  $("planOut").innerHTML=h+"</table>";
 }catch(e){$("planErr").textContent=t().planErr;$("planOut").innerHTML="";}}
function doDegum(ev){ev.preventDefault();$("degumErr").textContent="";
 try{const r=degum(Number($("rawKg").value),Number($("gumPct").value));
  $("degumOut").innerHTML="<table>"+row(t().gumKg,fmt(r.gumKg,lang))+row(t().degummedKg,fmt(r.degummedKg,lang))+"</table>";
 }catch(e){$("degumErr").textContent=t().degumErr;$("degumOut").innerHTML="";}}
function doBlend(ev){ev.preventDefault();$("blendErr").textContent="";
 try{const r=blend(Number($("blendTotal").value),Number($("blendPct").value));
  $("blendOut").innerHTML="<table>"+row(t().ramieKg,fmt(r.ramieKg,lang))+row(t().otherKg,fmt(r.otherKg,lang))+"</table>";
 }catch(e){$("blendErr").textContent=t().blendErr;$("blendOut").innerHTML="";}}
function renderProcess(){$("process").innerHTML=PROCESS.map(s=>`<article class="card"><label><input type="checkbox" data-process="${s.id}" ${process.includes(s.id)?"checked":""} style="width:auto"> ${esc(s[lang])}</label></article>`).join("");
 document.querySelectorAll("[data-process]").forEach(c=>c.onchange=()=>{process=c.checked?[...new Set([...process,c.dataset.process])]:process.filter(x=>x!==c.dataset.process);store.set("process",process);});
 $("processNote").textContent=t().processNote;}
function renderLog(){const tot=logTotals(log);
 $("logTotals").innerHTML="<table>"+row(t().totals,"")+LOG_KINDS.map(k=>row(t().kinds[k],fmt(tot[k],lang))).join("")+"</table>";
 $("logEmpty").textContent=log.length?"":t().noLog;$("logEmpty").hidden=log.length>0;
 $("logList").innerHTML=log.map((e,i)=>`<li><span class="grow"><strong>${esc(e.date)}</strong> · ${t().kinds[e.kind]} · ${fmt(e.kg,lang)} kg${e.note?" · "+esc(e.note):""}</span><button class="del" data-del="${i}">${t().del}</button></li>`).join("");
 document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{log.splice(Number(b.dataset.del),1);store.set("log",log);renderLog();});}
function renderQuiz(){const box=$("quiz");
 if(quizIdx>=QUIZ.length){if(quizScore>best){best=quizScore;store.set("best",best);}
  box.innerHTML=`<div class="card"><h3>${t().quizDone}: ${fmt(quizScore,lang,0)} ${t().quizOf} ${fmt(QUIZ.length,lang,0)}</h3><p>${t().quizBest}: ${fmt(best,lang,0)}</p><button class="quizopt" id="quizAgain">${t().quizAgain}</button></div>`;
  $("quizAgain").onclick=()=>{quizIdx=0;quizScore=0;quizAnswered=false;renderQuiz();};return;}
 const q=QUIZ[quizIdx];
 box.innerHTML=`<div class="card"><p class="src">${fmt(quizIdx+1,lang,0)} ${t().quizOf} ${fmt(QUIZ.length,lang,0)} · ${t().quizBest}: ${fmt(best,lang,0)}</p><h3>${esc(q.q[lang])}</h3>`+
  q.opts.map((o,i)=>`<button class="quizopt" data-opt="${i}">${esc(o[lang])}</button>`).join("")+`<p id="quizWhy"></p></div>`;
 document.querySelectorAll("[data-opt]").forEach(b=>b.onclick=()=>{if(quizAnswered)return;quizAnswered=true;const i=Number(b.dataset.opt);
  if(i===q.a)quizScore++;b.classList.add(i===q.a?"right":"wrong");
  document.querySelectorAll("[data-opt]")[q.a].classList.add("right");
  $("quizWhy").textContent=q.why[lang];
  const next=document.createElement("button");next.className="quizopt";next.textContent="→";next.id="quizNext";
  next.onclick=()=>{quizIdx++;quizAnswered=false;renderQuiz();};box.querySelector(".card").appendChild(next);});}
function fillSelect(id,obj,keep){const el=$(id),v=keep?el.value:"";el.innerHTML=Object.keys(obj).map(k=>`<option value="${k}">${obj[k]}</option>`).join("");if(v&&obj[v])el.value=v;}
function render(){document.documentElement.lang=lang;$("subtitle").textContent=t().sub;$("langBtn").textContent=lang==="en"?"বাংলা":"English";
 renderTabs();for(const k of Object.keys(t().tabs))$("tab-"+k).hidden=k!==activeTab;
 renderFacts();
 $("useSearch").placeholder=t().search;fillSelect("useCat",{all:t().all,...t().cats},true);renderUses();
 $("lArea").textContent=t().area;$("lUnit").textContent=t().unit;$("lSpacing").textContent=t().spacing;$("lCustom").textContent=t().custom;$("lCuts").textContent=t().cuts;$("lGumLoss").textContent=t().gumLoss;$("lPrice").textContent=t().price;$("planBtn").textContent=t().calc;
 fillSelect("unit",t().units,true);fillSelect("spacing",t().spacings,true);$("planNote").textContent=t().planNote;
 $("degumH").textContent=t().degumH;$("lRaw").textContent=t().raw;$("lGumPct").textContent=t().gumPct;$("degumBtn").textContent=t().calc;
 $("blendH").textContent=t().blendH;$("lBlendTotal").textContent=t().blendTotal;$("lBlendPct").textContent=t().blendPct;$("blendBtn").textContent=t().calc;
 renderProcess();
 $("lLogDate").textContent=t().logDate;$("lLogKind").textContent=t().logKind;$("lLogKg").textContent=t().logKg;$("lLogNote").textContent=t().logNote;$("logBtn").textContent=t().add;
 fillSelect("logKind",t().kinds,true);renderLog();
 $("dataH").textContent=t().dataH;$("lData").textContent=t().data;$("exportBtn").textContent=t().export;$("importBtn").textContent=t().import;$("lErase").textContent=t().eraseLabel;$("eraseBtn").textContent=t().erase;
 renderQuiz();$("footer").textContent=t().footer;}
$("langBtn").onclick=()=>{lang=lang==="en"?"bn":"en";store.set("lang",lang);render();};
$("useSearch").addEventListener("input",renderUses);$("useCat").addEventListener("change",renderUses);
$("planForm").addEventListener("submit",doPlan);
$("degumForm").addEventListener("submit",doDegum);
$("blendForm").addEventListener("submit",doBlend);
$("logForm").addEventListener("submit",ev=>{ev.preventDefault();$("logErr").textContent="";
 try{const e=validateLog({date:$("logDate").value,kind:$("logKind").value,kg:Number($("logKg").value),note:$("logNote").value},new Date().toISOString().slice(0,10));
  log=[...log,e].sort((a,b)=>a.date<b.date?-1:1);store.set("log",log);renderLog();}
 catch(e){$("logErr").textContent=t().logErr;}});
$("exportBtn").onclick=()=>{$("importText").value=exportData({log,favs,process,best});$("dataErr").textContent="";};
$("importBtn").onclick=()=>{try{const s=importData($("importText").value,new Date().toISOString().slice(0,10));
 log=s.log;favs=s.favs;process=s.process;best=s.best;store.set("log",log);store.set("favs",favs);store.set("process",process);store.set("best",best);
 $("dataErr").textContent=t().imported;render();}catch(e){$("dataErr").textContent=t().dataErr;}};
$("eraseBtn").onclick=()=>{if($("eraseText").value!=="DELETE")return;log=[];favs=[];process=[];best=0;
 store.set("log",log);store.set("favs",favs);store.set("process",process);store.set("best",best);$("eraseText").value="";render();};
render();
