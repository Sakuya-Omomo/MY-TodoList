/*-------------------------------------------カレンダー----------------------------------------------*/
let BigMonth=document.getElementById('BigMonth');
let SmallDay=document.getElementById('SmallDay');

updateBigMonth();

function updateBigMonth (){
    let date = new Date();
    let FullYear = date.getFullYear();
    let month = date.getMonth();
    let months =month+1
    BigMonth.innerText = `${FullYear}年${months}月`
    console.log(BigMonth);
    setTimeout(updateBigMonth,144000000);}


/* new Date(); */
let today = new Date();
const year = today.getFullYear();
const month = today.getMonth();
const Dates = today.getDate();

let firstDay = new Date(year, month, 1).getDay();
    
let lastDate = new Date(year, month + 1 , 0).getDate();

let days = document.getElementById("days");

let plans = document.getElementById("plans");

for (let i = 0; i < firstDay; i++) {
    days.innerHTML += "<div></div>";
}

for (let i = 1; i <= lastDate; i++) {
    days.innerHTML += `<div id='${i}'>${i}<h5></h5><div/>`;
    if(i === Dates){
        document.getElementById(i).style.color = 'black';
        document.getElementById(i).style.border = '3px dotted black'
        document.getElementById(i).style.backgroundColor = 'white';
    }
}

for (let i =1; i <= lastDate; i++) {
    
}

/*-----------------------------------------時計------------------------------------------*/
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

let selectWc = document.getElementById('Cwc');
let selectMh = document.getElementById('Cmonth');
let selectDate = document.getElementById('Cdate');
let selecthour = document.getElementById('Chour');
let selectMin = document.getElementById('Cmin');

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
        choiceMh-1,
        choiceDate,
        choiceHour,
        choiceMin
    );
    if(choiceWc===398 ||
         choiceMh===398 ||
         choiceDate===398 ||
         choiceHour===398 ||
         choiceMin===398
    ){ let alert2 = document.querySelector('.alertN');
        alert2.style.color = 'black';
        setTimeout(() => {alert2.style.color = 'transparent';}, 1000);}else{
            if (ChoiceDate>SerchNowDate){
                console.log('予定を追加しました。')            
                let selectMinute = document.getElementById('Cmin');
                let angle7 = Number(selectMinute.value);
        let alert1 = document.querySelector('.alertS');
        if(angle7===398){
            hand5.style.backgroundColor = 'transparent'
        }else{
            let minutes = angle7; 
            let angle5 = minutes*6
            hand5.style.transform = `rotate(${angle5}deg)`;
            hand5.style.backgroundColor = 'red';
        }
        let selectHour = document.getElementById('Chour');
        let angle6= Number(selectHour.value);
        if(angle6===398){

        }else{
            let Hours = angle6; 
            let angle4 = Hours*30
            hand4.style.transform = `rotate(${angle4}deg)`;
            hand4.style.backgroundColor = 'red';
            alert1.style.color = 'black';
            setTimeout(() => {alert1.style.color = 'transparent';}, 1000);
        }

    }else{
        console.log('予定を追加できません。')
        let alert2 = document.querySelector('.alertN');
        hand4.style.backgroundColor = 'transparent'
        hand5.style.backgroundColor = 'transparent'
        alert2.style.color = 'black';
        setTimeout(() => {alert2.style.color = 'transparent';}, 1000);

    }}})

const savedSchedule = localStorage.getItem("schedule");




// days.innerHTML += `<h2>a</h2>`;


