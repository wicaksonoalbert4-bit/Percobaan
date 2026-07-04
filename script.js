// =====================================
// PHANTOM ARCHIVE
// Script Part 3A
// =====================================

const terminalLines = [
"Initializing Phantom Archive...",
"Connecting Secure Memory Server...",
"Decrypting Archive...",
"Loading Memories...",
"Identity Verification Required..."
];

const terminalBody = document.getElementById("terminalBody");
const loginBox = document.getElementById("loginBox");
const identityBox = document.getElementById("identityBox");
const holdBox = document.getElementById("holdBox");
const videoBox = document.getElementById("videoBox");
const endingBox = document.getElementById("endingBox");

const loginButton = document.getElementById("loginButton");
const passwordInput = document.getElementById("password");
const warning = document.getElementById("warning");

const holdButton = document.getElementById("holdButton");
const progress = document.getElementById("progress");
const percent = document.getElementById("percent");

const PASSWORD = "Yang Mulia Albert Wicaksono";

let currentLine = 0;

function typeLine(text, callback){

let i = 0;

const p = document.createElement("p");

p.className = "line";

terminalBody.appendChild(p);

const timer = setInterval(function(){

p.innerHTML += text.charAt(i);

i++;

if(i >= text.length){

clearInterval(timer);

setTimeout(callback,500);

}

},35);

}

function bootSequence(){

if(currentLine < terminalLines.length){

typeLine(terminalLines[currentLine],function(){

currentLine++;

bootSequence();

});

}else{

setTimeout(function(){

document.getElementById("terminal").style.display="none";

loginBox.style.display="block";

},800);

}

}

window.onload=function(){

terminalBody.innerHTML="";

bootSequence();

}

loginButton.onclick=function(){

const input=passwordInput.value.trim();

if(input===PASSWORD){

warning.innerHTML="";

loginBox.style.display="none";

identityBox.style.display="block";

setTimeout(function(){

identityBox.style.display="none";

holdBox.style.display="block";

},2500);

}else{

warning.innerHTML="ACCESS DENIED";

passwordInput.value="";

}

};
// =====================================
// PHANTOM ARCHIVE
// Script Part 3B
// =====================================

let holdInterval = null;
let progressValue = 0;

function startDecrypt(){

if(holdInterval!==null)return;

holdInterval=setInterval(function(){

progressValue++;

progress.style.width=progressValue+"%";
percent.innerHTML=progressValue+"%";

if(progressValue>=100){

clearInterval(holdInterval);

holdInterval=null;

setTimeout(function(){

holdBox.style.display="none";

videoBox.style.display="block";

},600);

}

},40);

}

function stopDecrypt(){

if(progressValue>=100)return;

clearInterval(holdInterval);

holdInterval=null;

const back=setInterval(function(){

progressValue--;

if(progressValue<0){

progressValue=0;

clearInterval(back);

}

progress.style.width=progressValue+"%";
percent.innerHTML=progressValue+"%";

},8);

}

holdButton.addEventListener("mousedown",startDecrypt);
holdButton.addEventListener("mouseup",stopDecrypt);
holdButton.addEventListener("mouseleave",stopDecrypt);

holdButton.addEventListener("touchstart",function(e){

e.preventDefault();

startDecrypt();

});

holdButton.addEventListener("touchend",function(){

stopDecrypt();

});

const memoryVideo=document.getElementById("memoryVideo");

memoryVideo.onended=function(){

videoBox.style.display="none";

endingBox.style.display="block";

};
// =====================================
// PHANTOM ARCHIVE
// Script Part 3C
// =====================================

// Efek kedip hijau
function flashScreen(){

const flash=document.createElement("div");

flash.style.position="fixed";
flash.style.left="0";
flash.style.top="0";
flash.style.width="100%";
flash.style.height="100%";
flash.style.background="#00ff99";
flash.style.opacity="0.7";
flash.style.pointerEvents="none";
flash.style.transition="opacity .4s";
flash.style.zIndex="9999";

document.body.appendChild(flash);

setTimeout(function(){

flash.style.opacity="0";

},100);

setTimeout(function(){

flash.remove();

},600);

}



// Efek glitch tulisan
function glitchTitle(){

const title=document.querySelector("#logo h1");

const original=title.innerHTML;

const chars="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

let count=0;

const timer=setInterval(function(){

title.innerHTML="";

for(let i=0;i<original.length;i++){

if(i<count){

title.innerHTML+=original[i];

}else{

title.innerHTML+=chars[Math.floor(Math.random()*chars.length)];

}

}

count++;

if(count>original.length){

clearInterval(timer);

title.innerHTML=original;

}

},40);

}

glitchTitle();



// Jam digital

const clock=document.createElement("div");

clock.style.position="fixed";
clock.style.top="15px";
clock.style.right="20px";
clock.style.fontSize="14px";
clock.style.opacity=".7";

document.body.appendChild(clock);

setInterval(function(){

const d=new Date();

clock.innerHTML=d.toLocaleTimeString();

},1000);




// Efek mengetik di ending

const endingText=endingBox.querySelector("p");

const originalEnding=endingText.innerHTML;

endingText.innerHTML="";

function typeEnding(){

let i=0;

const timer=setInterval(function(){

endingText.innerHTML+=originalEnding.charAt(i);

i++;

if(i>=originalEnding.length){

clearInterval(timer);

}

},45);

}

memoryVideo.addEventListener("ended",function(){

flashScreen();

setTimeout(typeEnding,500);

});



// Pesan di Console 😄

console.log("%cPHANTOM ARCHIVE","color:#00ff99;font-size:22px;font-weight:bold;");
console.log("Project dibuat menggunakan HTML, CSS & JavaScript.");
console.log("Powered by ChatGPT 🤖");