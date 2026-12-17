// Run from web/ with node test-arrangement.cjs. No dependencies required.
const fs=require('node:fs'),assert=require('node:assert/strict')
const html=fs.readFileSync('dist/index.html','utf8'),localStorage={},lucide={},map={},noop=()=>{}
lucide.createIcons=noop
const document={getElementById(id){
  assert(html.includes('id="'+id+'"')||map.modal?.innerHTML.includes('id="'+id+'"'),id)
  return map[id]??={dataset:{},style:{setProperty:noop},getAttribute(key){return this[key]},value:'',setAttribute:noop,classList:{toggle:noop,add:noop,remove:noop},getContext:()=>({clearRect:noop,fillRect:noop}),showModal:noop,close:noop}
},querySelectorAll:()=>[]}
const setTimeout=fn=>fn()
const source=['arrangement.js','sounds.js','classical.js','studio.js'].map(n=>fs.readFileSync('dist/'+n,'utf8')).join('\n')
eval(source+';\n('+checks.toString()+')()')
function checks(){
  for(const [,handler] of html.matchAll(/onclick="(switchView[^"]+)"/g)){
    assert.doesNotThrow(()=>new Function(handler))
  }
  hit=()=>{}
  // Long spaces should ring out. A following sixteenth should shorten the hold.
  const spaced=Sounds.envelope(6,'synth',.26,1)
  const busy=Sounds.envelope(6,'synth',.26,.125)
  assert(spaced.hold>.45&&busy.hold<=.125)
  assert(busy.end>busy.hold&&busy.end<spaced.end)
  assert(Sounds.envelope(3,'synth',.32,.5).end>.5)
  assert(Sounds.envelope(2,'hat_tight',.08,1).end<.2)
  assert(Sounds.envelope(2,'ride',.08,1).end>.6)
  assert(Sounds.envelope(6,'steinway',.26,1,.31).end<=.31)
  assert(Sounds.envelope(6,'synth',.4,1).end>spaced.end)

  // Keep the HTML and its script/style cache keys in sync across releases.
  for(const [,file,version] of html.matchAll(/(?:src|href)="([\w.-]+\.(?:js|css))\?v=(\w+)"/g)){
    const digest=require('node:crypto').createHash('sha256').update(fs.readFileSync('dist/'+file)).digest('hex')
    assert.equal(version,digest.slice(0,12),file+' cache key')
  }
  assert(html.includes('studio.js?v=')&&html.includes('classical.js?v='))
  for(const [id,label] of [['mobileFiles','Files'],['codeExport','Export']]){
    const button=html.match(new RegExp('<button[^>]*id="'+id+'"[^>]*>.*?</button>'))[0]
    assert(button.includes('aria-label="'+label+'"'))
    assert(button.includes('data-lucide='))
    assert.equal(button.replace(/<[^>]*>/g,''),'')
  }
  files()
  assert(modal.innerHTML.includes('renameSong()')&&modal.innerHTML.includes('readSong('))
  assert($('grid').innerHTML.includes('Swipe steps'))
  let expanded=html.match(/class="([^"]+)" id="padRack"/)[1].split(' ').includes('expanded')
  assert.equal(expanded,false)
  assert.match(html,/id="expandPads"[^>]*aria-expanded="false"[^>]*>▼/)
  $('padRack').classList.toggle=()=>expanded=!expanded
  togglePads()
  assert.equal($('expandPads').textContent,'▲')
  togglePads()
  assert.equal($('expandPads').textContent,'▼')
  for(const path of [...Object.values(genreArt).flat(),...Object.values(presetArt)]){
    const [file,key]=path.split('?v=')
    const data=fs.readFileSync('dist/'+file)
    assert.equal(key,require('node:crypto').createHash('sha256').update(data).digest('hex').slice(0,12))
  }
  assert.equal(s.order.length,1)
  assert.equal($('grid').innerHTML.match(/aria-pressed/g).length,64)
  assert(html.indexOf('id="pads"')<html.indexOf('id="editor"'))
  for(const genre of genres)for(const t of range(8)){
    const key=Sounds.id(track(t),genre)
    assert(Sounds.choices(t).includes(key))
    assert(fs.statSync('dist/samples/'+key+'.wav').size>2000)
  }
  for(const key of Object.keys(Sounds.names)){
    if(key==='synth')continue
    assert(range(8).some(t=>Sounds.choices(t).includes(key)))
    assert(fs.readFileSync('dist/samples/'+key+'.wav').toString('ascii',0,4)==='RIFF')
  }
  const initial=structuredClone(s)
  for(const genre of genres){
    useKit(genre)
    assert.equal(new Set(padBank().map(p=>p.key)).size,16,genre)
    assert(padBank().slice(0,4).some(p=>p.tr.t===6),genre)
    assert.deepEqual(s.patterns,initial.patterns)
    assert.equal(s.genre,initial.genre)
    historyMove(0)
  }
  ctx={currentTime:0};last=0;rec=true
  // One touch frame straddles a quantization boundary while pads are redrawn.
  ctx.currentTime=.060
  pad(0,1000)
  ctx.currentTime=.070
  pad(1,1000)
  assert.equal(part().bars[0][5][0],1)
  pad(1,1010)
  assert.equal(part().bars[0][5][1],1)
  ctx.currentTime=0
  for(const i of range(16))pad(i)
  assert.equal(s.tracks.length,16)
  assert(part().bars[0].every(row=>row[0]===1))
  assert.deepEqual(Arrangement.validate(structuredClone(s)),s)
  s=structuredClone(initial);rec=false;last=-1;ctx=undefined;draw()
  assignSample(0,'kick_round')
  assert.equal(padBank()[0].key,'kick_round')
  assert.equal(part().bars[0].length,5)
  historyMove(0)
  assignSample(11,'gm_acoustic_bass')
  assert.equal(JSON.parse(localStorage.studioV1).pads[11].sample,'gm_acoustic_bass')
  edit(3,0);exportCode();assert(modal.innerHTML.includes('gm_acoustic_bass.wav'));historyMove(0)
  historyMove(0);assert.equal(s.tracks[3].sample,undefined)
  edit(0,0)
  const rhythm=structuredClone(s.patterns)
  assignSample(8,'steinway',6)
  assert.equal(padBank()[8].key,'steinway')
  assert.equal(padBank()[8].tr.t,6)
  assert.equal(padBank()[8].i,0)
  assert.deepEqual(s.patterns,rhythm)
  assert(scoreCode(s).includes('steinway.wav'))
  assert.deepEqual(Arrangement.validate(JSON.parse(JSON.stringify(s))),s)
  assert.throws(()=>Arrangement.validate({...s,pads:{16:{t:6,sample:'harp'}}}))
  assert.throws(()=>Arrangement.validate({...s,pads:{8:{t:6,sample:'bad'}}}))
  resetType('Jazz',false)
  assert.notEqual(padBank()[8].key,'steinway')
  resetType('House',false)
  assert.equal(padBank()[8].key,'steinway')
  historyMove(0);historyMove(0)
  resetPads()
  assert.equal(padBank()[8].key,'kick_deep')
  assert.deepEqual(s.patterns,rhythm)
  historyMove(0)
  assert.equal(padBank()[8].key,'steinway')
  historyMove(0);historyMove(0)
  assert.deepEqual(s,initial)
  const defaults=padBank().map(p=>p.key)
  assignSample(8,defaults[7],6)
  assert.equal(padBank()[7].key,defaults[7])
  assert.equal(padBank()[8].key,defaults[7])
  historyMove(0)
  const legacyKit=fresh()
  legacyKit.kit='Rock'
  legacyKit.tracks[0].sample='kick_soft'
  Arrangement.validate(legacyKit)
  assert.equal(padVoice(legacyKit.tracks[0],legacyKit).sample,'kick_soft')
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
  assert.equal(absoluteBar(s,0,2,0),2)
  assert.equal(absoluteBar(s,1,0,0),3)
  const linkedCode=scoreCode(s)
  assert.equal((linkedCode.match(/const s_/g)||[]).length,2)
  assert(linkedCode.includes('arrange('))
  assert(linkedCode.includes('[3, s_intro]'))
  assert(linkedCode.includes('[1, s_intro]'))
  assert(linkedCode.includes('s("bd')&&linkedCode.includes('.bank("studio")'))
  assert(linkedCode.includes('// Kick')&&linkedCode.includes('.gain('))
  const fixture=fresh()
  fixture.name='Ella\nthrow new Error()'
  const row=Arrangement.pattern(fixture).bars[0][3]
  row[0]=1;row[4]=4;row[8]=8
  const bassCode=scoreCode(fixture)
  assert(!bassCode.includes('\nthrow'))
  assert(bassCode.includes('n("0 _ _ _  2 _ _ _  4 _ _ _  ~ ~ ~ ~")'))
  assert(bassCode.includes('.scale("C2:minor")')&&bassCode.includes('.release('))
  fixture.tracks[3].m=true
  assert(scoreCode(fixture).includes('const s_intro = silence'))
  assert(!html.includes('Toggle theme'))
  exportCode();assert(modal.innerHTML.includes('120 / 4'))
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
    assert.equal(Arrangement.total(t),Arrangement.flatten(t).length)
    assert(new Set(t.order.map(({key})=>t.patterns[key].bars.length)).size>1)
    const prev=Arrangement.total(t)
    const sizes=Arrangement.lengths(type,form,prev)
    const exported=scoreCode(t)
    assert.doesNotThrow(()=>new Function(exported))
    const mapping=exported.match(/samples\(([\s\S]*?)\n\}/)
    if(mapping)assert(!mapping[1].includes('"'),'Sample paths must be literal strings in Strudel')
    const regenerated=Arrangement.template(fresh(),type,form,true,sizes)
    assert.notEqual(Arrangement.total(regenerated),prev)
  }
  // Exercise many songs per genre while keeping the regression test reproducible.
  const random=Math.random
  let seed=20261213
  Math.random=()=>((seed=seed*16807%2147483647)/2147483647)
  const art=new Set()
  for(const genre of genres){
    const patterns=new Set(),leads=new Set()
    for(const variant of [0,1])art.add(artwork(genre,variant))
    for(let n=0;n<24;n++){
      const song=Arrangement.template(fresh(),genre,1,true)
      Arrangement.validate(song)
      assert(Sounds.choices(6).includes(song.tracks[4].sample??Sounds.defaultId(song.tracks[4],genre)))
      patterns.add(JSON.stringify(Arrangement.pattern(song,1).bars.slice(0,2)))
      leads.add(Sounds.id(song.tracks[4],genre))
    }
    assert(patterns.size>=12,genre)
    assert.equal(leads.size,2,genre)
  }
  Math.random=random
  assert.equal(art.size,30)
  map.formPick={value:'1'};templates();$('stylePick').value='Pop';$('formPick').value='1';previewForm();const shown=$('formTime').textContent;useForm(false)
  assert(shown.includes('· '+Arrangement.total(s)+' bars ·'))
  assert.equal(Arrangement.uses(s,1),2)
  s.order[0].times=2
  ctx={currentTime:0};playing=true;next=0;step=part().bars.length*16;tick()
  assert.equal(pass,1);assert.equal(s.cursor,0)
  next=0;step=part().bars.length*16;tick();assert.equal(s.cursor,1);assert.equal(bar,0)
  loopPart=true;next=0;step=part().bars.length*16;tick();assert.equal(s.cursor,1)
  s.order[1].times=2
  mark(21,1,1)
  assert($('where').textContent.includes('Playing · 2/'))
  assert($('measure').textContent.includes('Bar 2/'))
  assert($('measure').textContent.includes('Repeat 2/2'))
  let stopped=false
  voices.add({stop(){stopped=true}})
  assert($('timeline').innerHTML.includes('▶'))
  jumpToSection(1)
  assert(stopped)
  assert(!playing);assert.equal(step,16);assert.equal(bar,1);assert.equal(pass,1)
  assert($('where').textContent.includes('Editing'))
  jumpToSection(0)
  assert(playing);assert.equal(playIndex,0);assert.equal(last,0);assert.equal(bar,0);assert.equal(pass,0)
  assert(loopPart)
  mark(18,0,1)
  jumpToSection(1)
  assert(playing);assert.equal(s.cursor,1);assert.equal(playIndex,1)
  assert.equal(last,0);assert.equal(bar,0);assert.equal(pass,0)
  assert($('where').textContent.includes('Playing · 2/'))
  jumpToSection(1)
  assert(!playing)
  variationMenu();assert(modal.innerHTML.includes('independent'))
  const prior=structuredClone(s)
  varyPart('lift')
  assert.equal(Arrangement.uses(s),1)
  assert.deepEqual(Arrangement.pattern(s,4),Arrangement.pattern(prior,4))
  assert.notDeepEqual(part().bars,Arrangement.pattern(prior).bars)
  historyMove(0);assert.deepEqual(s,prior)
  assert(html.indexOf('id="timeline"')<html.indexOf('id="pads"'))
  assert(html.indexOf('id="timeline"')>html.indexOf('class="arrangement"'))
  for(const type of genres)for(const mode of ['light','lift','melody','original']){
    const song=Arrangement.template(fresh(),type,1,true)
    const count=Arrangement.total(song)
    const before=JSON.stringify(Arrangement.pattern(song,1))
    Arrangement.vary(song,mode)
    Arrangement.validate(song)
    assert.equal(song.genre,type);assert.equal(song.bpm,Arrangement.catalog[type][0])
    assert.equal(Arrangement.total(song),count)
    assert.equal(JSON.stringify(Arrangement.pattern(song,1)),before)
  }
  const prev=structuredClone(s)
  toggle=()=>{playing=!playing}
  assert(!html.includes('explore()'))
  presets()
  assert.equal(modal.innerHTML.match(/onclick="classicalPreset/g).length,10)
  const themes=new Set(),scenes=new Set()
  for(const i of range(10)){
    classicalPreset(i)
    assert(playing)
    assert.equal(s.genre,'Classical')
    const scene=Classical.scene(s)
    assert(scene&&$('bannerArt').src.startsWith('scenes/'+scene+'.svg?v='))
    assert.equal(Classical.scene({...s,name:'Renamed'}),scene)
    assert.equal(Classical.scene({...s,preset:undefined}),scene)
    assert.equal(Classical.scene({...s,preset:'unknown'}),'')
    scenes.add(scene)
    assert.equal(s.order.length,4)
    assert.equal(s.tracks.length,4)
    assert.deepEqual(Arrangement.validate(JSON.parse(localStorage.studioV1)),s)
    assert.equal(new Set(padBank().filter(p=>p.i>=0).map(p=>p.i)).size,4)
    for(const p of Object.values(s.patterns)){
      for(const j of range(4))assert(p.bars.some(rows=>rows[j].some(Boolean)))
    }
    themes.add(JSON.stringify(part().bars.map(b=>b[0])))
    const code=scoreCode(s)
    assert.equal(code.match(/const s_/g).length,new Set(s.order.map(p=>p.key)).size)
    assert.equal(scoreCode(s,true).replace(/<[^>]+>/g,'').replaceAll('&quot;',String.fromCharCode(34)).replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&amp;','&'),code)
    assert(code.includes('arrange(')&&code.includes('.scale('))
    historyMove(0)
    assert.deepEqual(s,prev)
  }
  assert.equal(themes.size,10)
  assert.equal(scenes.size,10)
  classicalPreset(0);assert.equal(part().bars.length,4)
  randomize(true)
  assert.equal(part().bars[0].flat().reduce((a,b)=>a+b,0),14)
  Arrangement.validate(s)
  historyMove(0)
  clearAll();assert.equal(s.order.length,1);assert.equal(part().bars.length,1)
  historyMove(0);assert.equal(part().bars.length,4)
  historyMove(0);assert.deepEqual(s,prev)
  const oldSong=structuredClone(s)
  loopPart=true;replace=true;sel=3
  for(const type of genres){
    const previous=Arrangement.total(s)
    $('genre').value=type
    $('genre').onchange()
    assert.equal(s.genre,type)
    assert.equal(s.bpm,Arrangement.catalog[type][0])
    assert.equal(s.name,oldSong.name)
    assert.equal(s.cursor+step+pass+bar+sel,0)
    assert.equal(loopPart||replace,false)
    assert.notEqual(Arrangement.total(s),previous)
    assert(Arrangement.flatten(s).flat(2).some(Boolean))
    assert.deepEqual(JSON.parse(localStorage.studioV1),s)
  }
  genres.forEach(()=>historyMove(0))
  assert.deepEqual(s,oldSong)
  assert(html.indexOf('class="transport row"')<html.indexOf('<header>'))
  assert(html.indexOf('</header>')<html.indexOf('class="arrangement"'))
  assert(html.indexOf('id="studioTab"')<html.indexOf('id="arrangementTab"'))
  assert(html.indexOf('id="arrangementTab"')<html.indexOf('id="codeTab"'))
  assert(html.indexOf('id="timeline"')<html.indexOf('id="arrangeTools"'))
  assert(!html.includes('id="arrangeToggle"'))
  assert($('orderList').innerHTML.includes('Edit'))
  assert($('orderList').innerHTML.includes('Play'))
  assert.equal($('orderList').innerHTML.match(/class="order-row/g).length,s.order.length)
  assert(html.indexOf('class="arrangement"')<html.indexOf('class="row title"'))
  assert(html.indexOf('class="transport row"')<html.indexOf('class="arrangement"'))
  templates()
  $('draftName').value='Genre test'
  quickSong(1)
  assert.equal(s.name,'Genre test')
  assert.equal(s.genre,'Rock')
  assert.equal(s.order.length,Arrangement.catalog.Rock[1].length)
  historyMove(0)
  templates()
  $('formPick').value='3';previewForm();useForm(true)
  assert.equal(Arrangement.total(s),1)
  assert(part().bars[0].every(row=>row.some(Boolean)))
  historyMove(0)
  const original=structuredClone(s)
  templates()
  const current=$('stylePick').value
  rollDraftGenre()
  assert.notEqual($('stylePick').value,current)
  assert.deepEqual(s,original)
  const genre=$('stylePick').value
  assert.equal($('draftArt').dataset.genre,genre)
  const draftBackdrop=Number($('draftArt').dataset.backdrop)
  assert([0,1].includes(draftBackdrop))
  $('draftName').value='Test song'
  $('formPick').value='0';previewForm();useForm(false)
  assert.equal($('bannerArt').src,$('draftArt').src)
  assert.equal(s.backdrop,draftBackdrop)
  assert.equal(s.name,'Test song');assert.equal(s.genre,genre)
  assert.equal(s.id,original.id+1)
  assert.equal(Arrangement.total(s),1)
  assert.equal(Arrangement.flatten(s).flat(2).some(Boolean),false)
  historyMove(0);assert.deepEqual(s,original)
  randomSong()
  assert.notEqual(s.genre,original.genre)
  assert.equal(s.id,original.id)
  assert.equal(s.name,original.name)
  const rolledArt=$('bannerArt').src
  const rolled=structuredClone(s)
  toggleGenreLock();randomSong()
  assert.notEqual($('bannerArt').src,rolledArt)
  assert.equal(s.genre,rolled.genre)
  assert.notEqual(s.backdrop,rolled.backdrop)
  assert.notEqual(Arrangement.total(s),Arrangement.total(rolled))
  historyMove(0);assert.deepEqual(s,rolled)
  assert.equal($('bannerArt').src,rolledArt)
  historyMove(0);assert.deepEqual(s,original)
  const savedSong=s
  s=Arrangement.template(fresh(),'Jazz',1,false)
  s.bpm=120
  const lastStep=Arrangement.pattern(s,0).bars.length*16-1
  Arrangement.pattern(s,1).bars[0][4][1]=1
  assert.equal(noteGap(0,0,lastStep,4),.25)
  s.order[0].times=2
  assert.equal(noteGap(0,0,lastStep,4),1)
  assert.equal(noteGap(0,1,lastStep,4),.25)
  s=savedSong
  assert.equal($('useSamples').checked,true)
  $('useSamples').checked=false
  $('useSamples').onchange()
  assert.deepEqual(s,original)
  for(const generate of [randomSong,()=>resetType('Jazz',false),()=>{templates();useForm(true)},()=>classicalPreset(0)]){
    generate()
    assert(padBank().every(p=>p.key==='synth'))
    assert.equal(Sounds.ready(s.tracks.map(tr=>padVoice(tr)),s.genre),null)
    assert(!scoreCode(s).includes('samples('))
    Arrangement.validate(JSON.parse(localStorage.studioV1))
    historyMove(0)
    assert.deepEqual(s,original)
  }
  $('useSamples').checked=true
  $('useSamples').onchange()
  randomSong()
  assert(s.tracks.every(tr=>Sounds.id(tr,s.genre)!=='synth'))
  assert(scoreCode(s).includes('samples('))
  historyMove(0)
  // Each physical position can host any family without changing lane identity.
  const session=structuredClone(s)
  for(const t of range(8)){
    s=fresh()
    for(const slot of range(16))assignSample(slot,Sounds.choices(t)[0],t)
    assert.equal(new Set(s.tracks.map(slotOf)).size,16)
    assert(padBank().every(p=>p.tr.t===t&&p.key===Sounds.choices(t)[0]))
    Arrangement.validate(JSON.parse(JSON.stringify(s)))
  }
  s=session
  console.log('Arrangement checks passed, including 30 templates with music and empty.')
}

// Each regression starts with its own studio and a controllable audio clock.
const {test}=require('node:test')
function studioTest(name,run,storage={},copy=false){
  test(name,()=>{
    const localStorage=storage
    for(const id of Object.keys(map))delete map[id]
    const pending=[]
    const setTimeout=(fn,ms)=>pending.push({fn,ms})
    const setInterval=noop
    eval(source+';\nhit=noop;ctx={currentTime:0};Sounds.ready=()=>null;('+run.toString()+')()')
  })
}
studioTest('retain an unreadable project after startup and editing',()=>{
  edit(0,0)
  assert.ok(Object.values(localStorage).includes('{broken'))
  assert.equal(JSON.parse(localStorage.studioV1).patterns[1].bars[0][0][0],1)
  files()
  assert.match(modal.innerHTML,/recover/i)
},{studioV1:'{broken'})
studioTest('preserve the original if storage cannot hold a recovery copy',()=>{
  edit(0,0)
  assert.equal(localStorage.studioV1,'invalid')
},Object.preventExtensions({studioV1:'invalid'}))
studioTest('record through the last 50 ms and close exactly at the downbeat',()=>{
  playing=rec=true
  next=0;step=0;last=0
  ctx.currentTime=1.95;tick()
  pad(8)
  assert.equal(part().bars[0][0][15],1)
  ctx.currentTime=2;pad(9);tick()
  assert.equal(rec,false)
  assert.equal(part().bars[0][1].some(Boolean),false)
  assert.equal(JSON.parse(localStorage.studioV1).patterns[1].bars[0][0][15],1)
})
studioTest('pause cancels count-in and Play resumes on the downbeat',()=>{
  arm();toggle();toggle()
  assert.equal(rec,false)
  assert.equal(step,1)
})
for(const copy of [false,true])studioTest('play the newly '+(copy?'copied':'inserted')+' bar',()=>{
  extend(copy);toggle()
  assert.equal(step,17)
},{},copy)
studioTest('canceling a replace count-in leaves existing hits intact',()=>{
  edit(0,0)
  replace=true
  arm()
  ctx.currentTime=2.01;tick() // first downbeat queued for 2.04
  toggle()
  assert.equal(part().bars[0][0][0],1)
  assert.equal(step,0)
})
studioTest('a delayed scheduler cannot extend the recording window',()=>{
  playing=rec=true;last=15;step=16;next=2
  ctx.currentTime=2.01;pad(8)
  assert.equal(part().bars[0][0].some(Boolean),false)
})
studioTest('keyboard previews chromatic pitches without adding a lane',()=>{
  const heard=[]
  hit=(i,time,note,key,tr)=>heard.push([note,tr.t])
  playKey(2)
  playKey(12)
  assert.deepEqual(heard,[[2,6],[12,6]])
  assert.equal(s.tracks.length,4)
  assert.equal(($('pianoKeys').innerHTML.match(/<button/g)||[]).length,12)
})
studioTest('keyboard records high notes, saves, exports and undoes the new lane',()=>{
  extend(false)
  before()
  playing=rec=true;last=step=16;next=0
  $('keyVoice').value='7:12'
  drawKeyboard()
  playKey(12)
  finishRecording()
  const song=Arrangement.validate(JSON.parse(localStorage.studioV1))
  assert.equal(song.patterns[1].bars[1][4][0],24)
  assert.equal(song.patterns[1].bars[0].length,5)
  assert.match(scoreCode(song),/n\("/)
  historyMove(false)
  assert.equal(s.tracks.length,4)
})
studioTest('bass keyboard shares its pad lane and respects the count-in',()=>{
  $('keyVoice').value='11:0'
  drawKeyboard()
  playing=rec=true;last=-1
  playKey(6)
  assert.equal(part().bars[0][3][0],0)
  last=0
  playKey(6)
  assert.equal(part().bars[0][3][0],6)
  assert.equal(s.tracks.length,4)
})
