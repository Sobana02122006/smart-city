function updateClock(){

const clock=document.getElementById("clock");

if(!clock) return;

const now=new Date();

clock.innerHTML=now.toLocaleTimeString();

}

setInterval(updateClock,1000);

updateClock();

const contactAI=document.getElementById("contactAI");

const messages=[

"👋 Welcome to SmartCityX.",

"📞 Our support team is online.",

"📧 Send us your queries anytime.",

"🤖 AI Assistant is ready to help.",

"🏙️ Building smarter cities together.",

"💬 We usually reply within 24 hours."

];

let index=0;

if(contactAI){

setInterval(()=>{

index++;

if(index>=messages.length){

index=0;

}

contactAI.innerHTML=messages[index];

},4000);

}

const contactForm=document.getElementById("contactForm");

const formMsg=document.getElementById("formMsg");

if(contactForm){

contactForm.addEventListener("submit",(e)=>{

e.preventDefault();

const name=document.getElementById("name").value.trim();

const email=document.getElementById("email").value.trim();

const subject=document.getElementById("subject").value.trim();

const message=document.getElementById("message").value.trim();

if(name==="" || email==="" || subject==="" || message===""){

formMsg.style.color="#ff5252";

formMsg.innerHTML="❌ Please fill all fields.";

return;

}

formMsg.style.color="#00ff88";

formMsg.innerHTML="✅ Message Sent Successfully!";

contactForm.reset();

});

}

const subscribeForm=document.getElementById("subscribeForm");

if(subscribeForm){

subscribeForm.addEventListener("submit",(e)=>{

e.preventDefault();

alert("✅ Thank you for subscribing!");

subscribeForm.reset();

});

}

const revealItems=document.querySelectorAll(

".card,.contact-section,.map-section,.social-section,.faq,.newsletter"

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


document.querySelectorAll(".faq").forEach(faq=>{

faq.addEventListener("mouseenter",()=>{

faq.style.transform="translateX(12px)";

});

faq.addEventListener("mouseleave",()=>{

faq.style.transform="translateX(0px)";

});

});

document.querySelectorAll(".social-icons a").forEach(icon=>{

icon.addEventListener("mouseenter",()=>{

icon.style.transform="translateY(-10px) rotate(10deg)";

});

icon.addEventListener("mouseleave",()=>{

icon.style.transform="translateY(0) rotate(0deg)";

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

console.log("📞 SmartCityX Contact Page Loaded Successfully");