const farveBillede = document.getElementById("farve-billede");

const farverSektion = document.getElementById("farver");


const cremeKnap = document.querySelector(".creme");
const terrakottaKnap = document.querySelector(".terrakotta");
const groenKnap = document.querySelector(".groen");


cremeKnap.addEventListener("click", function(){
  farveBillede.src ="images/rigtig-creme.png";
  farverSektion.classList.remove("groen-valgt");
  farverSektion.classList.add("creme-valgt");
});

terrakottaKnap.addEventListener("click", function(){
  farveBillede.src ="images/rigtig-terrakotta.png";
  farverSektion.classList.remove("creme-valgt", "groen-valgt");
});

groenKnap.addEventListener("click", function(){
  farveBillede.src ="images/rigtig-groen.png";
  farverSektion.classList.add("groen-valgt");
  farverSektion.classList.remove("creme-valgt");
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

const koebKnap = document.getElementById("koeb-knap");
const koebPopup = document.getElementById("koeb-popup");
const lukPopup = document.getElementById("luk-popup");

koebKnap.addEventListener("click", function(event){
  event.preventDefault();
  koebPopup.showModal();
});

lukPopup.addEventListener("click", function(){
  koebPopup.close()
});

const shopVidere = document.getElementById("shop-videre");

shopVidere.addEventListener("click", function(){
  koebPopup.close();
});
