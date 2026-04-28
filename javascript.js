// TYPING EFFECT
const words = ["Websites","Modern UI","Fast Design"];
let i = 0, j = 0, del = false;

function type(){
  let word = words[i];
  document.getElementById("typing").textContent = word.substring(0, j);

  if(!del){
    j++;
    if(j > word.length){
      del = true;
      setTimeout(type, 1000);
      return;
    }
  } else {
    j--;
    if(j === 0){
      del = false;
      i = (i + 1) % words.length;
    }
  }

  setTimeout(type, del ? 60 : 100);
}
type();


// ACTIVE NAVBAR SCROLL
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    const sectionHeight = section.clientHeight;

    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");

    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});


const btn = document.getElementById("modeBtn");
const icon = btn.querySelector("i"); // Select the icon inside the div

// Initial check on page load
if (localStorage.getItem("mode") === "light") {
    document.body.classList.add("light");
    icon.className = "bx bx-sun"; // Show sun for light mode
} else {
    icon.className = "bx bx-moon"; // Show moon for dark mode
}

function toggleMode() {
    document.body.classList.toggle("light");
    
    if (document.body.classList.contains("light")) {
        icon.className = "bx bx-sun";
        localStorage.setItem("mode", "light");
    } else {
        icon.className = "bx bx-moon";
        localStorage.setItem("mode", "dark");
    }
}


// SCROLL ANIMATION (FIXED)
const elements = document.querySelectorAll("section, .card, .project, ");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add("show");
      entry.target.classList.add("reveal");
      entry.target.classList.add("zoom");
    }
  });
}, {
  threshold: 0.15
});

elements.forEach(el => {
  el.classList.add("hidden");
  observer.observe(el);
});


// APPLE STYLE PARALLAX HERO
window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;

  const hero = document.querySelector(".hero");
  const glow = document.querySelector(".glow-bg");

  if(hero){
    hero.style.transform = `translateY(${scrollY * 0.2}px)`;
  }

  if(glow){
    glow.style.transform = `translate(${scrollY * 0.05}px, ${scrollY * 0.05}px)`;
  }
});


// ✅ MOBILE MENU FIX (IMPORTANT FIX)
function toggleMenu(){
  const nav = document.getElementById("nav");

  if(nav.style.display === "flex"){
    nav.style.display = "none";
  } else {
    nav.style.display = "flex";
    nav.style.flexDirection = "column";
  }
}