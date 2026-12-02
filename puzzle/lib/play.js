(function(root){
class Round{
 constructor(p,s){this.p=p;this.marks=Array(p.n*p.n).fill(0);this.mistakes=0;this.hintUsed=0;this.history=[];if(s){this.mistakes=Math.max(0,s.mistakes||0);this.hintUsed=Math.min(3,Math.max(0,s.hintUsed||0));if(s.marks?.length===this.marks.length)this.marks=s.marks.map((v,i)=>v===2?(this.correct(i)?2:0):v===3?(!this.correct(i)?3:0):v===1?1:0)}}
 correct(i){return Number.isInteger(i)&&i>=0&&i<this.marks.length&&this.p.solution[Math.floor(i/this.p.n)]===i%this.p.n}
 get found(){return this.marks.filter(v=>v===2).length}get won(){return this.found===this.p.n}get score(){return Math.max(0,1000+(this.found-this.hintUsed)*100-this.mistakes*100-this.hintUsed*50)}
 mark(i){if(this.won||this.marks[i]>=2)return false;this.history.push({i,old:this.marks[i]});this.marks[i]=this.marks[i]===1?0:1;return true}
 reveal(i){if(this.won||this.marks[i]>=2)return 'locked';if(this.correct(i)){this.marks[i]=2;return 'correct'}this.marks[i]=3;this.mistakes++;return 'wrong'}
 undo(){while(this.history.length){const h=this.history.pop();if(this.marks[h.i]<2){this.marks[h.i]=h.old;return true}}return false}
 clear(){this.history=[];this.marks=this.marks.map(v=>v===1?0:v)}
 hint(){if(this.won||this.hintUsed>=3)return -1;const i=this.p.solution.map((c,r)=>r*this.p.n+c).find(i=>this.marks[i]!==2);if(i===undefined)return -1;this.hintUsed++;this.marks[i]=2;return i}
 pack(){return{marks:this.marks,mistakes:this.mistakes,hintUsed:this.hintUsed}}
}
class Taps{
 constructor(single,double,schedule=(fn,ms)=>setTimeout(fn,ms),cancel=id=>clearTimeout(id)){this.single=single;this.double=double;this.schedule=schedule;this.cancel=cancel;this.pending=null}
 tap(i,t){if(this.pending&&this.pending.i===i&&t-this.pending.t<=330){this.cancel(this.pending.timer);this.pending=null;this.double(i);return}this.flush();const p={i,t};p.timer=this.schedule(()=>{if(this.pending===p){this.pending=null;this.single(i)}},330);this.pending=p}
 flush(){if(this.pending){this.cancel(this.pending.timer);const i=this.pending.i;this.pending=null;this.single(i)}}
 reset(){if(this.pending)this.cancel(this.pending.timer);this.pending=null}
}
function bind(el,single,double,paint=single){
const taps=new Taps(single,double);let down=null,lastPointer=-Infinity;const index=e=>{const node=e.target?.closest('[data-index]');return node&&el.contains(node)?Number(node.dataset.index):null};
function line(x,y){const d=down,dist=Math.hypot(x-d.lx,y-d.ly),steps=Math.max(1,Math.ceil(dist/6));for(let k=0;k<=steps;k++){const node=document.elementFromPoint(d.lx+(x-d.lx)*k/steps,d.ly+(y-d.ly)*k/steps),i=index({target:node});if(i!==null&&!d.seen.has(i)){d.seen.add(i);paint(i)}}d.lx=x;d.ly=y}
el.addEventListener('pointerdown',e=>{if(e.isPrimary===false||e.button>0)return;const i=index(e);if(i===null)return;down={i,x:e.clientX,y:e.clientY,lx:e.clientX,ly:e.clientY,id:e.pointerId,t:performance.now(),moved:false,seen:new Set()};el.setPointerCapture?.(e.pointerId)});
el.addEventListener('pointermove',e=>{if(!down||down.id!==e.pointerId)return;if(!down.moved&&Math.hypot(e.clientX-down.x,e.clientY-down.y)>10){down.moved=true;taps.reset()}if(down.moved){e.preventDefault();line(e.clientX,e.clientY)}});
el.addEventListener('pointerup',e=>{if(!down||down.id!==e.pointerId)return;const d=down;lastPointer=performance.now();if(d.moved)line(e.clientX,e.clientY);down=null;el.releasePointerCapture?.(e.pointerId);if(!d.moved&&lastPointer-d.t<500){e.preventDefault();taps.tap(d.i,lastPointer)}});
el.addEventListener('pointercancel',()=>{down=null;taps.reset()});el.addEventListener('dblclick',e=>e.preventDefault());el.addEventListener('click',e=>{if(e.detail===0&&performance.now()-lastPointer>500){const i=index(e);if(i!==null)taps.tap(i,performance.now())}});
el.addEventListener('keydown',e=>{const i=index(e);if(i===null)return;if(e.key==='Enter'){e.preventDefault();taps.reset();double(i)}else if(e.key===' '){e.preventDefault();taps.reset();single(i)}});document.addEventListener('visibilitychange',()=>{if(document.hidden){down=null;taps.reset()}});return taps}
const api={Round,Taps,bind};if(typeof module!=='undefined')module.exports=api;else root.CatPlay=api;
})(typeof window!=='undefined'?window:globalThis);

