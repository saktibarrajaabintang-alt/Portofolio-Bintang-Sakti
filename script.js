// Typing Effect
const roles = [
  "Junior Backend Developer",
  "Future Blockchain Developer",
  "Smart Contract"
];

let typingIndex = 0;
let charIndex = 0;

function typingEffect() {
  const typingEl = document.querySelector(".typing");
  if (charIndex < roles[typingIndex].length) {
    typingEl.textContent += roles[typingIndex][charIndex];
    charIndex++;
    setTimeout(typingEffect, 70);
  } else {
    setTimeout(() => {
      typingEl.textContent = "";
      charIndex = 0;
      typingIndex = (typingIndex + 1) % roles.length;
      typingEffect();
    }, 1500);
  }
}
typingEffect();

// Scroll Animations
const animatedElements = document.querySelectorAll(
  ".fade-up, .slide-left, .slide-right, .zoom-in"
);

function showElements() {
  animatedElements.forEach((el) => {
    const rect = el.getBoundingClientRect().top;
    const screen = window.innerHeight - 100;

    if (rect < screen) {
      el.classList.add("show");
    }
  });
}

window.addEventListener("scroll", showElements);
showElements();