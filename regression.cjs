// Kør fra projektroden med node regression.cjs
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync(process.argv[2]||'index.html','utf8');
const src=html.split('<script>')[1].split('</script>')[0];
new vm.Script(src);
const empty=()=>{},mock={addEventListener:empty,classList:{add:empty},style:{},dataset:{},getElementById:()=>mock,documentElement:{classList:{add:empty}},querySelector:()=>null,startViewTransition:true};
const ctx={document:mock,window:mock,location:{hash:''},navigator:{},history:{},addEventListener:empty,matchMedia:()=>({matches:false}),console,assert};
vm.runInNewContext(src.slice(0,src.indexOf('rens(); if(S.last'))+ `
let nTests=0;
function reset27(){S=JSON.parse(JSON.stringify(DEF));S.known={};S.est={}}
assert.equal(Object.keys(T).length,16);
for(const id in T){
 for(const variant of ['standard','min','max','kort','enlig']){
 reset27();current=id;
 if(variant==='enlig'){S.voksne=1;S.boern=0;S.loen1=0}
 if(variant==='kort'){shortKeys=fastFields[id].split(' ');for(const k of shortKeys)K()[k]=true;fillGaps(id);assert.equal(missing(id).length,0,id)}
 if(['min','max'].includes(variant))for(const k of needed(id)){if(Number.isFinite(F[k][variant]))S[k]=F[k][variant]}
 const result=T[id].calc();
 assert.ok(result.head,id);
 const bad=JSON.stringify(result).match(/.{0,30}(?:NaN|Infinity|undefined|∞).{0,30}/);
 if(bad)throw Error(id+' '+variant+' '+bad[0]); nTests++;
 }}
reset27();S.voksne=1;S.boern=1;S.komNavn="Esbjerg";S.kirke=0;
const base=skat(600000,0,"loen");assert.equal(base.enl,0);
S.tilskud=1;K().tilskud=true;assert.ok(Math.abs(skat(600000,0,"loen").netto-base.netto-13572)<.01);
S.fAar=1962;K().fAar=true;assert.equal(skat(600000,0,"loen").senior,38100);
S.fAar=1960;assert.equal(skat(600000,0,"loen").senior,0);
reset27();const before=hNetto();S.pens2=0;assert.ok(hNetto()>before);
assert.equal(ann(120000,0,10),1000);
assert.ok(Math.abs(ann(1000000,4,30)-4774.153)<.01);
assert.equal(project27(10000,0,1000,0,0,0,5).total,70000);
assert.equal(project27(0,6000,0,1000,0,0,5).total,54000);
assert.equal(findQ("har vi råd til et hus til 3,5 mio.?")[0],"bolig");
assert.equal(findQ("hvad får jeg udbetalt med 48.000 i løn?")[0],"loen");
assert.equal(suggestion27("hus til 3,5 mio.","bolig").amount,3500000);
assert.equal(suggestion27("løn 48.000 kr.","loen").amount,48000);
assert.equal(suggestion27("hus til 2 eller 3 mio.","bolig"),null);
reset27();rens();
const elements={};
document.getElementById=k=>elements[k]??={querySelectorAll:()=>[],checked:k==="manual28",value:0,selectedIndex:0,validity:{valid:true},addEventListener:(key,fn)=>elements[k][key]=fn,querySelector:()=>({})};
const get=k=>document.getElementById(k);
let stored=null;const localStorage={setItem:(k,v)=>stored=v,removeItem:()=>stored=null};
planHome();for(const id of ["free","gross","hours","loss","paid","cash","infl","liquid","all","ret","debt","house","con","growth","time","pay","rate","save","pen","plus"])assert.ok(get("plan27").innerHTML.includes('id="z'+id+'"'),id);save();assert.equal(stored,null);
get("storage27").onclick();assert.ok(stored);assert.equal(persist,true);
for(const [k,v] of Object.entries({free:4000,debt:1200000,plus:2,time:6,loss:5000,cash:10000,case:0}))get("z"+k).value=v;
assert.match(get("shock27").innerHTML,/Bekræft/);get("verify31").checked=true;get("zcase").selectedIndex=0;
get("plan27").input();
assert.match(get("shock27").innerHTML,/-3.000/);
assert.match(get("shock27").innerHTML,/8.000/);
for(const id in T){
 reset27();current=id;fillGaps(id);showBasis(id);
 assert.ok(get("basis").innerHTML.includes("skøn"),id);
 S.vis={[id]:1};assert.equal(tips27().length,3);planHome();assert.ok(get("plan27").innerHTML.includes("Martins tre råd"));
 for(const k of needed(id))assert.ok(fmtVal(k)!=null,k);
}
assert.equal(risk28(45000,0,37).grant,22515);
assert.ok(Math.abs(risk28(45000,1,37).grant-5195*52/12)<.001);
assert.equal(suggestion27("jeg tjener 48.000 om året efter skat","loen"),null);
assert.equal(suggestion27("jeg har 8.000 udbetalt","loen"),null);
assert.equal(findQ("jeg har 350.000 i udbetaling til hus")[0],"bolig");
assert.equal(findQ("jeg sparer 2000 om måneden")[0],"opsparing");
for(const [v,kids,salary,cost,expected] of [[1,0,26000,9000,17000],[2,2,52000,16000,36000],[2,0,40000,12000,28000]]){
 reset27();Object.assign(S,{voksne:v,boern:kids,boligUdg:cost,transport:0,boernUdg:0,mad:0,gaeldMd:0,fasteUdg:0});
 assert.equal(salary-budgetTal().udg,expected);
 assert.equal(krav(),v===1?6500:kids?16000:10000);
}
reset27();current="bolig";Object.assign(S,{voksne:2,loen1:45000,loen2:35000,pris:3500000,opsparing:400000,boern:2,andre:16000});
for(const k of fastFields.bolig.split(" "))K()[k]=true;
fillGaps("bolig");assert.equal(T.bolig.calc().tone,"stop");S.vis={bolig:1};assert.equal(status31("loen"),"Ikke gennemført");assert.equal(status31("bolig"),"Foreløbigt overslag");assert.equal(housing31().length,3);assert.equal(housing31()[1].right-housing31()[1].left,2207);assert.ok(coverage31("bolig").pct<100);console.log(housing31());S.andre=9000;S.boern=0;assert.equal(T.bolig.calc().tone,"obs");
console.log(nTests+' scenarier og særskilte kontroller OK');`,ctx,{timeout:10000});
