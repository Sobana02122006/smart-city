// ==========================================
// SMARTCITYX DASHBOARD JAVASCRIPT
// ==========================================


// ==========================================
// LIVE CLOCK
// ==========================================

function updateClock() {

    const clock = document.getElementById("clock");

    if (!clock) return;

    const now = new Date();

    clock.innerHTML = now.toLocaleTimeString();

}

setInterval(updateClock, 1000);

updateClock();


// ==========================================
// AI CITYBOT MESSAGES
// ==========================================

const aiMessage = document.getElementById("aiMessage");

const messages = [

    "🚦 Traffic flow is smooth in North Zone.",

    "💧 Water level is stable across all sectors.",

    "⚡ Solar energy production increased by 12%.",

    "🌿 Air Quality Index is GOOD today.",

    "🚨 Emergency services are active 24/7.",

    "📡 IoT sensors are monitoring the city.",

    "🤖 AI recommends optimizing traffic signals."

];

let msg = 0;

if(aiMessage){

setInterval(()=>{

msg++;

if(msg>=messages.length){

msg=0;

}

aiMessage.innerHTML=messages[msg];

},4000);

}


// ==========================================
// REVEAL ANIMATION
// ==========================================

const reveals=document.querySelectorAll(

".card,.status-card,.chart-card,.quick-grid a,.ai-box,.recommend-box,.activity"

);

window.addEventListener("scroll",reveal);

function reveal(){

reveals.forEach(box=>{

const top=box.getBoundingClientRect().top;

if(top<window.innerHeight-100){

box.classList.add("show");

}

});

}

reveal();


// ==========================================
// COUNTER ANIMATION
// ==========================================

const counters=document.querySelectorAll(".card h2");

let started=false;

window.addEventListener("scroll",()=>{

const section=document.querySelector(".cards");

if(!section) return;

const position=section.getBoundingClientRect().top;

if(position<window.innerHeight && !started){

started=true;

animateCounter();

}

});

function animateCounter(){

const values=[1245,89,72,42];

counters.forEach((counter,index)=>{

let count=0;

const target=values[index];

const timer=setInterval(()=>{

count++;

if(index===0){

counter.innerHTML=count;

}

else if(index===1){

counter.innerHTML=count+"%";

}

else if(index===2){

counter.innerHTML=count+"%";

}

else{

counter.innerHTML=count;

}

if(count>=target){

clearInterval(timer);

}

},5);

});

}


// ==========================================
// PROGRESS BAR ANIMATION
// ==========================================

const bars=document.querySelectorAll(".progress-bar");

bars.forEach(bar=>{

const width=bar.style.width;

bar.style.width="0%";

setTimeout(()=>{

bar.style.transition="2s";

bar.style.width=width;

},500);

});


// ==========================================
// DARK MODE
// ==========================================

const themeBtn=document.getElementById("themeBtn");

let dark=true;

if(themeBtn){

themeBtn.addEventListener("click",()=>{

if(dark){

document.body.style.background="#f4f7fb";

document.body.style.color="#111";

themeBtn.innerHTML="☀️";

dark=false;

}

else{

document.body.style.background="#08111f";

document.body.style.color="#fff";

themeBtn.innerHTML="🌙";

dark=true;

}

});

}


// ==========================================
// BACK TO TOP BUTTON
// ==========================================

const topBtn=document.createElement("button");

topBtn.innerHTML="↑";

topBtn.className="top-btn";

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

if(window.scrollY>300){

topBtn.style.display="block";

}

else{

topBtn.style.display="none";

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};


// ==========================================
// CARD HOVER GLOW
// ==========================================

const cards=document.querySelectorAll(".card");

cards.forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const x=e.offsetX;

const y=e.offsetY;

card.style.background=

`radial-gradient(circle at ${x}px ${y}px,

rgba(0,212,255,.25),

rgba(255,255,255,.06))`;

});

card.addEventListener("mouseleave",()=>{

card.style.background="rgba(255,255,255,.06)";

});

});


// ==========================================
// NOTIFICATION BADGE ANIMATION
// ==========================================

const badge=document.querySelector(".notify span");

if(badge){

setInterval(()=>{

badge.style.transform="scale(1.3)";

setTimeout(()=>{

badge.style.transform="scale(1)";

},300);

},2000);

}


// ==========================================
// PAGE LOADED
// ==========================================

console.log("✅ SmartCityX Dashboard Loaded Successfully");