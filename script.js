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