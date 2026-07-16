/*==================================
FOR MAINA ❤️
SCRIPT.JS
PART 4
==================================*/


// ================================
// ELEMENTS
// ================================

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

const intro = document.getElementById("intro");

const storyText = document.getElementById("storyText");

const loader = document.getElementById("loader");


// ================================
// LOADER
// ================================

window.addEventListener("load",()=>{

setTimeout(()=>{

loader.style.opacity="0";

setTimeout(()=>{

loader.style.display="none";

},2000);


},2500);


});



// ================================
// MUSIC SYSTEM
// ================================

let musicPlaying=false;


musicBtn.addEventListener("click",()=>{


if(!musicPlaying){

music.play();

musicBtn.innerHTML="❚❚";

musicPlaying=true;


}

else{


music.pause();

musicBtn.innerHTML="♫";

musicPlaying=false;


}


});



// ================================
// INTRO SEQUENCE
// ================================


setTimeout(()=>{


intro.classList.add("fadeOut");


setTimeout(()=>{

intro.style.display="none";

startStory();


},2000);



},6000);




// ================================
// STORY
// ================================


const storyLines=[

`You walked into my life quietly.<br>
And somehow...<br>
You became my favorite person.<br>
The safest place my heart has ever known.`,

`Loving you has been the easiest thing<br>
my heart has ever done.<br>
Every day with you feels like another reason<br>
to smile.`,

`You make ordinary moments<br>
feel unforgettable.<br>
You make life brighter,<br>
simply by being in it.`,

`If I had another life...<br>
I'd still search for you.<br>
I'd still choose you.<br>
I'd still fall in love with you.`,

`Thank you Love ❤️<br>
for choosing me.<br>
For loving me.<br>
For every laugh..<br>
Every memory...<br>
Every moment we have shared.<br>
For becoming my greatest blessing.`,

`No matter where life takes us...<br>
One thing<br>
will never change...`




];


let storyIndex=0;



function startStory(){


showNextStory();


}



function showNextStory(){


if(storyIndex < storyLines.length){


storyText.classList.remove("show");


setTimeout(()=>{


storyText.innerHTML=
storyLines[storyIndex];


storyText.classList.add("show");


storyIndex++;



setTimeout(()=>{

showNextStory();

},8000);



},1000);



}



else{


finishStory();


}



}




// ================================
// END TRANSITION
// ================================


function finishStory(){


storyText.classList.remove("show");


setTimeout(()=>{


document.getElementById("heartScene")
.innerHTML="";


startHeartScene();



},3000);



}



// ================================
// STARS
// ================================


const starsContainer =
document.querySelector(".stars");


function createStars(){


for(let i=0;i<180;i++){


let star=document.createElement("div");


star.className="star";


let size=Math.random()*3+1;


star.style.width=size+"px";

star.style.height=size+"px";


star.style.left=
Math.random()*100+"%";


star.style.top=
Math.random()*100+"%";


star.style.animationDuration=
(Math.random()*3+2)+"s";


starsContainer.appendChild(star);


}


}


createStars();




// ================================
// SHOOTING STARS
// ================================


function shootingStar(){


let star=document.createElement("div");


star.className="shooting-star";


star.style.top=
Math.random()*40+"%";


star.style.left="-200px";


document.querySelector(".shooting-stars")
.appendChild(star);



setTimeout(()=>{

star.remove();

},2500);



}


setInterval(shootingStar,5000);




// ================================
// PARTICLE CANVAS
// ================================


const canvas =
document.getElementById("particleCanvas");


const ctx =
canvas.getContext("2d");


canvas.width=window.innerWidth;

canvas.height=window.innerHeight;



let particles=[];



for(let i=0;i<100;i++){


particles.push({

x:Math.random()*canvas.width,

y:Math.random()*canvas.height,

size:Math.random()*2,

speed:Math.random()*0.5+0.2


});


}



function animateParticles(){


ctx.clearRect(
0,
0,
canvas.width,
canvas.height
);



particles.forEach(p=>{


ctx.beginPath();


ctx.arc(
p.x,
p.y,
p.size,
0,
Math.PI*2
);


ctx.fillStyle=
"rgba(255,255,255,.6)";


ctx.fill();



p.y-=p.speed;



if(p.y<0){

p.y=canvas.height;

}


});



requestAnimationFrame(
animateParticles
);


}


