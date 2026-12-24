// Draait alleen in het geïsoleerde proefvenster.
if(window!==parent)window.addEventListener('load',()=>{
 try{
 save=()=>{};load=()=>{};storageOK=true;setPlate=()=>({then(){}});preparePlate=()=>Promise.resolve();
 let seen=new Set(),excess=[],checks=0,turns=0;
 function check(id,p=$('panel')){
 if(p.id==='panel')fit();else layout79(p);
 const nav=p.querySelector('.turn79');if(nav)turns++;
 do{
 checks++;
 const r=p.getBoundingClientRect();
 const extra=Math.max(p.scrollHeight-p.clientHeight,p.scrollWidth-p.clientWidth,r.bottom-innerHeight,r.right-innerWidth,-r.left,-r.top);
 if(extra>2)excess.push(id+' +'+Math.round(extra));
 if(!nav||nav.lastChild.disabled)break;
 nav.lastChild.click()
 }while(true)
 }
 for(let n=0;n<4;n++)for(const pattern of [0,63,8,55]){
 state=fresh();state.path='heg';state.step=8;state.phase='approach';state.approach=Object.keys(APPROACHES).find(k=>APPROACHES[k].choices.some(o=>o.role===n));chooseRole(n);let bit=0;
 for(let j=0;j<24;j++){
 const s=SCENES[state.scene],k=checkpoint(s.id),q=thinkQuestion(s,state.choices);
 if(!seen.has(s.id)){seen.add(s.id);check(s.id)}
 if(k>=0){
 fieldwork(k,0);$('look').querySelector('button').click();check('kijk'+k,$('modal'));
 const way=pattern%2;
 $('decision').querySelectorAll('button')[way].click();check('leguit'+k,$('modal'));
 if(k===1){
  const acts=[[1-way,way,way],[2,way],[way,1-way],way?[0,1,2,0]:[1,2,0,1]][n];
  for(const x of acts){$('actions83').querySelectorAll('button')[x].click();check('opdracht'+n,$('modal'))}
  if(!$('reply83'))throw Error('Geen reactie op opdracht '+n);
  state.field[k].reply83=$('reply83').textContent
 }
 closeModal();
 Object.assign(state.field[k],{done:true,note:'Ik zag de mensen bij de huizen langs de weg.'})
 }
 if(q){
 showThink(s,0,q);$('denkOptions').querySelector('button').click();check('vraag'+s.id,$('modal'));closeModal();
 state.reasoning[s.id]=pattern%3;render();check('gesprek'+s.id);(state.talk78??={})[s.id]=pattern%2;render();check('antwoord'+s.id)
 }
 advance(s.options.length===1?0:(pattern>>bit++)&1)
 }
 check('afscheid');state.farewell72=2;render();check('einde');
 state.ownClue=0;state.peer='Mijn klasgenoot zag de soldaten op straat. '.repeat(6);state.team=['','','Wij zagen samen dat de mensen niet allemaal buiten stonden. '.repeat(6),''];
 for(let a=0;a<=5;a++){group(a);check('groep'+a,$('modal'));closeModal()}
 }
 parent.postMessage(seen.size+' scènes · '+checks+' metingen · '+turns+' keer bladeren · '+excess.length+' overschrijdingen '+[...new Set(excess)].slice(0,8).join(', '),'*')
 }catch(e){parent.postMessage('Fout '+e.message+' '+e.stack.slice(0,220),'*')}
})
