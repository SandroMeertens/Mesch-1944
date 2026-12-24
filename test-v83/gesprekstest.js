const fs=require('fs'),assert=require('assert');let elements={}
function Option(){};function el(){return {classList:{add(){}},style:{},after(){},add(){},querySelector(){return el()},children:[],append(...a){this.children.push(...a)},replaceChildren(){this.children=[]},setAttribute(){},querySelectorAll(){return this.children},setCustomValidity(){},reportValidity(){},before(){},focus(){}}}
const document={createElement:el,getElementById:id=>elements[id]??=el(),querySelector:el}
const game=fs.readFileSync('game.js','utf8');
eval(['story.js','dialoog.js','denkvragen.js'].map(x=>fs.readFileSync(x,'utf8')).join('\n')+game.split("$('wind').onclick")[0]+game.slice(game.indexOf('function detour78('))+`
let count=0,img,body;
setPlate=url=>{img=url;return {then(){}}};save=()=>{};render=()=>{};panelContent=(k,t,b)=>body=b;
for(let id of Object.keys(THINK))for(let which=0;which<THINK[id].length;which++)for(let n=0;n<3;n++)for(let i=0;i<2;i++){
 state=fresh();state.scene=id;state.choices=[{scene:id[0]+'-keuze-'+id.at(-1),option:which}];state.reasoning[id]=n;
 const s=SCENES[id];elements={};detour78(s,n);assert(fs.existsSync(img));assert(!body.includes('undefined'));$('panel').children.at(-1).children[i].onclick();assert.equal(state.talk78[id],i);
 elements={};detour78(s,n);assert(!body.includes('undefined'));let next=-1;advance=x=>next=x;$('panel').children.at(-1).children[0].onclick();assert.equal(next,0);count++;
 let log81="";modal=(t,b)=>log81=b;state.phase="scene";showLogbook(1);const row81=branch78(s,n).row;assert(log81.includes(escapeHtml(row81[1+i])));assert(log81.includes(escapeHtml(row81[3+i])));
}
console.log(count,'gespreksvarianten geslaagd')
`)
