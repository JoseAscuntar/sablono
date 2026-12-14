card=document.querySelector("#card");

let ranks=["a","2","3","4","5","6","7","8","9","10","j","q","k"]
let suits=["H","D","C","S"]
setInterval(change_card, 10000)




function change_card(){
    let suit=suits[Math.floor(Math.random()*4)]
    let rank=ranks[Math.floor(Math.random()*13)]
    card.textContent=suit+rank
    console.log(suit + rank)
}