animateParticles();





// ================================
// HEART SCENE PLACEHOLDER
// PART 5 WILL REPLACE THIS
// ================================


// ==================================
// FINAL CINEMATIC HEART ENDING
// ==================================


function startHeartScene(){


const scene =
document.getElementById("heartScene");


const message =
document.getElementById("messageScene");


// dark cinematic moment

document.body.style.transition="3s";

document.body.style.background="black";



// glow background

let glow=document.createElement("div");

glow.className="glow";

scene.appendChild(glow);



// create tiny hearts

let hearts=[];


for(let i=0;i<220;i++){


let heart=document.createElement("div");


heart.className="svg-heart";

heart.innerHTML=`

<svg viewBox="0 0 32 29.6">

<path

fill="#ff4d6d"

d="M23.6,0c-3.4,0-6.2,2.2-7.6,5.3
C14.6,2.2,11.8,0,8.4,0
C3.8,0,0,3.8,0,8.4
c0,9.4,16,21.2,16,21.2
s16-11.8,16-21.2
C32,3.8,28.2,0,23.6,0z"/>

</svg>

`;



scene.appendChild(heart);


hearts.push(heart);



}



// positions for giant heart

let centerX=
window.innerWidth/2;


let centerY=
window.innerHeight/2;



hearts.forEach((heart,index)=>{


let t =
(index/hearts.length)*Math.PI*2;



let x =
16*Math.pow(Math.sin(t),3);



let y =
-(13*Math.cos(t)
-5*Math.cos(2*t)
-2*Math.cos(3*t)
-Math.cos(4*t));



let scale=18;



setTimeout(()=>{


heart.style.left =
centerX + x*scale + "px";


heart.style.top =
centerY + y*scale + "px";


heart.style.transform=
"scale(1)";


heart.style.opacity="1";



},index*12);



});





// heart completed

setTimeout(()=>{


createMainHeartPulse();



},5000);



}




// ==================================
// GIANT HEART PULSE
// ==================================


function createMainHeartPulse(){


let scene =
document.getElementById("heartScene");



let heart=document.createElement("div");


heart.id="loveHeart";


heart.innerHTML=`

<svg viewBox="0 0 32 29.6">

<path

fill="#ff4d6d"

d="M23.6,0c-3.4,0-6.2,2.2-7.6,5.3
C14.6,2.2,11.8,0,8.4,0
C3.8,0,0,3.8,0,8.4
c0,9.4,16,21.2,16,21.2
s16-11.8,16-21.2
C32,3.8,28.2,0,23.6,0z"/>

</svg>

`;



scene.appendChild(heart);



// golden flash

setTimeout(()=>{


let flash=document.createElement("div");


flash.style.position="fixed";

flash.style.inset="0";

flash.style.background=
"radial-gradient(circle,#FFD166,transparent 60%)";

flash.style.zIndex="400";

flash.style.opacity="0";

flash.style.transition="2s";


document.body.appendChild(flash);



setTimeout(()=>{

flash.style.opacity="1";

},100);



setTimeout(()=>{

flash.style.opacity="0";


},1500);



},2500);





// explode into message


setTimeout(()=>{


scene.innerHTML="";


showFinalMessage();



},7000);



}





// ==================================
// FINAL MESSAGE
// ==================================


function showFinalMessage(){


const message =
document.getElementById("messageScene");


const title =
document.getElementById("mainMessage");


const signature =
document.getElementById("signature");



message.style.opacity="1";



title.innerHTML=
"I'LL ALWAYS LOVE YOU ❤️";



signature.innerHTML=

`
MAINA ❤️

<br>

Forever Yours,

<br>

Jane ❤️

`;




// floating hearts

for(let i=0;i<80;i++){


let h=document.createElement("div");


h.className="floating-heart";

h.innerHTML="♥";


h.style.left=
Math.random()*100+"%";


h.style.setProperty(
"--move",
(Math.random()*200-100)+"px"
);



h.style.animationDuration=
(4+Math.random()*4)+"s";



document.body.appendChild(h);


}



// fade ending

setTimeout(()=>{


let overlay =
document.getElementById("cinematicOverlay");


if(overlay){

overlay.classList.add("active");

}


},12000);



}