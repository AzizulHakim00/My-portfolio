const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const source = fs.readFileSync("src/main/resources/static/assets/js/app.js", "utf8");
const start = source.indexOf('    document.querySelectorAll("[data-gallery]").forEach');
const end = source.indexOf("    const papers =", start);
assert.ok(start >= 0 && end > start);
function harness(reducedMotion=false) {
  let hidden=false, visible=true, seq=0;
  const intervals=new Map();
  const attrs=()=>({ setAttribute(){}, classList:{ toggle(){}, add(){} } });
  const slide=(active, lazy)=>({
    ...attrs(), active, dataset:lazy?{src:"next.webp"}:{}, complete:!lazy, naturalWidth:lazy?0:100,
    loading:"lazy", src:lazy?"":"first.webp", listeners:{},
    hasAttribute(){return !!this.src;},
    addEventListener(name,fn){this.listeners[name]=fn;}, removeEventListener(name){delete this.listeners[name];},
    classList:{contains:()=>active,toggle(name,on){this.active=on;}},
  });
  const slides=[slide(true,false),slide(false,true),slide(false,true)];
  for (const s of slides) s.classList.toggle=(name,on)=>{s.active=on;};
  const counter={...attrs(),textContent:""};
  const button={...attrs(),addEventListener(name,fn){this[name]=fn;}};
  let removed=0;
  const controls={querySelector:()=>counter,querySelectorAll:()=>[{remove(){removed++;}},{remove(){removed++;}}],append(){}};
  const gallery={...attrs(),querySelectorAll:()=>slides,querySelector:()=>controls,closest:()=>hidden?{}:null,getBoundingClientRect:()=>visible?{width:400,height:200,left:0,right:400,top:0,bottom:200}:{width:400,height:200,left:0,right:400,top:2000,bottom:2200}};
  const document={hidden:false,querySelectorAll:()=>[gallery],querySelector:()=>null,createElement:()=>button,addEventListener(){}};
  const window={innerHeight:800,innerWidth:1200,setInterval(fn){intervals.set(++seq,fn);return seq;},clearInterval(id){intervals.delete(id);},setTimeout(){return 1;},clearTimeout(){}};
  vm.runInNewContext(source.slice(start,end),{document,window,reducedMotion,Set,Math});
  const tick=()=>[...intervals.values()].forEach(fn=>fn());
  const ready=(i)=>{slides[i].complete=true;slides[i].naturalWidth=100;slides[i].listeners.load?.();};
  return {slides,counter,button,tick,ready,intervals,setVisible:v=>visible=v,setHidden:v=>hidden=v,removed:()=>removed};
}
const h=harness();
assert.equal(h.counter.textContent,"1 / 3");
assert.equal(h.removed(),2);
assert.equal(h.slides[1].loading,"eager");
h.tick();
assert.equal(h.counter.textContent,"1 / 3","No blank frame before load");
h.ready(1);
assert.equal(h.counter.textContent,"2 / 3");
h.ready(2);
h.tick();
assert.equal(h.counter.textContent,"3 / 3");
h.tick();
assert.equal(h.counter.textContent,"1 / 3","Wrap to first image");
h.setVisible(false);h.tick();assert.equal(h.counter.textContent,"1 / 3");
h.setVisible(true);h.setHidden(true);h.tick();assert.equal(h.counter.textContent,"1 / 3");
h.setHidden(false);h.tick();assert.equal(h.counter.textContent,"2 / 3");
h.button.click();h.tick();assert.equal(h.counter.textContent,"2 / 3");
h.button.click();h.tick();assert.equal(h.counter.textContent,"3 / 3");
assert.equal(harness(true).intervals.size,0,"Reduced-motion defaults to paused");
console.log("Autoplay regression checks passed");
