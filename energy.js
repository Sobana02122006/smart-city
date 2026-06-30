// ==========================================
// SmartCityX - Energy Management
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
// AI ENERGY ASSISTANT
// ==========================================

const energyAI=document.getElementById("energyAI");

const energyMessages=[

"☀️ Solar generation increased by 18%.",

"⚡ Grid operating normally across all zones.",

"🌬️ Wind farm efficiency reached 67%.",

"🔋 Battery storage charged to 91%.",

"🏭 Industrial power usage is increasing.",

"💡 AI recommends reducing peak-hour consumption.",

"✅ Renewable energy production is stable."

];

let energyIndex=0;

if(energyAI){

setInterval(()=>{

energyIndex++;

if(energyIndex>=energyMessages.length){

energyIndex=0;

}

energyAI.innerHTML=energyMessages[energyIndex];

},4000);

}


// ==========================================
// CARD COUNTER ANIMATION
// ==========================================

const cards=document.querySelectorAll(".card h2");

const values=["82%","67%","640 MW","98%"];

cards.forEach((card,index)=>{

const target=parseInt(values[index]);

let count=0;

const interval=setInterval(()=>{

count++;

if(index===2){

card.innerHTML=count+" MW";

}else{

card.innerHTML=count+"%";

}

if(count>=target){

clearInterval(interval);

card.innerHTML=values[index];

}

},25);

});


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

const glowCards=document.querySelectorAll(".card");

glowCards.forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const x=e.offsetX;

const y=e.offsetY;

card.style.background=

`radial-gradient(circle at ${x}px ${y}px,

rgba(255,193,7,.25),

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
// PROGRESS BAR AUTO UPDATE
// ==========================================

const progress=document.querySelectorAll(".progress-bar");

setInterval(()=>{

progress.forEach(bar=>{

let value=80+Math.floor(Math.random()*20);

bar.style.width=value+"%";

bar.innerHTML=value+"%";

});

},8000);


// ==========================================
// PAGE READY
// ==========================================

console.log("⚡ SmartCityX Energy Module Loaded Successfully");