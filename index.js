let hand1 = document.querySelector('.hour-hand');
let hand2 = document.querySelector('.min-hand');
let hand3 = document.querySelector('.second-hand');


setInterval(function updatehour(){
    let date = new Date;
    let hours = date.getHours();
    let minutes = date.getMinutes();
    let angle = (hours+minutes/60 )*30
    hand1.style.transform = `rotate(${angle}deg)`;
}, 1000);

setInterval(function updateminute(){
    let date = new Date();
    let minutes = date.getMinutes();
    let seconds =date.getSeconds();
    let angle2 = (minutes+seconds/60)*6
    hand2.style.transform = `rotate(${angle2}deg)`;
}, 1000);

setInterval(function updatetime() {
    let date = new Date();
    let seconds = date.getSeconds();
    let angle3 = seconds*6
    hand3.style.transform = `rotate(${angle3}deg)`;
}, 1000);

let showdate = document.querySelector('.Daydate')

function updateday (){
    let date = new Date();
    let day = date.getDate();
    let month = date.getMonth();
    let months =month+1
    let year = date.getFullYear();
    showdate.innerText = `${year}年${months}月${day}日`
    setTimeout(updateday,144000000);
}

updateday();

let hand4 = document.querySelector('.hour-redhand');
let hand5 = document.querySelector('.min-redhand');
let hand6 = document.querySelector('.second-redhand');

let selectHour = document.getElementById('Chour');

selectHour.addEventListener('change', function() {
    let angle6= Number(selectHour.value);
    if(angle6===398){
        hand4.style.backgroundColor = 'transparent'
    }else{
        let Hours = angle6; 
        let angle4 = Hours*30
        hand4.style.transform = `rotate(${angle4}deg)`;
        hand4.style.backgroundColor = 'red';
    }
});


let selectMinute = document.getElementById('Cmin');

selectMinute.addEventListener('change',function() {
    let angle7 = Number(selectMinute.value);
    if(angle7===398){
        hand5.style.backgroundColor = 'transparent'
    }else{
        let minutes = angle7; 
        let angle5 = minutes*6
        hand5.style.transform = `rotate(${angle5}deg)`;
        hand5.style.backgroundColor = 'red';
    }
});

let selectWc = document.getElementById('Cwc');
let selectMh = document.getElementById('Cmonth');
let selectDate = document.getElementById('Cdate');
let selecthour = document.getElementById('Chour');
let selectMin = document.getElementById('Cmin')
let SerchNowDate = new Date();
let addBtn = document.getElementById('Send-sc')
addBtn.addEventListener('click',function(){
    let choiceWc = Number(selectWc.value);
    let choiceMh = Number(selectMh.value);
    let choiceDate = Number(selectDate.value);
    let choiceHour = Number(selecthour.value);
    let choiceMin = Number(selectMin.value);
    let ChoiceDate = new Date(
        choiceWc,
        choiceMh,
        choiceDate,
        choiceHour,
        choiceMin
    );
    if (ChoiceDate>SerchNowDate){
        console.log('予定を追加しました。')
    }else{
        console.log('予定を追加できません。')
    }
})