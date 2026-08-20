function Winner(){
    let win=false;
    for(let i=0;i<winCondtion.length;i++){
        const[a,b,c]=winCondtion[i];
        if(boardState[a]===""||boardState[b]===""||boardState[c]==="")continue;
        if(boardState[a]===boardState[b]&&boardState[a]===boardState[c]){
            win=true;
            break;
        }
    }
    return win;
}
let currentPlayer="X";
let gameActive=true;
let boardState=['','','','','','','','',''];

const winCondtion=[[0,1,2],[3,4,5],[6,7,8],
[0,3,6],[1,4,7],[2,5,8],
[0,4,8],[2,4,6]];

for(let i=1;i<10;i++){
    const id="cell"+i;
    const cell=document.getElementById(id);
    const boardIndex=i-1;

    cell.addEventListener("mouseenter",()=>{
      if(!gameActive||boardState[boardIndex]!=="")return;
      cell.textContent=currentPlayer;
      if(currentPlayer==="X"){
         cell.classList.add('hover-x');
      }
      else{
        cell.classList.add("hover-o");
      }
    });
    
    
    cell.addEventListener("mouseleave",()=>{
        cell.classList.remove("hover-x","hover-o");
        if(boardState[boardIndex]===""){
            cell.textContent="";
        }
    });


    cell.addEventListener("click",()=>{
      if(!gameActive||boardState[boardIndex]!=="")return;
      cell.textContent=currentPlayer;
      cell.classList.remove("hover-x","hover-o");
      if(currentPlayer==="X"){
         cell.classList.add('filled-x');
      }
      else{
        cell.classList.add("filled-o");
      }
      boardState[boardIndex]=currentPlayer;

     
       if(Winner()){
         gameActive=false;
          document.getElementById("btnBox").style.display="block";
         setTimeout(()=>alert(`${currentPlayer}胜利了！！！`),50);
         return;
         }
       if(!boardState.includes("")){
          gameActive=false;
           document.getElementById("btnBox").style.display="block";
          setTimeout(()=>alert("平局"),50);
          return;
         }

       if(currentPlayer==="X"){
        currentPlayer="O";
       }
       else{
        currentPlayer="X";
       }
    });
}
function resetGame() {
    gameActive = true;
    currentPlayer = 'X';
    boardState = ['', '', '', '', '', '', '', '', ''];
    
    for (let i = 1; i <= 9; i++) {
        const cell = document.getElementById('cell' + i);
        cell.textContent = '';
        cell.classList.remove('filled-x', 'filled-o', 'hover-x', 'hover-o');
        document.getElementById("btnBox").style.display="none";
    }
}





