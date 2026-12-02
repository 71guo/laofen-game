(function(root){const Play=typeof module!=='undefined'?require('./play.js'):root.CatPlay;const tasks=[
{i:8,action:'double',focus:[8],title:'先找最容易判断的色块',text:'每个色块必须有一只猫。先看高亮的小色块：它只有一格，因此没有其他可能。快速双击这一格，找到第一只老芬。',success:'第一只找到了！先从候选最少的地方下手，不需要猜。'},
{i:9,action:'single',focus:[9,10,11],title:'用找到的猫做排除',text:'第三行已经有老芬，每行只能有一只。所以这一行的其他格都可以排除。把高亮的三个空格全部画叉；可以逐格点，也可以按住滑过。',success:'这一行都排除好了：同一行不能再出现第二只猫。'},
{i:5,action:'single',focus:[4,5,12,13],title:'斜角相邻也要排除',text:'两只猫不能接触，斜角也算。高亮的四格都与猫上下或斜角贴邻，把它们全部画叉。点击或连续滑动都可以。',success:'懂了：猫四周相邻的格子都不能再放猫。'},
{i:1,action:'double',focus:[0,1],title:'把色块与列的规则连起来',text:'看第一行左边这个两格色块。第一列已有猫，因此左格不可能；这个色块又必须有一只猫。判断剩下哪格成立，再快速双击确认。',success:'这次是你用列规则排除后，推理出了色块的唯一候选。'},
{i:7,action:'double',focus:[4,5,6,7],title:'再找一行的唯一候选',text:'检查第二行：第一、第二列已经被猫占用；第三列贴着第一行的猫，也不能放。只剩哪个位置？快速双击确认。',success:'先逐个排除，再找唯一候选，这就是解题的基本方法。'},
{i:14,action:'double',focus:[12,13,14,15],title:'最后一只交给你',text:'现在看第四行。第一、第二、第四列都已有猫，每行必须有一只。用刚才的方法，自己确认最后一个位置。',success:'全部找齐！你完成的是一条真正的推理过程。'}];
class Lesson{constructor(){this.p={n:4,regions:[0,0,1,1,1,1,1,1,2,1,3,1,1,1,3,3],solution:[1,3,0,2]};this.round=new Play.Round(this.p);this.tasks=tasks}
complete(step){const t=tasks[step];return t.action==='single'?t.focus.every(i=>this.round.marks[i]===1):this.round.marks[t.i]===2}
act(step,i,kind,paint=false){const t=tasks[step];if(this.round.marks[i]===2)return'locked';if(!t.focus.includes(i))return'outside';if(kind==='single'){if(this.round.correct(i))return'candidate';if(paint&&this.round.marks[i]===1)return'locked';this.round.mark(i);return'marked'}if(t.action==='single')return'notes-first';if(!this.round.correct(i))return'check-rules';this.round.reveal(i);return'correct'}
}const api={Lesson};if(typeof module!=='undefined')module.exports=api;else root.CatTutorial=api;
})(typeof window!=='undefined'?window:globalThis);