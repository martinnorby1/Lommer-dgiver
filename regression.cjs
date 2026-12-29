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
document.getElementById=k=>elements[k]??={value:0,selectedIndex:0,validity:{valid:true},addEventListener:(key,fn)=>elements[k][key]=fn,querySelector:()=>({})};
const get=k=>document.getElementById(k);
let stored=null;const localStorage={setItem:(k,v)=>stored=v,removeItem:()=>stored=null};
planHome();save();assert.equal(stored,null);
get("storage27").onclick();assert.ok(stored);assert.equal(persist,true);
for(const [k,v] of Object.entries({free:4000,debt:1200000,plus:2,time:6,loss:5000,cash:10000,case:0}))get("z"+k).value=v;
get("zcase").selectedIndex=0;
get("plan27").input();
assert.match(get("shock27").innerHTML,/-3.000/);
assert.match(get("shock27").innerHTML,/8.000/);
for(const id in T){
 reset27();current=id;fillGaps(id);showBasis(id);
 assert.ok(get("basis").innerHTML.includes("skøn"),id);
 S.vis={[id]:1};assert.equal(tips27().length,3);planHome();assert.ok(get("plan27").innerHTML.includes("Martins tre råd"));
 for(const k of needed(id))assert.ok(fmtVal(k)!=null,k);
}
console.log(nTests+' scenarier og særskilte kontroller OK');`,ctx,{timeout:10000});
