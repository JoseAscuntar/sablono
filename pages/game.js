displayed_card=document.querySelector("#card");
catch_button=document.querySelector("#catch")


catch_button.addEventListener("click", () => catch_hand() )
let ranks=["a","2","3","4","5","6","7","8","9","10","j","q","k"]
let suits=["H","D","C","S"]
let deck=[[],[],[],[]]
fill_deck()
setInterval(change_card, 5000)
let history=["Ca","nothinghere"];


function change_card(){
    let suit=Math.floor(Math.random()*4)
    let rank=Math.floor(Math.random()*deck[suit].length)

    displayed_card.textContent= deck[suit][rank]
    console.log( deck[suit][rank])
    history.unshift(deck[suit][rank])
    deck[suit].splice(rank, 1)
}

function catch_hand(){
    if(history.length<1){
        displayed_card.textContent="WAIT!"
        return
    }
    if (history[0].charAt(1) == history[1].charAt(1) || history[0].charAt(1) == history[2].charAt(1)){
        displayed_card.textContent="You Win!"    
    }else{
        console.log(history[0].charAt(1))
        console.log(history[1].charAt(1))
        console.log(history.length)
        displayed_card.textContent="WAIT!"   
    }
    fill_deck()
}

function fill_deck(){
    let suit_count=0;
    deck=[[],[],[],[]]
    deck.forEach(suit_scale => {
        ranks.forEach(rank =>{
            suit_scale.push(suits[suit_count] + rank)
        })
        suit_count++;
    })
    console.log(deck)
}