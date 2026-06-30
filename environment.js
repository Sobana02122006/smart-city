// ==========================================
// SmartCityX - Environment Monitoring
// environment.js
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
// AI ENVIRONMENT ASSISTANT
// ==========================================

const environmentAI=document.getElementById("environmentAI");

const environmentMessages=[

"🌿 Air quality is excellent across North Zone.",

"🌧️ Rain expected after 5 PM.",

"🌳 Tree plantation increased green coverage by 3%.",

"💨 AQI improved in East Zone.",

"⚠️ West Zone pollution level is increasing.",

"♻️ Waste recycling efficiency reached 89%.",

"✅ Environmental conditions are stable."

];

let envIndex=0;

if(environmentAI){

setInterval(()=>{

envIndex++;

if(envIndex>=environmentMessages.length){

envIndex=0;

}

environmentAI.innerHTML=environmentMessages[envIndex];

},4000);

}


// ==========================================
// CARD COUNTER ANIMATION
// ==========================================

const cards=document.querySelectorAll(".card h2");

const values=["92 AQI","29°C","74%","86%"];

cards.forEach((card,index)=>{

const target=parseInt(values[index]);

let count=0;

const timer=setInterval(()=>{

count++;

if(index===0){

card.innerHTML=count+" AQI";

}

else if(index===1){

card.innerHTML=count+"°C";

}

else{

card.innerHTML=count+"%";

}

if(count>=target){

clearInterval(timer);

card.innerHTML=values[index];

}

},25);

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

const bars=document.querySelectorAll(".progress-bar");

bars.forEach(bar=>{

const width=bar.style.width;

bar.style.width="0%";

setTimeout(()=>{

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

rgba(0,230,118,.25),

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

let value=80+Math.floor(Math.random()*20);

bar.style.width=value+"%";

bar.innerHTML=value+"%";

});

},8000);


// ==========================================
// PAGE READY
// ==========================================

console.log("🌿 SmartCityX Environment Module Loaded Successfully");