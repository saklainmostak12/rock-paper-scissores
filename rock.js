const buttons =document.querySelectorAll('button');
const resultEl =document.getElementById("result")
const playerscoreEl =document.getElementById("user-score")
const computerscoreEl =document.getElementById("computer-score")

let playerscore=0;
let computerscore=0;


buttons.forEach(button=>{
    button.addEventListener('click',()=>{
        

       const result =playround(button.id,computerplay());
       resultEl.textContent= result;
    })
});


function computerplay(){

    const choices=["rock","paper","scissors"];
    const randomechoice=Math.floor(Math.random()*choices.length);
    return choices[randomechoice];

}
function playround(playerselection,computerselestion){
    if(playerselection===computerselestion){

        return "it is a tie!";
    }
    else if(
      
        (playerselection==="rock"&&computerselestion==="scissors")||
        (playerselection==="paper"&&computerselestion==="rock")||
        (playerselection==="scissors"&&computerselestion==="paper")
    ){
        playerscore++ ;
        playerscoreEl.textContent=playerscore;
        return "You Win! "+playerselection +" beats "+computerselestion; 
    }
    else{
        computerscore++;
        computerscoreEl.textContent=computerscore;
        return "You lose! "+computerselestion+" beats "+playerselection;
    }
}