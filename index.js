let cards=[] //array-ordered list of items
let sum = 0

let hasBlackJack = false
let isAlive = false
let message = ""

let messageEL = document.getElementById("messege_el")
let sum_el = document.getElementById("sum_el")
let card_el = document.getElementById("card_el")
let player={
name: "jimmy",
chips: 145,
}
let playerEL=document.getElementById("player-el")
playerEL.textContent=player.name+":$"+player.chips
function getRandomCard(){
    let random=Math.floor(Math.random()*13)+1
    if(random===11){
        return 11
    }
    else if(random>10){
        return 10
    }
    else{
    return random 
    }
}
function startgame(){
    let firstCard = getRandomCard()
    let secondCard = getRandomCard()
    cards=[firstCard,secondCard]
    sum=firstCard+secondCard
    isAlive=true
    rendergame()
}
function rendergame(){
    card_el.textContent = "Cards:"
    for(let i=0;i<cards.length;i+=1){
     card_el.textContent +=cards[i]+" "
    }

    sum_el.textContent = "Sum: " + sum
    

    if (sum <= 20) {
        message = "Do you want to draw a new card?"
    } 
    else if (sum === 21) {
        message = "Wohoo! You've got Blackjack!"
        hasBlackJack = true
    } 
    else {
        message = "You're out of the game!"
        isAlive = false
    }

    messageEL.textContent = message
}
function newcard(){
    if(isAlive===true && hasBlackJack===false){
    

   console.log("drawing a new card from deck!")
   let card=getRandomCard()
   sum+=card
   //push the card to the cards array
   cards.push(card)
   console.log(cards)
   rendergame()
}
}
