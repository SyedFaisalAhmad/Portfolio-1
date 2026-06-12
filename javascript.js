// ✅ MENU TOGGLE (Event Listener Instead of Inline onclick)
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

if(menuToggle && nav) {
  menuToggle.addEventListener("click", function(e) {
    e.preventDefault();
    e.stopPropagation();
    
    if(nav.style.display === "flex"){
      nav.style.display = "none";
    } else {
      nav.style.display = "flex";
      nav.style.flexDirection = "column";
    }
  });

  // Close menu when clicking on a nav link
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach(link => {
    link.addEventListener("click", function() {
      if(window.innerWidth <= 768) {
        nav.style.display = "none";
      }
    });
  });
}


// TYPING EFFECT
const words = ["Websites","Modern UI","Fast Design"];
let i = 0, j = 0, del = false;

function type(){
  let word = words[i];
  const typingElement = document.getElementById("typing");
  if(typingElement) {
    typingElement.textContent = word.substring(0, j);
  }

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
const navLinksActive = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    const sectionHeight = section.clientHeight;

    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
      current = section.getAttribute("id");
    }
  });

  navLinksActive.forEach(link => {
    link.classList.remove("active");

    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});


// ✅ DARK MODE TOGGLE (Event Listener)
const btn = document.getElementById("modeBtn");
if(btn) {
  const icon = btn.querySelector("i");

  // Initial check on page load
  if (localStorage.getItem("mode") === "light") {
      document.body.classList.add("light");
      icon.className = "bx bx-sun";
  } else {
      icon.className = "bx bx-moon";
  }

  btn.addEventListener("click", function(e) {
    e.preventDefault();
    e.stopPropagation();
    
    document.body.classList.toggle("light");
    
    if (document.body.classList.contains("light")) {
        icon.className = "bx bx-sun";
        localStorage.setItem("mode", "light");
    } else {
        icon.className = "bx bx-moon";
        localStorage.setItem("mode", "dark");
    }
  });
}


// SCROLL ANIMATION (FIXED)
const elements = document.querySelectorAll("section, .card, .project");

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


// ✅ CONTACT FORM HANDLER
const sendBtn = document.getElementById("sendBtn");
const contactName = document.getElementById("contactName");
const contactEmail = document.getElementById("contactEmail");
const contactMessage = document.getElementById("contactMessage");

if(sendBtn) {
  sendBtn.addEventListener("click", function(e) {
    e.preventDefault();
    
    if(contactName && contactEmail && contactMessage) {
      if(contactName.value && contactEmail.value && contactMessage.value) {
        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(!emailRegex.test(contactEmail.value)) {
          alert("Please enter a valid email address.");
          return;
        }
        
        alert("Thank you for your message! I'll get back to you soon.");
        contactName.value = "";
        contactEmail.value = "";
        contactMessage.value = "";
      } else {
        alert("Please fill in all fields.");
      }
    }
  });
}


// ✅ UP ARROW SCROLL TO TOP
const upArrow = document.querySelector(".up-arrow");
if(upArrow) {
  upArrow.addEventListener("click", function(e) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
