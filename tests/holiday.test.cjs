const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../holiday.js'),'utf8');
function setup(iso){
  let now=Date.parse(iso);const banner={hidden:true};const events={};let tick;
  const DateStub={UTC:Date.UTC,now:()=>now};
  const context={Date:DateStub,document:{getElementById:id=>id==='christmasBanner'?banner:null,addEventListener:(n,f)=>events[n]=f},window:{addEventListener:(n,f)=>events[n]=f,setInterval:(f,ms)=>{tick=f;assert.equal(ms,60000)}}};
  vm.runInNewContext(source,context);return {banner,events,tick,setTime:iso=>{now=Date.parse(iso)}};
}
test('only visible during the 2026 Christmas period in Greece',()=>{
 for(const [iso,visible] of [['2026-12-22T21:59:59Z',false],['2026-12-22T22:00:00Z',true],['2027-01-06T21:59:59Z',true],['2027-01-06T22:00:00Z',false],['2027-12-25T12:00:00Z',false]])assert.equal(setup(iso).banner.hidden,!visible,iso);
});
test('open or resumed page hides decoration after Epiphany',()=>{
 const a=setup('2027-01-06T21:59:00Z');assert.equal(a.banner.hidden,false);a.setTime('2027-01-06T22:00:00Z');a.tick();assert.equal(a.banner.hidden,true);
 const b=setup('2027-01-06T21:59:00Z');b.setTime('2027-01-07T08:00:00Z');b.events.visibilitychange();assert.equal(b.banner.hidden,true);b.events.pageshow();assert.equal(b.banner.hidden,true);
});
test('markup is hidden until script and styles explicitly preserve hidden layout',()=>{
 const root=path.join(__dirname,'..');const html=fs.readFileSync(path.join(root,'index.html'),'utf8'),css=fs.readFileSync(path.join(root,'style.css'),'utf8');
 assert.match(html,/id="christmasBanner" class="christmas-banner" hidden/);assert.match(css,/\.christmas-banner\[hidden\]\{display:none!important\}/);
});
