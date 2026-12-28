const KEY='cgpa-v1', box=document.getElementById('semesters');
let data;
try{data=JSON.parse(localStorage.getItem(KEY))}catch(e){}
const blank=()=>({c:'',u:'',g:''});
if(!Array.isArray(data)||!data.length)data=[[blank(),blank(),blank()]];
const cls=g=>g>=4.5?'First Class':g>=3.5?'Second Class Upper':g>=2.4?'Second Class Lower':g>=1.5?'Third Class':g>=1?'Pass':'Below Pass';
function el(tag,props){return Object.assign(document.createElement(tag),props)}
function totals(list){let u=0,p=0;for(const r of list){const n=Number(r.u);if(Number.isInteger(n)&&n>=1&&n<=12&&r.g!==''){u+=n;p+=n*Number(r.g)}}return{u,p}}
function update(){
  let U=0,P=0;
  data.forEach((s,i)=>{const t=totals(s);U+=t.u;P+=t.p;document.getElementById('g'+i).textContent=t.u?`GPA: ${(t.p/t.u).toFixed(2)} (${t.u} units)`:'GPA: enter units and grades'});data.forEach((s,i)=>{if(s.some(r=>r.u!==''&&!(Number.isInteger(+r.u)&&r.u>=1&&r.u<=12)))document.getElementById('g'+i).textContent+=' ⚠ Units must be 1 to 12 (whole numbers)'});
  document.getElementById('total').textContent=U?`CGPA: ${(P/U).toFixed(2)}, ${cls(Number((P/U).toFixed(2)))} (${U} units)`:'CGPA: nothing entered yet';
  try{localStorage.setItem(KEY,JSON.stringify(data))}catch(e){}
}
function draw(){
  box.textContent='';
  data.forEach((s,i)=>{
    const a=el('article');a.append(el('h2',{textContent:'Semester '+(i+1)}));if(data.length>1)a.append(el('button',{textContent:'Remove semester',onclick:()=>{if(confirm('Remove Semester '+(i+1)+'?')){data.splice(i,1);draw()}}}));
    s.forEach((r,j)=>{
      const row=el('div',{className:'row'});
      const c=el('input',{value:r.c,placeholder:'Course code'});c.setAttribute('aria-label','Course code');
      const u=el('input',{type:'number',min:1,max:12,value:r.u,placeholder:'Units'});u.setAttribute('aria-label','Units');
      const g=el('select');g.setAttribute('aria-label','Grade');
      [['','Grade'],['5','A'],['4','B'],['3','C'],['2','D'],['1','E'],['0','F']].forEach(([v,t])=>g.add(new Option(t,v)));g.value=r.g;
      const x=el('button',{textContent:'✕',onclick:()=>{s.splice(j,1);draw()}});x.setAttribute('aria-label','Remove course');
      c.oninput=()=>{r.c=c.value;update()};u.oninput=()=>{r.u=u.value;update()};g.onchange=()=>{r.g=g.value;update()};
      row.append(c,u,g,x);a.append(row);
    });
    a.append(el('button',{textContent:'Add course',onclick:()=>{s.push(blank());draw()}}),el('p',{id:'g'+i}));
    box.append(a);
  });
  update();
}
document.getElementById('add').onclick=()=>{data.push([blank()]);draw()};
document.getElementById('reset').onclick=()=>{if(!confirm('Clear all entries?'))return;data=[[blank(),blank(),blank()]];draw()};
draw();
