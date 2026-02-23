const SIZE = 4;
const TARGET = 1024;
let board, score, moved;
const boardEl = document.getElementById('board');
const scoreEl = document.getElementById('score');
const msgEl = document.getElementById('message');
const restartBtn = document.getElementById('restart');

function init() {
  board = Array.from({length: SIZE},()=>Array(SIZE).fill(0));
  score = 0;
  msgEl.textContent = '';
  spawn();
  spawn();
  render();
}

function spawn(){
  const empties = [];
  for(let r=0;r<SIZE;r++)for(let c=0;c<SIZE;c++)if(board[r][c]===0)empties.push([r,c]);
  if(!empties.length) return;
  const [r,c] = empties[Math.floor(Math.random()*empties.length)];
  board[r][c] = Math.random()<0.9?2:4;
}

function render(){
  boardEl.innerHTML='';
  for(let r=0;r<SIZE;r++){
    for(let c=0;c<SIZE;c++){
      const v = board[r][c];
      const tile = document.createElement('div');
      tile.className = 'tile ' + (v?('v'+v):'empty');
      tile.textContent = v||'';
      boardEl.appendChild(tile);
    }
  }
  scoreEl.textContent = '分数: ' + score;
}

function slideAndMerge(row){
  const arr = row.filter(x=>x);
  let gained = 0;
  for(let i=0;i<arr.length-1;i++){
    if(arr[i]===arr[i+1]){arr[i]*=2; gained+=arr[i]; arr[i+1]=0; i++;}
  }
  const res = arr.filter(x=>x);
  while(res.length<SIZE) res.push(0);
  return {row:res,gained};
}

function moveLeft(){
  moved=false;
  for(let r=0;r<SIZE;r++){
    const {row,gained} = slideAndMerge(board[r]);
    if(gained) score+=gained;
    for(let c=0;c<SIZE;c++) if(board[r][c]!==row[c]) moved=true;
    board[r]=row;
  }
}

function moveRight(){
  moved=false;
  for(let r=0;r<SIZE;r++){
    const rev = [...board[r]].reverse();
    const {row,gained} = slideAndMerge(rev);
    if(gained) score+=gained;
    const newRow = row.reverse();
    for(let c=0;c<SIZE;c++) if(board[r][c]!==newRow[c]) moved=true;
    board[r]=newRow;
  }
}

function transpose(m){
  const t = Array.from({length:SIZE},()=>Array(SIZE).fill(0));
  for(let i=0;i<SIZE;i++)for(let j=0;j<SIZE;j++)t[i][j]=m[j][i];
  return t;
}

function moveUp(){
  moved=false;
  board = transpose(board);
  moveLeft();
  board = transpose(board);
}

function moveDown(){
  moved=false;
  board = transpose(board);
  moveRight();
  board = transpose(board);
}

function movedAction(){
  if(moved){ spawn(); render(); checkGame(); }
}

function anyMovesLeft(){
  for(let r=0;r<SIZE;r++)for(let c=0;c<SIZE;c++){
    if(board[r][c]===0) return true;
    if(c<SIZE-1 && board[r][c]===board[r][c+1]) return true;
    if(r<SIZE-1 && board[r][c]===board[r+1][c]) return true;
  }
  return false;
}

function checkGame(){
  for(let r=0;r<SIZE;r++)for(let c=0;c<SIZE;c++) if(board[r][c]===TARGET){ msgEl.textContent='你赢了 🎉'; return; }
  if(!anyMovesLeft()){ msgEl.textContent='游戏结束'; }
}

window.addEventListener('keydown',e=>{
  if(msgEl.textContent) return; // finish state
  switch(e.key){
    case 'ArrowLeft': moveLeft(); break;
    case 'ArrowRight': moveRight(); break;
    case 'ArrowUp': moveUp(); break;
    case 'ArrowDown': moveDown(); break;
    case 'a': case 'A': moveLeft(); break;
    case 'd': case 'D': moveRight(); break;
    case 'w': case 'W': moveUp(); break;
    case 's': case 'S': moveDown(); break;
    default: return;
  }
  movedAction();
});

// touch support
let touchStartX=0,touchStartY=0;
boardEl.addEventListener('touchstart',e=>{ const t=e.touches[0]; touchStartX=t.clientX; touchStartY=t.clientY; });
boardEl.addEventListener('touchend',e=>{
  if(msgEl.textContent) return;
  const t=e.changedTouches[0]; const dx=t.clientX-touchStartX, dy=t.clientY-touchStartY;
  if(Math.abs(dx)>Math.abs(dy)){
    if(dx>30) moveRight(); else if(dx<-30) moveLeft(); else return;
  } else {
    if(dy>30) moveDown(); else if(dy<-30) moveUp(); else return;
  }
  movedAction();
});

restartBtn.addEventListener('click',init);

init();