const fs=require('fs'),assert=require('assert');let elements={}
function Option(){};function el(){return {style:{},after(){},add(){},querySelector(){return el()},children:[],append(...a){this.children.push(...a)},replaceChildren(){this.children=[]},setAttribute(){},querySelectorAll(){return this.children},setCustomValidity(){},reportValidity(){},before(){},focus(){}}}
const document={createElement:el,getElementById:id=>elements[id]??=el(),querySelector:el}
eval(['story.js','dialoog.js','denkvragen.js','game.js'].map(x=>fs.readFileSync(x,'utf8').split("$('wind').onclick")[0]).join('\n')+`
modal=()=>{elements={}};closeModal=()=>{};save=()=>{};let steps=0;advance=()=>steps++;
let count=0;const messages=new Set();
for(const path of ['heg','wei'])for(let role=0;role<4;role++)for(let side=0;side<2;side++)for(let choice=0;choice<2;choice++){
 const paths=[
 [[1-choice,choice,0],[1-choice,choice,1]],
 [[0,0],[0,1],[1,0],[1,1],[2,0],[2,1]],
 [[0,0],[0,1],[1,0],[1,1]],
 [choice?[0,1,1,2,2,0]:[1,2,2,0,0,1]]
 ][role];
 for(const pathSteps of paths){
  state=fresh();state.phase='scene';state.clues=[{text:'Mijn bewijs'}];state.path=path;state.start=role;
  fieldwork(0,0);$('look').children[side].onclick();$('decision').children[choice+1].onclick();$('explain').children.at(-1).onclick();
  fieldwork(1,0);$('look').children[side].onclick();$('decision').children[choice+1].onclick();
  $('actions83').children.at(-1).onclick();
  assert(!state.field[1].busy83);
  $('decision').children[choice+1].onclick();
  for(let turn=0;turn<2;turn++){
   for(const action of pathSteps){
    $('actions83').children[action].onclick();
    assert(!state.field[1].done);
    const before=$('actions83').children.map(b=>b.textContent);
    state=JSON.parse(JSON.stringify(state));fieldwork(1,0);
    assert.deepEqual($('actions83').children.map(b=>b.textContent),before)
   }
   assert($('reply83').textContent);assert($('result83').textContent);
   $('actions83').children[turn].onclick()
  }
  const f=state.field[1];assert(f.done&&f.note&&f.reply83&&!f.busy83);assert.equal(f.label,stops83[role].labels[choice]);messages.add(f.reply83);
  fieldwork(2,0);$('look').children[side].onclick();$('decision').children[choice+1].onclick();state.field[2].proof='0';$('explain').children.at(-1).onclick();
  assert.equal(spotKey(2),choice?'stil':'feest');assert(state.field[2].done);
  const old=modal;let html='';modal=(title,body)=>{html=body;elements={}};showLogbook(1);modal=old;assert(html.includes(escapeHtml(f.reply83)));assert(html.includes(escapeHtml(f.note)));count++
 }
}
assert.equal(messages.size,26);assert.equal(count,104);assert.equal(steps,312);console.log(count,'opdrachtvarianten geslaagd, inclusief hints, opnieuw kiezen, hervatten en logboek.',messages.size,'reacties')
`)
