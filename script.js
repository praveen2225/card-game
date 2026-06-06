
let cards =[];
let sum = 0;
let message = "";
let isstart=true;
let isalive=true;
let hasblackjecked=false;
let messageEl =document.getElementById("textEl")
let Sum=document.getElementById("sum")
let Card=document.getElementById("cards")

function renderGame(){
if(sum<=20) {
    message = "😎 You can drag a card";

}else if(sum===21){
    message = "🥳 You got the winning points";
    hasblackjecked=true;
}else{
    message= "😭 You are out of the game";
    isalive = false;
}
messageEl.textContent=message;
Sum.textContent ="sum : "+ sum;
Card.textContent ="cards :" 
 for (let i=0;i<cards.length;i+=1){
       Card.textContent += cards[i] +" ";
}
}

function start(){
    if(isstart==true){
        let firstCard = randomNumber();
        let secondCard = randomNumber();
        cards.push(firstCard,secondCard);
        sum = cards[0]+cards[1]
        isstart=false;
        renderGame();
    }
}

function newCard(){
    if (hasblackjecked==false && isalive==true){
        let thirdcard = randomNumber();
        cards.push(thirdcard);
        sum += thirdcard;
        Card.textContent += cards;
        renderGame();
    }
}
function randomNumber() {
    let value = Math.floor(Math.random() * 12) + 1;
    if (value==1){
        return 11;
    }
    else if (value > 10){
        return 10;
    }else{
            return value;
    }
}
let player ={
     name : "Zoro" ,
     chips : 300
}
let playerEl = document.getElementById("playerEl")
playerEl.textContent =player.name + ": $"+player.chips;

