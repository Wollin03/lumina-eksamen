const farveBillede = document.getElementById("farve-billede");

const cremeKnap = document.querySelector(".creme");
const terrakottaKnap = document.querySelector(".terrakotta");
const groenKnap = document.querySelector(".groen");

cremeKnap.addEventListener("click", function(){
  farveBillede.src ="images/creme-lumina.png";
});

terrakottaKnap.addEventListener("click", function(){
  farveBillede.src ="images/terrakotta-lumina.png";
});

groenKnap.addEventListener("click", function(){
  farveBillede.src ="images/groen-lumina.png";
});


const observer = new IntersectionObserver(function(entries){
  entries.forEach(function(entry){
    if(entry.isIntersecting){
      entry.target.querySelector(".led-prik").classList.add("taendt");
    }
  })
}, { rootMargin: "0px 0px -40% 0px"});


const funktionerListe = document.querySelectorAll(".funktioner-liste li"); 
funktionerListe.forEach(function(funktion){
  observer.observe(funktion);
});


const sektioner = document.querySelectorAll("section");

const sektionObserver = new IntersectionObserver(function(entries){
  entries.forEach(function(entry){
    if (entry.isIntersecting){
    entry.target.classList.add("synlig");
  }
});
}, {threshold: 0.15});

sektioner.forEach(function(sektion){
  sektionObserver.observe(sektion);
});