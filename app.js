let allBoxes = document.querySelectorAll("section div");
let playerX = 'X';
let playerO = 'O';
let nextTurn = false;
let restartBtn = document.querySelector("#restart");
let boxArea = document.querySelector('section')
let winningCombos = [

    [0, 1, 2],
    [3, 4, 5],     // ჰორიზონტალური
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],    // ვერტიკალური
    [2, 5, 8],
    [0, 4, 8],    // დიაგონალი
    [2, 4, 6]
]
// console.log(winningCombos);

let playerXindex = [];            // X ინდექსები
let playerOindex = [];            // O ინდექსები




allBoxes.forEach((box,index) => {
    box.addEventListener('click',function(){
 

   
          if(nextTurn == false){
            box.innerHTML = playerX;
            nextTurn = true;
            playerXindex.push(index);
           
            if(getWinningPlayer(playerXindex)){
           
               alert(`${playerX} Wins !!!`);
               boxArea.style.pointerEvents = 'none';
            }
            else if(playerXindex.length + playerOindex.length == 9){
                 alert('ფრე')
            }
          }
          else{
            box.innerHTML = playerO;
            nextTurn = false;
            playerOindex.push(index);
          
            if(getWinningPlayer(playerOindex)){
         
                alert(`${playerO} Wins !!!`);
                boxArea.style.pointerEvents = 'none';
            }
            else if(playerXindex.length + playerOindex.length == 9){
                alert('ფრე')
           }
          }

    }, {once:true});
})

function getWinningPlayer(array){

    

   return winningCombos.some(combo => {
  
        return  combo.every(i => array.includes(i));

    })
 
}


restartBtn.addEventListener('click',function(){
    location.reload();
})
// let list = [0,1,2];
// let playerXIndex = [0,3,1,2];


// console.log(list.every(element => playerXIndex.includes(element)));


