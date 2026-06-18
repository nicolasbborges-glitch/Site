// ==========================
// CARROSSEL AUTOMÁTICO
// ==========================

const slides = document.querySelectorAll(".slides");

let currentSlide = 0;

function changeSlide() {

slides[currentSlide].classList.remove("active");

currentSlide++;

if(currentSlide >= slides.length){
currentSlide = 0;
}

slides[currentSlide].classList.add("active");

}

if(slides.length > 0){
setInterval(changeSlide, 4000);
}

// ==========================
// CONTADORES ANIMADOS
// ==========================

function animateCounter(id, target){

const element = document.getElementById(id);

if(!element) return;

let count = 0;

const increment = target / 150;

const timer = setInterval(() => {

count += increment;

if(count >= target){

count = target;

clearInterval(timer);

}

element.innerText =
Math.floor(count).toLocaleString("pt-BR");

},15);

}

let countersStarted = false;

window.addEventListener("scroll", () => {

const stats =
document.querySelector(".stats");

if(!stats) return;

const position =
stats.getBoundingClientRect().top;

if(
position < window.innerHeight &&
!countersStarted
){

animateCounter(
"productCounter",
1000
);

animateCounter(
"userCounter",
500
);

countersStarted = true;

}

});

// ==========================
// HEADER DINÂMICO
// ==========================

window.addEventListener("scroll", () => {

const header =
document.querySelector("header");

if(!header) return;

if(window.scrollY > 50){

header.style.background =
"rgba(0,0,0,0.98)";

header.style.boxShadow =
"0 4px 20px rgba(0,0,0,.4)";

}else{

header.style.background =
"rgba(0,0,0,0.95)";

header.style.boxShadow =
"0 2px 10px rgba(0,0,0,.3)";

}

});

// ==========================
// ANIMAÇÃO AO APARECER
// ==========================

const observer =
new IntersectionObserver(

(entries) => {

entries.forEach(entry => {

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},

{
threshold:0.15
}

);

const hiddenElements =
document.querySelectorAll(

".feature-card, .tech-card, .gallery-card, .member-card, .box"

);

hiddenElements.forEach(el => {

el.classList.add("hidden");

observer.observe(el);

});

// ==========================
// EFEITO PARALLAX HERO
// ==========================

window.addEventListener("scroll", () => {

const hero =
document.querySelector(".hero");

if(!hero) return;

const offset =
window.pageYOffset;

hero.style.backgroundPositionY =
offset * 0.4 + "px";

});

// ==========================
// BOTÃO VOLTAR AO TOPO
// ==========================

const backToTop =
document.createElement("button");

backToTop.innerHTML = "↑";

backToTop.id = "backToTop";

document.body.appendChild(backToTop);

backToTop.style.position = "fixed";
backToTop.style.bottom = "30px";
backToTop.style.right = "30px";
backToTop.style.width = "50px";
backToTop.style.height = "50px";
backToTop.style.border = "none";
backToTop.style.borderRadius = "50%";
backToTop.style.background = "#7B2EFF";
backToTop.style.color = "#fff";
backToTop.style.fontSize = "22px";
backToTop.style.cursor = "pointer";
backToTop.style.display = "none";
backToTop.style.zIndex = "999";
backToTop.style.transition = ".3s";

window.addEventListener("scroll", () => {

if(window.scrollY > 500){

backToTop.style.display = "block";

}else{

backToTop.style.display = "none";

}

});

backToTop.addEventListener("click", () => {

window.scrollTo({

top:0,
behavior:"smooth"

});

});

// ==========================
// EFEITO HOVER EXTRA
// ==========================

const cards =
document.querySelectorAll(

".feature-card, .member-card, .gallery-card"

);

cards.forEach(card => {

card.addEventListener("mouseenter", () => {

card.style.transform =
"translateY(-10px) scale(1.02)";

});

card.addEventListener("mouseleave", () => {

card.style.transform =
"translateY(0) scale(1)";

});

});

// ==========================
// LOADING INICIAL
// ==========================

window.addEventListener("load", () => {

document.body.style.opacity = "0";

setTimeout(() => {

document.body.style.transition =
"opacity .8s ease";

document.body.style.opacity = "1";

},100);

});

// ==========================
// ANO AUTOMÁTICO NO FOOTER
// ==========================

const footer =
document.querySelector("footer");

if(footer){

const year =
new Date().getFullYear();

const yearElement =
document.createElement("p");

yearElement.innerHTML =
`© ${year} Atleta Sports`;

footer.appendChild(yearElement);

// ======================
// CARROSSEL BACKGROUND
// ======================

const hero = document.querySelector(".hero");

const backgrounds = [

"imagens/banner1.jpeg",
"imagens/banner2.jpeg",
"imagens/banner3.jpeg"

];

let currentBackground = 0;

function changeBackground(){

currentBackground++;

if(currentBackground >= backgrounds.length){

currentBackground = 0;

}

hero.style.backgroundImage =
`url('${backgrounds[currentBackground]}')`;

}

setInterval(changeBackground, 5000);
}