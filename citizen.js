function updateClock(){

const clock=document.getElementById("clock");

if(!clock) return;

const now=new Date();

clock.innerHTML=now.toLocaleTimeString();

}

setInterval(updateClock,1000);

updateClock();

const citizenAI=document.getElementById("citizenAI");

const citizenMessages=[

"👋 Welcome to SmartCityX Citizen Portal.",

"📄 Apply for certificates online.",

"💳 Pay utility bills securely.",

"📅 Book appointments with city offices.",

"📝 Report civic issues instantly.",

"🤖 AI is available 24/7 to assist you.",

"✅ All online services are available."

];

let citizenIndex=0;

if(citizenAI){

setInterval(()=>{

citizenIndex++;

if(citizenIndex>=citizenMessages.length){

citizenIndex=0;

}

citizenAI.innerHTML=citizenMessages[citizenIndex];

},4000);

}

const cards=document.querySelectorAll(".card h2");

const values=[18,9,14,6];

cards.forEach((card,index)=>{

let count=0;

const target=values[index];

const timer=setInterval(()=>{

count++;

card.innerHTML=count;

if(count>=target){

clearInterval(timer);

}

},40);

});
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
const bars=document.querySelectorAll(".progress-bar");

bars.forEach(bar=>{

const width=bar.style.width;

bar.style.width="0%";

setTimeout(()=>{

bar.style.transition="2s";

bar.style.width=width;

},300);

});

document.querySelectorAll(".card").forEach(card=>{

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
const levels=document.querySelectorAll(".level");

setInterval(()=>{

levels.forEach(level=>{

level.style.opacity=".5";

setTimeout(()=>{

level.style.opacity="1";

},500);

});

},2000);

setInterval(()=>{

document.querySelectorAll(".progress-bar").forEach(bar=>{

let value=85+Math.floor(Math.random()*15);

bar.style.width=value+"%";

bar.innerHTML=value+"%";

});

},8000);

const notifications=[

"📢 Property Tax Due Reminder",

"📄 Certificate Approved",

"💳 Payment Successful",

"📅 Appointment Confirmed",

"📝 Complaint Resolved",

"🏛️ New Government Service Available"

];

setInterval(()=>{

const randomNotice=

notifications[Math.floor(Math.random()*notifications.length)];

console.log(randomNotice);

},10000);

console.log("👨‍👩‍👧 SmartCityX Citizen Module Loaded Successfully");