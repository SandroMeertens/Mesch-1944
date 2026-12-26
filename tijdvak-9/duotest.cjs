const vm=require('vm'),fs=require('fs'),assert=require('assert');
const dom={},node=()=>({value:'',children:[],append(a){this.children.push(a)},querySelector:()=>({focus(){}})});
const c={location:{hash:""},assert,window:{scrollTo(){}},document:{getElementById:id=>dom[id]??=node(),createElement:node},localStorage:{getItem:k=>k.includes('mesch')?'{"finished":true,"clues":[{"text":"test"}]}':null,setItem(){}}};
vm.runInNewContext(fs.readFileSync('museum.js','utf8')+`
assert(!/[?]|start[(]|<input|<textarea/.test(el('page').innerHTML));assert(el('page').innerHTML.includes('Loop mee'));atBorder();assert(el('page').innerHTML.includes('Volg de grens'));
for(let a=0;a<32;a++)for(let b=0;b<32;b++){
 const tracks=[];
 for(let seat=0;seat<2;seat++){
  s=null;start(seat);const route=[];
  for(let i=0;i<5;i++){
   choose(((seat?b:a)>>i)&1);home();const h=el('page').innerHTML;
   assert(!/<input|<textarea/.test(h));assert(h.includes('Blad '+pages[i]));
   route.push(h.split('<h2')[1].split('</h2>')[0]);advancePaper(i)
  }
  assert(el('page').innerHTML.includes('groep 6'));tracks.push(route)
 }
 tracks[0].forEach((t,i)=>assert.notEqual(t,tracks[1][i]))
}
`,c);console.log('1024 tweetallen met eigen sporen zonder invulvelden OK')
