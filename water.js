// ==========================================
// SmartCityX - Water Management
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
// AI WATER ASSISTANT
// ==========================================

const waterAI=document.getElementById("waterAI");

const waterMessages=[

"💧 Water supply is normal in all zones.",

"🚰 AI detected high consumption in South Zone.",

"🛠️ Minor leakage found near West Pipeline.",

"🌧️ Rainwater harvesting efficiency increased.",

"🏞️ Reservoir level reached 95% capacity.",

"♻️ Water recycling plant working efficiently.",

"✅ Water quality is safe across the city."

];

let waterIndex=0;

if(waterAI){

setInterval(()=>{

waterIndex++;

if(waterIndex>=waterMessages.length){

waterIndex=0;

}

waterAI.innerHTML=waterMessages[waterIndex];

},4000);

}


// ==========================================
// WATER STORAGE COUNTER
// ==========================================

const storage=document.querySelector(".card h2");

if(storage){

let value=0;

const target=92;

const counter=setInterval(()=>{

value++;

storage.innerHTML=value+"%";

if(value>=target){

clearInterval(counter);

}

},30);

}


// ==========================================
// REVEAL ANIMATION
// ==========================================

const reveals=document.querySelectorAll(

".card,.zone-card,.chart-card,.alert-card,.recommend-box,.activity"

);

window.addEventListener("scroll",reveal);

function reveal(){

reveals.forEach(item=>{

const top=item.getBoundingClientRect().top;

if(top<window.innerHeight-120){

item.classList.add("show");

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

},300);

});


// ==========================================
// CARD GLOW EFFECT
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

const topBtn=document.createElement("button");

topBtn.innerHTML="↑";

topBtn.className="top-btn";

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
// ZONE STATUS BLINK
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
// WATER LEVEL AUTO UPDATE
// ==========================================

const percentages=document.querySelectorAll(".progress-bar");

setInterval(()=>{

percentages.forEach(bar=>{

let random=85+Math.floor(Math.random()*15);

bar.style.width=random+"%";

bar.innerHTML=random+"%";

});

},8000);


// ==========================================
// PAGE READY
// ==========================================

console.log("💧 SmartCityX Water Module Loaded Successfully");