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

/*-------------------------------------------カレンダー----------------------------------------------*/
let BigMonth=document.getElementById('BigMonth');
let SmallDay=document.getElementById('SmallDay');

updateBigMonth();

function updateBigMonth (){
    let date = new Date();
    let month = date.getMonth();
    let months =month+1
    BigMonth.innerText = months
    console.log(BigMonth);
    setTimeout(updateBigMonth,144000000);}

updateSmallDay();

function updateSmallDay (){
    let date = new Date();
    let Day = date.getDate();
    SmallDay.innerText = Day
    setTimeout(updateSmallDay,144000000);}


let data = document.querySelector('.data');

let Day1  = document.getElementById('1');
let Day2 = document.getElementById('2');
let Day3 = document.getElementById('3');
let Day4 = document.getElementById('4');
let Day5 = document.getElementById('5');
let Day6 = document.getElementById('6');
let Day7 = document.getElementById('7');
let Day8 = document.getElementById('8');
let Day9 = document.getElementById('9');
let Day10 = document.getElementById('10');
let Day11 = document.getElementById('11');
let Day12 = document.getElementById('12');
let Day13 = document.getElementById('13');
let Day14 = document.getElementById('14');
let Day15 = document.getElementById('15');
let Day16 = document.getElementById('16');
let Day17 = document.getElementById('17');
let Day18 = document.getElementById('18');
let Day19 = document.getElementById('19');
let Day20 = document.getElementById('20');
let Day21 = document.getElementById('21');
let Day22 = document.getElementById('22');
let Day23 = document.getElementById('23');
let Day24 = document.getElementById('24');
let Day25 = document.getElementById('25');
let Day26 = document.getElementById('26');
let Day27 = document.getElementById('27');
let Day28 = document.getElementById('28');
let Day29 = document.getElementById('29');
let Day31 = document.getElementById('31');