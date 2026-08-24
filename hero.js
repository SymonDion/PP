const hero = document.querySelector(".hero");

const images = [
  "url('img/715473087_998879232512458_2433714681590317095_n.jpg')",
  "url('img/FB_IMG_17817027772355992.jpg')",
  "url('img/FB_IMG_17817061180174741.jpg')",
  "url('img/FB_IMG_17818479330772576.jpg')"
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






const canvas = document.getElementById('musicCanvas');
const ctx = canvas.getContext('2d');
canvas.width = 400;
canvas.height = 100;

function drawBars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < 20; i++) {
    const height = Math.random() * 80;
    ctx.fillStyle = `hsl(${Math.random() * 360}, 100%, 50%)`;
    ctx.fillRect(i * 20, canvas.height - height, 10, height);
  }
}

setInterval(drawBars, 200);








function setFont(size){


localStorage.setItem("fontSize",size);


document.body.style.fontSize=size;


}


function resetAll(){


localStorage.clear();


location.reload();


}










































