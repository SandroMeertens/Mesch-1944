const vm=require('vm'),fs=require('fs'),assert=require('assert');
const dom={},node=()=>({value:'',children:[],append(a){this.children.push(a)},querySelector:()=>({focus(){}})});
const c={location:{hash:""},assert,window:{scrollTo(){}},document:{getElementById:id=>dom[id]??=node(),createElement:node},localStorage:{getItem:k=>k.includes('mesch')?'{"finished":true,"clues":[{"text":"test"}]}':null,setItem(){}}};
vm.runInNewContext(fs.readFileSync('museum.js','utf8')+`
create(0,"4173");for(let i=0;i<5;i++){chapter(i);observed(i,0);assert(!s.seen);["deur","raam","steen","Wat zie jij hier nog?"].forEach((value,j)=>el("d"+j).oninput({target:{value}}));observed(i,0);assert(s.seen[i]);s.picks[i]=0;write(i);el("note").value="Dit is mijn eigen uitleg";keep(i);book();assert(el("page").innerHTML.includes("deur / raam / steen"));s.seen=null}
for(let seat=0;seat<2;seat++)for(let a=0;a<32;a++)for(let b=0;b<32;b++){
 s={id:'4173',seat,picks:a.toString(2).padStart(5,'0').split('').map(Number),notes:Array(5).fill('logboek'),q:'Wat gebeurde er in Mesch?',answers:[]};
 const p={seat:1-seat,picks:b.toString(2).padStart(5,'0').split('').map(Number)};
 el('other').value=code(s);merge();assert(!s.partner);
 el('other').value=code(p);merge();assert.deepStrictEqual(s.partner.picks,p.picks);
 for(let i=0;i<5;i++){assert.notEqual(card(i)[0],card(i,p.seat,p.picks[i])[0]);assert(card(i)[2]);present(i);s.answers[i]='Wij onderzochten samen deze vraag';next(i)}
 showMuseum();assert(!el('page').innerHTML.includes('Afdrukken'));s.slot='Wij leggen met twee voorbeelden uit hoe de oorlog het gewone leven veranderde.';showMuseum();
 assert(el('page').innerHTML.includes('Afdrukken'))
}
`,c);console.log('2048 combinaties, 5 hoofdstukken en presentatie OK')
