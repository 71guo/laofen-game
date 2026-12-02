(function(root){
function rng(seed){let a=seed>>>0;return()=>{a+=0x6D2B79F5;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
function solve(reg,n,limit=2){let out=[],cols=new Set(),zones=new Set(),p=[];function go(r){if(out.length>=limit)return;if(r===n){out.push(p.slice());return}for(let c=0;c<n;c++){let z=reg[r*n+c];if(cols.has(c)||zones.has(z)||(r&&Math.abs(p[r-1]-c)<=1))continue;cols.add(c);zones.add(z);p.push(c);go(r+1);p.pop();cols.delete(c);zones.delete(z)}}go(0);return out}
function make(seed,n){const random=rng(seed),shuffle=a=>a.sort(()=>random()-.5);for(let attempt=0;attempt<3000;attempt++){let order=shuffle(Array.from({length:n},(_,i)=>i)),sol=[];function place(r){if(r===n)return true;for(const c of shuffle(order.slice()))if(!sol.includes(c)&&(!r||Math.abs(sol[r-1]-c)>1)){sol.push(c);if(place(r+1))return true;sol.pop()}return false}if(!place(0))continue;let reg=Array(n*n).fill(-1);sol.forEach((c,r)=>reg[r*n+c]=r);const weights=Array.from({length:n},()=>Math.pow(random(),4)+.002);let empty=n*n-n;while(empty){let moves=[];for(let i=0;i<reg.length;i++)if(reg[i]!==-1){let r=Math.floor(i/n),c=i%n;for(const j of [r?i-n:-1,r<n-1?i+n:-1,c?i-1:-1,c<n-1?i+1:-1])if(j>=0&&reg[j]===-1)moves.push([j,reg[i]])}let total=moves.reduce((a,m)=>a+weights[m[1]],0),pick=random()*total;let chosen=moves[moves.length-1];for(const m of moves){pick-=weights[m[1]];if(pick<=0){chosen=m;break}}let [i,z]=chosen;if(reg[i]===-1){reg[i]=z;empty--}}let s=solve(reg,n);if(s.length===1)return{n,regions:reg,solution:s[0],seed}}
throw Error('generation retry');}
function conflicts(marks,p){let cats=[];marks.forEach((v,i)=>{if(v===2)cats.push(i)});const bad=new Set();for(let a=0;a<cats.length;a++)for(let b=a+1;b<cats.length;b++){let i=cats[a],j=cats[b],r=Math.floor(i/p.n),s=Math.floor(j/p.n),c=i%p.n,d=j%p.n;if(r===s||c===d||p.regions[i]===p.regions[j]||(Math.abs(r-s)<=1&&Math.abs(c-d)<=1)){bad.add(i);bad.add(j)}}return[...bad]}

function assess(p){
 const n=p.n,active=new Set(Array.from({length:n*n},(_,i)=>i)),found=new Set();let singles=0,links=0,passes=0;
 const groups=[];for(let k=0;k<n;k++){groups.push(Array.from({length:n},(_,c)=>k*n+c));groups.push(Array.from({length:n},(_,r)=>r*n+k));groups.push(p.regions.flatMap((z,i)=>z===k?[i]:[]))}
 const touches=(a,b)=>Math.floor(a/n)===Math.floor(b/n)||a%n===b%n||p.regions[a]===p.regions[b]||(Math.abs(Math.floor(a/n)-Math.floor(b/n))<=1&&Math.abs(a%n-b%n)<=1);
 for(let loop=0;loop<n*n;loop++){let changed=false;passes++;
 for(const g of groups){if(g.some(i=>found.has(i)))continue;const a=g.filter(i=>active.has(i));if(a.length===1){const q=a[0];found.add(q);for(const i of active)if(i!==q&&touches(i,q))active.delete(i);singles++;changed=true}}
 if(found.size===n)break;
 if(!changed)for(const g of groups){if(g.some(i=>found.has(i)))continue;const a=g.filter(i=>active.has(i));if(a.length<2)continue;for(const h of groups){if(h===g||h.some(i=>found.has(i)))continue;const hs=new Set(h);if(a.every(i=>hs.has(i))){const gs=new Set(g);let removed=0;for(const i of h)if(!gs.has(i)&&active.delete(i))removed++;if(removed){links++;changed=true}}}}
 if(!changed)break;
 }
 const unresolved=n-found.size,score=unresolved*100+links*10+passes;
 return{score,singles,links,unresolved,passes,label:unresolved?'挑战':links?'进阶':'轻松'};
}
function generate(seed,n=9,stage=1){const target=stage<=3?0:stage<=6?1:(stage-7)%3;const pool=[];for(let i=0;i<240;i++){const p=make((seed+Math.imul(i,2654435761))>>>0,n);p.difficulty=assess(p);if((target===0&&p.difficulty.score<=3)||(target===1&&!p.difficulty.unresolved&&p.difficulty.links>0)||(target===2&&p.difficulty.unresolved>0))return p;pool.push(p)}pool.sort((a,b)=>a.difficulty.score-b.difficulty.score);return pool[target===0?0:target===1?Math.floor(pool.length/2):pool.length-1]}

const api={rng,solve,make,assess,generate,conflicts,won:(m,p)=>m.filter(v=>v===2).length===p.n&&!conflicts(m,p).length};if(typeof module!=='undefined')module.exports=api;else root.CatPuzzle=api;
})(typeof window!=='undefined'?window:globalThis);
