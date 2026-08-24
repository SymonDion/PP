const hero = document.querySelector(".hero");
const images = [
  "url('images/bg1.jpg')",
  "url('images/bg2.jpg')",
  "url('images/bg3.jpg')",
  "url('images/bg4.jpg')"
];

let index = 0;
let activeLayer = false;

function changeBackground() {
  const before = hero.querySelector("::before");
  const after = hero.querySelector("::after");

  // Toggle between ::before and ::after for crossfade
  if (activeLayer) {
    hero.style.setProperty("--bg-before", images[index]);
    hero.style.setProperty("--opacity-before", "1");
    hero.style.setProperty("--opacity-after", "0");
  } else {
    hero.style.setProperty("--bg-after", images[index]);
    hero.style.setProperty("--opacity-after", "1");
    hero.style.setProperty("--opacity-before", "0");
  }

  activeLayer = !activeLayer;
  index = (index + 1) % images.length;
}

setInterval(changeBackground, 5000); // every 5 seconds
changeBackground(); // initial load
