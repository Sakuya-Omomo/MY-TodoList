let hand1 = document.querySelector('.hour-hand');
let hand2 = document.querySelector('.min-hand');
let hand3 = document.querySelector('.second-hand');


function updatehour(){
    let date = new Date;
    let hours = date.getHours();
    let minutes = date.getMinutes();
    let angle = (hours+minutes/60)*30
    hand1.style.transform = `rotate(${angle}deg)`;
}

setInterval(updatehour, 1000);

function updateminute(){
    let date = new Date();
    let minutes = date.getMinutes();
    let angle2 = minutes*6
    hand2.style.transform = `rotate(${angle2}deg)`;
}

setInterval(updateminute, 1000);

function updatetime() {
    let date = new Date();
    let seconds = date.getSeconds();
    let angle3 = seconds * 6;
    hand3.style.transform = `rotate(${angle3}deg)`;
    console.log(angle3);
}

setInterval(updatetime, 1000);