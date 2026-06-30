// ==========================================
// SMARTCITYX TRAFFIC PAGE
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
// AI TRAFFIC MESSAGES
// ==========================================

const ai=document.getElementById("trafficAI");

const messages=[

"🚦 Traffic is smooth in North Zone.",

"🚗 Heavy traffic detected in East Zone.",

"🛣️ Ring Road congestion reduced by AI.",

"🚓 Emergency lane is completely clear.",

"🚥 AI optimized traffic signals successfully.",

"🚌 Public transport is running on time.",

"⚠️ Minor congestion near Airport Road."

];

let msg=0;

if(ai){

setInterval(()=>{

msg++;

if(msg>=messages.length){

msg=0;

}

ai.innerHTML=messages[msg];

},4000);

}


// ==========================================
// VEHICLE COUNTER
// ==========================================

const vehicle=document.getElementById("vehicleCount");

if(vehicle){

let count=0;

const target=2548;

const timer=setInterval(()=>{

count+=8;

vehicle.innerHTML=count;

if(count>=target){

vehicle.innerHTML=target;

clearInterval(timer);

}

},5);

}


// ==========================================
// REVEAL ANIMATION
// ==========================================

const reveals=document.querySelectorAll(

".card,.zone-card,.chart-card,.alert-card,.recommend-box,.activity"

);

window.addEventListener("scroll",reveal);

function reveal(){

reveals.forEach(box=>{

const top=box.getBoundingClientRect().top;

if(top<window.innerHeight-120){

box.classList.add("show");

}

});

}

reveal();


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

},400);

});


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
// BACK TO TOP BUTTON
// ==========================================

const btn=document.createElement("button");

btn.innerHTML="↑";

btn.className="top-btn";

document.body.appendChild(btn);

window.addEventListener("scroll",()=>{

if(window.scrollY>300){

btn.style.display="block";

}

else{

btn.style.display="none";

}

});

btn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};


// ==========================================
// ZONE STATUS BLINK
// ==========================================

const levels=document.querySelectorAll(".level");

setInterval(()=>{

levels.forEach(level=>{

level.style.opacity="0.6";

setTimeout(()=>{

level.style.opacity="1";

},500);

});

},2000);


// ==========================================
// PAGE LOADED
// ==========================================

console.log("🚦 SmartCityX Traffic Module Loaded");