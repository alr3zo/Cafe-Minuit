const slides = document.querySelectorAll(".slide");

let currentSlide = 0;

function changeSlide(){

  slides[currentSlide].classList.remove("active");

  currentSlide++;

  if(currentSlide >= slides.length){

    currentSlide = 0;

  }

  slides[currentSlide].classList.add("active");

}

setInterval(changeSlide,5000);



const menuBtn = document.getElementById("menuBtn");

const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click",()=>{

  navLinks.classList.toggle("active");

});



const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click",()=>{

  document.body.classList.toggle("light");

});



window.addEventListener("scroll",()=>{

  const navbar = document.querySelector(".navbar");

  if(window.scrollY > 50){

    navbar.style.background = "rgba(0,0,0,.75)";

  }

  else{

    navbar.style.background = "rgba(0,0,0,.45)";

  }

});