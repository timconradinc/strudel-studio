// Exercise the root app's editor input handler and saved-song tracking together.
const {test}=require('node:test')
const assert=require('node:assert/strict')
const html=require('node:fs').readFileSync(__dirname+'/../index.html','utf8')
const fragment=(start,end)=>html.slice(html.indexOf(start),html.indexOf(end,html.indexOf(start)))
test('hand edits update the saved indicator and reverting clears it',()=>{
  let input,customCode=true,dirty
  const state={source:{kind:'save'},sections:[{tracks:[]}]}
  const codeEl={value:'silence',addEventListener(event,fn){if(event==='input')input=fn}}
  const noop=()=>{},paintCode=noop,updateShareLink=noop,syncSection=noop,syncPlayBtn=noop
  const document={getElementById:()=>({classList:{add:noop}})}
  function renderSongName(){dirty=state.source.dirty}
  eval(fragment('function songSig()', 'function renderSongName()')+
    fragment("codeEl.addEventListener('input'", "codeEl.addEventListener('scroll'")+
    `markPristine()
     codeEl.value='s("bd")';input()
     assert.equal(dirty,true)
     codeEl.value='silence';input()
     assert.equal(dirty,false)
     customCode=false;checkDirty()
     assert.equal(state.source.dirty,true)`)
})
