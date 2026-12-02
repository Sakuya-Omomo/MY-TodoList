let hand1 = document.querySelector('.hour-hand');
let hand2 = document.querySelector('.min-hand');
let hand3 = document.querySelector('.second-hand');


addEventListener("keypress",function(x){
    if(x.which==13){
        hand1.classList.toggle("rotate2")
        hand2.classList.toggle("rotate")
        hand3.classList.toggle("rotate3")
    }
})