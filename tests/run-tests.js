"use strict";
const c=require("../js/core.js");
let pass=0,fail=0;const ok=(n,v)=>{v?pass++:fail++;console.log(v?"ok":"FAIL",n);};
const near=(a,b,e=0.01)=>Math.abs(a-b)<=e;
ok("9 facts",c.FACTS.length===9);
ok("facts bilingual+sourced",c.FACTS.every(f=>f.en.t&&f.bn.t&&f.en.s&&f.bn.s&&f.en.b.length>80&&f.bn.b.length>40));
ok("fact ids unique",new Set(c.FACTS.map(f=>f.id)).size===9);
ok("8 uses",c.USES.length===8);
ok("uses bilingual",c.USES.every(u=>u.en.t&&u.bn.t&&u.en.b&&u.bn.b));
ok("use cats valid",c.USES.every(u=>["textile","blend","industrial","garden"].includes(u.cat)));
ok("6 process items",c.PROCESS.length===6&&c.PROCESS.every(s=>s.en&&s.bn));
ok("8 quiz",c.QUIZ.length===8);
ok("quiz answers in range",c.QUIZ.every(q=>q.a>=0&&q.a<q.opts.length&&q.opts.length===3&&q.why.en&&q.why.bn));
ok("world fact china 95% 58,100t 2024",c.FACTS[1].en.b.includes("95%")&&c.FACTS[1].en.b.includes("58,100")&&c.FACTS[1].en.b.includes("2024"));
ok("bd fact honest no series",c.FACTS[2].en.b.includes("not an established")&&c.FACTS[2].en.b.includes("no BJRI ramie varieties"));
ok("retting does not degum",c.FACTS[5].en.b.includes("retting does not remove")&&c.FACTS[5].en.b.includes("20–35%"));
ok("yield sources apart",c.FACTS[6].en.b.includes("1,600")&&c.FACTS[6].en.b.includes("1,200–1,800"));
ok("cell length vs jute",c.FACTS[7].en.b.includes("40–250 mm")&&c.FACTS[7].en.b.includes("2–2.5 mm"));
ok("spacing presets",c.SPACINGS["0.5x0.5"]===40000&&c.SPACINGS["0.5x0.4"]===50000);
const p=c.plan(1,"hectare",40000,3,25);
ok("1ha clumps 40,000",p.clumps===40000);
ok("1ha dry stem 3.4-4.5t",p.dryStemT[0]===3.4&&p.dryStemT[1]===4.5);
ok("undegummed proportional 1208.9-1600",near(p.undegummedKg[0],1600*3.4/4.5)&&p.undegummedKg[1]===1600);
ok("degummed at 25% loss 906.7-1200",near(p.degummedKg[0],1600*3.4/4.5*0.75)&&p.degummedKg[1]===1200);
ok("per cut /3",near(p.perCutKg[0],p.degummedKg[0]/3)&&p.perCutKg[1]===400);
ok("no price no value",p.value===undefined);
const pv=c.plan(1,"hectare",40000,3,25,200);
ok("value at user price",near(pv.value[0],p.degummedKg[0]*200)&&pv.value[1]===240000);
ok("33 decimal = 1 bigha ha",near(c.plan(33,"decimal",40000,3,25).ha,33/247.105,1e-9));
ok("bigha unit equals 33 decimal",near(c.plan(1,"bigha",40000,3,25).ha,33/247.105,1e-12));
ok("acre ha",near(c.plan(1,"acre",40000,3,25).ha,100/247.105,1e-9));
ok("0.5x0.4 density clumps",c.plan(1,"hectare",c.SPACINGS["0.5x0.4"],3,25).clumps===50000);
ok("gum loss default 25",c.plan(1,"hectare",40000,3).degummedKg[1]===1200);
ok("gum loss 0 keeps fibre",c.plan(1,"hectare",40000,3,0).degummedKg[1]===1600);
ok("gum loss 40 top 960",c.plan(1,"hectare",40000,3,40).degummedKg[1]===960);
ok("6 cuts per-cut top 200",c.plan(1,"hectare",40000,6,25).perCutKg[1]===200);
for(const [n,fn] of [["area zero",()=>c.plan(0,"hectare",40000,3,25)],["bad unit",()=>c.plan(1,"kanal",40000,3,25)],["density low",()=>c.plan(1,"hectare",29999,3,25)],["density high",()=>c.plan(1,"hectare",60001,3,25)],["cuts 1",()=>c.plan(1,"hectare",40000,1,25)],["cuts 7",()=>c.plan(1,"hectare",40000,7,25)],["cuts fractional",()=>c.plan(1,"hectare",40000,2.5,25)],["gum 41",()=>c.plan(1,"hectare",40000,3,41)],["negative price",()=>c.plan(1,"hectare",40000,3,25,-5)]])
  {let threw=false;try{fn();}catch{threw=true;}ok("plan rejects "+n,threw);}
