gsap.registerPlugin(ScrollTrigger);

// Hero animation
gsap.from(".hero h1", { y: 80, opacity: 0, duration: 1.2 });
gsap.from(".hero p", { y: 40, opacity: 0, delay: 0.6 });

// Section reveal
gsap.utils.toArray(".section").forEach(section => {
  gsap.from(section, {
    opacity: 0,
    y: 100,
    scrollTrigger: {
      trigger: section,
      start: "top 80%"
    }
  });
});

// Skill bars animation
document.querySelectorAll(".bar div").forEach(bar => {
  gsap.to(bar, {
    width: bar.dataset.width + "%",
    scrollTrigger: {
      trigger: bar,
      start: "top 85%"
    }
  });
});

// Typing animation
const roles = ["Web Developer", "AI Enthusiast", "Creative Thinker"];
let i = 0, j = 0;
const typing = document.querySelector(".typing");

function type() {
  if (j < roles[i].length) {
    typing.textContent += roles[i][j++];
    setTimeout(type, 80);
  } else {
    setTimeout(erase, 1500);
  }
}

function erase() {
  if (j > 0) {
    typing.textContent = roles[i].substring(0, --j);
    setTimeout(erase, 40);
  } else {
    i = (i + 1) % roles.length;
    setTimeout(type, 300);
  }
}

type();

