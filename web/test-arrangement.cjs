// Run from web/ with node test-arrangement.cjs. No dependencies required.
const fs=require('node:fs'),assert=require('node:assert/strict')
const html=fs.readFileSync('dist/index.html','utf8'),localStorage={},lucide={},map={},noop=()=>{}
lucide.createIcons=noop
const document={getElementById(id){
  assert(html.includes('id="'+id+'"')||map.modal?.innerHTML.includes('id="'+id+'"'),id)
  return map[id]??={classList:{toggle:noop,add:noop,remove:noop},getContext:()=>({clearRect:noop,fillRect:noop}),showModal:noop,close:noop}
},querySelectorAll:()=>[]}
const setTimeout=fn=>fn()
const source=['arrangement.js','studio.js'].map(n=>fs.readFileSync('dist/'+n,'utf8')).join('\n')
eval(source+';\n('+checks.toString()+')()')
function checks(){
  hit=()=>{}
  assert.equal(s.order.length,1)
  assert.equal($('grid').innerHTML.match(/aria-pressed/g).length,64)
  const old={...s,section:'Verse',bars:[empty(4)]}
  delete old.order;delete old.patterns
  assert.equal(Arrangement.pattern(Arrangement.validate(old)).role,'Verse')
  edit(0,0)
  insertPart('clone')
  edit(0,0)
  assert.equal(Arrangement.pattern(s,0).bars[0][0][0],1)
  newSegment();$('reuse').value='0';reusePart(true)
  edit(1,4)
  assert.equal(Arrangement.pattern(s,0).bars[0][1][4],1)
  assert.equal(Arrangement.pattern(s,1).bars[0][1][4],0)
  insertPart('new','Bridge')
  assert.equal(part().role,'Bridge')
  assert.equal(part().bars.flat(2).some(Boolean),false)
  arrange(()=>Arrangement.move(s,-1));assert.equal(s.cursor,2)
  arrange(()=>Arrangement.remove(s));assert.equal(Arrangement.uses(s),2)
  change(()=>s.order[0].times=3)
  assert.equal(Arrangement.total(s),5)
  codeView();assert(modal.innerHTML.includes('120 / 20'))
  s=Arrangement.validate(JSON.parse(localStorage.studioV1))
  assert.equal(part(),Arrangement.pattern(s,0))
  arrange(()=>Arrangement.unlink(s))
  assert.notEqual(part(),Arrangement.pattern(s,0))
  historyMove(0);assert.equal(Arrangement.uses(s),2)
  historyMove(1);assert.equal(Arrangement.uses(s),1)
  add(6);Arrangement.validate(s)
  for(const type of genres)for(const form of [1,2])for(const playable of [true,false]){
    const t=Arrangement.template(fresh(),type,form,playable)
    Arrangement.validate(JSON.parse(JSON.stringify(t)))
    assert.equal(Arrangement.flatten(t).flat(2).some(Boolean),playable)
    assert.equal(Arrangement.total(t),t.order.length*2)
  }
  map.formPick={value:'1'};templates();$('stylePick').value='Pop';$('formPick').value='1';previewForm();useForm(false)
  assert.equal(Arrangement.uses(s,1),2)
  s.order[0].times=2
  ctx={currentTime:0};playing=true;next=0;step=32;tick()
  assert.equal(pass,1);assert.equal(s.cursor,0)
  next=0;step=32;tick();assert.equal(s.cursor,1);assert.equal(bar,0)
  loopPart=true;next=0;step=32;tick();assert.equal(s.cursor,1)
  playing=false
  const prev=structuredClone(s)
  toggle=()=>{playing=!playing}
  classicalPreset();assert.equal(part().bars.length,8)
  clearAll();assert.equal(s.order.length,1);assert.equal(part().bars.length,1)
  historyMove(0);assert.equal(part().bars.length,8)
  historyMove(0);assert.deepEqual(s,prev)
  console.log('Arrangement checks passed, including 30 templates with music and empty.')
}