const d=c.degum(100,25);
ok("degum 100kg 25% = 25/75",d.gumKg===25&&d.degummedKg===75);
ok("degum 200kg 35% = 70/130",c.degum(200,35).gumKg===70&&c.degum(200,35).degummedKg===130);
for(const [n,fn] of [["raw zero",()=>c.degum(0,25)],["gum 61",()=>c.degum(100,61)],["gum negative",()=>c.degum(100,-1)]])
  {let threw=false;try{fn();}catch{threw=true;}ok("degum rejects "+n,threw);}
const bl=c.blend(200,30);
ok("blend 200kg 30% = 60/140",bl.ramieKg===60&&bl.otherKg===140);
ok("blend 0% and 100%",c.blend(50,0).ramieKg===0&&c.blend(50,100).otherKg===0);
for(const [n,fn] of [["total zero",()=>c.blend(0,30)],["pct 101",()=>c.blend(100,101)],["pct negative",()=>c.blend(100,-1)]])
  {let threw=false;try{fn();}catch{threw=true;}ok("blend rejects "+n,threw);}
const today="2026-12-28";
ok("valid log",c.validateLog({date:"2026-12-20",kind:"cut",kg:120},today).kg===120);
for(const [n,e] of [["future",{date:"2099-01-01",kind:"cut",kg:1}],["bad kind",{date:"2026-12-20",kind:"spray",kg:1}],["zero kg",{date:"2026-12-20",kind:"degum",kg:0}],["bad date",{date:"20-12-2026",kind:"sell",kg:1}]])
  {let threw=false;try{c.validateLog(e,today);}catch{threw=true;}ok("log rejects "+n,threw);}
const tot=c.logTotals([{kind:"cut",kg:100},{kind:"cut",kg:50},{kind:"sell",kg:75}]);
ok("log totals",tot.cut===150&&tot.sell===75&&tot.plant===0);
const exp=c.exportData({log:[{date:"2026-12-20",kind:"cut",kg:100,note:""}],favs:["fabric","bogus"],process:["fresh","bogus"],best:6});
ok("export tagged",exp.includes('"app": "ramie-bd"'));
const imp=c.importData(exp,today);
ok("import roundtrip",imp.log.length===1&&imp.best===6);
ok("import filters unknown fav/process",imp.favs.length===1&&imp.process.length===1);
for(const [n,txt] of [["not json","{"],["wrong app",JSON.stringify({app:"sunhemp-bd",log:[]})],["future log",JSON.stringify({app:"ramie-bd",log:[{date:"2099-01-01",kind:"cut",kg:1}]})]])
  {let threw=false;try{c.importData(txt,today);}catch{threw=true;}ok("import rejects "+n,threw);}
ok("fmt en",c.fmt(1234.5,"en")==="1,234.5");
ok("fmt bn digits",c.fmt(1234.5,"bn")==="১,২৩৪.৫");
console.log(`\n${pass}/${pass+fail} unit tests passed`);
process.exit(fail?1:0);
