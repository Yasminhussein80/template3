// scrolling count
let nums=document.querySelectorAll(".states .box .number");
let section=document.querySelector(".states");
let started=false // not started

window.onscroll=function(){
    if(window.scrollY>=section.offsetTop){
        if(!started){
            nums.forEach((num)=> startcount(num));
        }
        started=true;
    }
}
function startcount(el){
    let goal=el.dataset.goal;
    let count=setInterval(()=>{
        el.textContent++;
        if(el.textContent==goal){
            clearInterval(count);
        }
    },2000/goal)
};


//calender countdown
let countdown =new Date("dec 31, 2025 23:59:59").getTime();

let counter=setInterval(()=>{
    //date now
    let dateNow= new Date().getTime();
    let dateDiff =countdown-dateNow;
    
    //get time units
    let days= Math.floor(dateDiff/(1000*60*60*24));
    let hours= Math.floor(dateDiff%(1000*60*60*24)/(1000*60*60));
    let minutes= Math.floor(dateDiff%(1000*60*60)/(1000*60));
    let seconds= Math.floor(dateDiff%(1000*60)/(1000));

    document.getElementById("days").innerHTML= days <10? `0${days}`:days;
    document.getElementById("hours").innerHTML= hours <10? `0${hours}`:hours;
    document.getElementById("minutes").innerHTML= minutes <10? `0${minutes}`:minutes;
    document.getElementById("seconds").innerHTML= seconds <10? `0${seconds}`:seconds;
},1000);
