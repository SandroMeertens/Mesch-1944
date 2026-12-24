const fs=require('fs'),assert=require('assert');let elements={}
function Option(){};function el(){return {style:{},after(){},add(){},querySelector(){return el()},children:[],append(...a){this.children.push(...a)},replaceChildren(){this.children=[]},setAttribute(){},querySelectorAll(){return this.children},setCustomValidity(){},reportValidity(){},before(){},focus(){}}}
const document={createElement:el,getElementById:id=>elements[id]??=el(),querySelector:el}
eval(['story.js','dialoog.js','denkvragen.js','game.js'].map(x=>fs.readFileSync(x,'utf8').split("$('wind').onclick")[0]).join('\n')+`
modal=()=>{elements={}};closeModal=()=>{};save=()=>{};let steps=0;advance=()=>steps++;
illustration=()=>el();clueScene=()=>({title:'test'});peerQuestion=()=>'?';
const questions81=new Set(),answers81=new Set();for(const id of Object.keys(THINK))for(let n=0;n<3;n++){let {row}=branch78(SCENES[id],n);assert.equal(row.length,5);for(let r=0;r<2;r++){questions81.add(row[1+r]);answers81.add(row[3+r])}}assert.equal(questions81.size,66);assert.equal(answers81.size,66);
const used=new Set();let routes=0;
for(let start=0;start<4;start++){
 let totals=[];
 function visit(id,arr=[]){
 if(id==='finish'){assert.equal(arr.length,30);let distinct=new Set(arr).size;assert(distinct===30,id+' '+distinct);totals.push(distinct);routes++;return}
 const s=SCENES[id],p=id.endsWith('-keuze-4')?vervolg64(start,state.path,state.field[1].choice).image:s.image;
 const next=[...arr];function check(pic){if(!used.has(pic))assert(fs.existsSync(pic),pic);assert(!next.slice(-2).includes(pic),id+pic);assert(!next.includes(pic),id+" "+pic);used.add(pic)}
 check(p);next.push(p);let k=checkpoint(id);
 if(k>=0){let f='beelden/'+SPOT[spotKey(k)][0]+'.webp';check(f);next.push(f)}
 for(let o of s.options)if(THINK[id])for(let n=0;n<3;n++){let v='beelden/'+branch78(s,n).pic+'.webp';check(v);visit(o.to,[...next,v])}else visit(o.to,next)
 }
 state.start=start;for(let path of ['heg','wei'])for(let choice of [0,1]){state.path=path;state.field=[{},{choice}];visit(roots[start])}
 console.log(ROLES[start].name,totals.length,Math.min(...totals),Math.max(...totals),totals.reduce((a,b)=>a+b)/totals.length)
}
assert.equal(routes,27648);
for(let key of ["hek","gordijn","lamp","bocht","dorpel","sporen","inktvinger","ruiltafel","post","zorgpad","bankje","zijkant","treden","dekens","opbergen","buitenbank","vouw","bedrand","muurhaak","gang","stoep","luisteren","keuken","kelderlicht","sorteren","toog","drempel","tafel","borstel","servies","wasbekken","doorgang","water","linnen","vertrek","gebaar","schets","uitwisseling","briefpapier"])assert(used.has('beelden/'+key+'.webp'),key);
console.log(routes,used.size);`)
