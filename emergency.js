// ==========================================
// SmartCityX - Emergency Response System
// emergency.js
// ==========================================


// ==========================================
// LIVE CLOCK
// ==========================================

function updateClock(){

const clock=document.getElementById("clock");

if(!clock) return;

const now=new Date();

clock.innerHTML=now.toLocaleTimeString();

}

setInterval(updateClock,1000);

updateClock();


// ==========================================
// AI EMERGENCY ASSISTANT
// ==========================================

const emergencyAI=document.getElementById("emergencyAI");

const emergencyMessages=[

"🚑 Ambulance dispatched to South Zone.",

"🚒 Fire team reached West Zone.",

"👮 Police monitoring city traffic.",

"🌧️ Weather alert: Heavy rain expected.",

"⚠️ Accident cleared successfully.",

"🛰️ AI detected unusual crowd movement.",

"✅ All emergency services operational."

];

let emergencyIndex=0;

if(emergencyAI){

setInterval(()=>{

emergencyIndex++;

if(emergencyIndex>=emergencyMessages.length){

emergencyIndex=0;

}

emergencyAI.innerHTML=emergencyMessages[emergencyIndex];

},4000);

}


// ==========================================
// COUNTER ANIMATION
// ==========================================

const cards=document.querySelectorAll(".card h2");

const values=[42,18,64,5];

cards.forEach((card,index)=>{

let count=0;

const target=values[index];

const timer=setInterval(()=>{

count++;

card.innerHTML=count;

if(count>=target){

clearInterval(timer);

}

},35);

});


// ==========================================
// REVEAL ANIMATION
// ==========================================

const revealItems=document.querySelectorAll(

".card,.zone-card,.chart-card,.alert-card,.recommend-box,.activity"

);

function reveal(){

revealItems.forEach(item=>{

const top=item.getBoundingClientRect().top;

if(top<window.innerHeight-120){

item.classList.add("show");

}

});

}

window.addEventListener("scroll",reveal);

reveal();


// ==========================================
// PROGRESS BAR ANIMATION
// ==========================================

const progressBars=document.querySelectorAll(".progress-bar");

progressBars.forEach(bar=>{

const width=bar.style.width;

bar.style.width="0%";

setTimeout(()=>{

bar.style.transition="2s";

bar.style.width=width;

},300);

});


// ==========================================
// CARD GLOW EFFECT
// ==========================================

document.querySelectorAll(".card").forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const x=e.offsetX;

const y=e.offsetY;

card.style.background=

`radial-gradient(circle at ${x}px ${y}px,

rgba(255,82,82,.25),

rgba(255,255,255,.06))`;

});

card.addEventListener("mouseleave",()=>{

card.style.background="rgba(255,255,255,.06)";

});

});


// ==========================================
// BACK TO TOP BUTTON
// ==========================================

const topBtn=document.createElement("button");

topBtn.className="top-btn";

topBtn.innerHTML="↑";

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

if(window.scrollY>300){

topBtn.style.display="block";

}else{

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
// STATUS BLINK
// ==========================================

const levels=document.querySelectorAll(".level");

setInterval(()=>{

levels.forEach(level=>{

level.style.opacity=".5";

setTimeout(()=>{

level.style.opacity="1";

},500);

});

},2000);


// ==========================================
// AUTO UPDATE PROGRESS BARS
// ==========================================

setInterval(()=>{

document.querySelectorAll(".progress-bar").forEach(bar=>{

let value=85+Math.floor(Math.random()*15);

bar.style.width=value+"%";

bar.innerHTML=value+"%";

});

},8000);


// ==========================================
// RANDOM ALERT POPUP
// ==========================================

const alerts=[

"🚨 Fire Alert Received",

"🚑 Ambulance Dispatched",

"🚓 Police Patrol Increased",

"⚠️ Heavy Traffic Accident",

"🌧️ Flood Warning Issued"

];

setInterval(()=>{

const randomAlert=alerts[Math.floor(Math.random()*alerts.length)];

console.log(randomAlert);

},10000);


// ==========================================
// PAGE READY
// ==========================================

console.log("🚨 SmartCityX Emergency Module Loaded Successfully");