// ==========================================
// SMARTCITYX JAVASCRIPT
// ==========================================

// ==========================================
// NAVBAR SCROLL EFFECT
// ==========================================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (navbar) {

        if (window.scrollY > 60) {

            navbar.style.background = "rgba(8,17,31,0.95)";
            navbar.style.boxShadow = "0 8px 25px rgba(0,0,0,.4)";

        } else {

            navbar.style.background = "rgba(255,255,255,.05)";
            navbar.style.boxShadow = "none";

        }

    }

});

// ==========================================
// REVEAL ANIMATION
// ==========================================

const revealElements = document.querySelectorAll(
".hero-left,.hero-right,.card,.feature,.gallery-card,.testimonial,.status-box,.quick-grid a"
);

function reveal() {

    revealElements.forEach((element) => {

        const top = element.getBoundingClientRect().top;

        if (top < window.innerHeight - 100) {

            element.classList.add("show");

        }

    });

}

window.addEventListener("scroll", reveal);

reveal();

// ==========================================
// COUNTER ANIMATION
// ==========================================

const counters = document.querySelectorAll(".city-score h2");

let counterStarted = false;

function startCounter() {

    if(counterStarted) return;

    counterStarted = true;

    const values = [87,420,24];

    counters.forEach((counter,index)=>{

        let count = 0;

        const target = values[index];

        const timer = setInterval(()=>{

            count++;

            if(index==0){

                counter.innerHTML = count + "%";

            }

            else if(index==1){

                counter.innerHTML = count + "+";

            }

            else{

                counter.innerHTML = count + "/7";

            }

            if(count>=target){

                clearInterval(timer);

            }

        },35);

    });

}

window.addEventListener("scroll",()=>{

const score=document.querySelector(".city-score");

if(score){

const pos=score.getBoundingClientRect().top;

if(pos<window.innerHeight){

startCounter();

}

}

});

// ==========================================
// HERO TYPING EFFECT
// ==========================================

const heroHeading=document.querySelector(".hero h1");

if(heroHeading){

const text=heroHeading.innerHTML;

heroHeading.innerHTML="";

let i=0;

function typing(){

if(i<text.length){

heroHeading.innerHTML+=text.charAt(i);

i++;

setTimeout(typing,30);

}

}

typing();

}

// ==========================================
// AI ASSISTANT MESSAGES
// ==========================================

const aiMessage=document.querySelector(".ai-card p");

const messages=[

"Traffic is smooth in North Zone.",

"Water level is stable across all sectors.",

"Air Quality Index is Good.",

"Solar energy production increased by 12%.",

"Emergency services are active 24/7.",

"Smart sensors are monitoring the city."

];

let msg=0;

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
// BACK TO TOP BUTTON
// ==========================================

const topBtn=document.createElement("button");

topBtn.innerHTML="↑";

topBtn.className="top-btn";

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

if(window.scrollY>400){

topBtn.style.display="block";

}

else{

topBtn.style.display="none";

}

});

topBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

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
// CURRENT YEAR IN FOOTER
// ==========================================

const footer=document.querySelector("footer p:last-child");

if(footer){

footer.innerHTML=`© ${new Date().getFullYear()} SmartCityX | AI Powered Smart City Platform`;

}

console.log("SmartCityX Loaded Successfully");