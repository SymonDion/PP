const themeBtn = document.getElementById("themeBtn");
const fontBtn = document.getElementById("fontBtn");
const text = document.getElementById("text");

const themes = [
  { bg: "red", color: "white" },
  { bg: "black", color: "white" },
  { bg: "green", color: "white" },
  { bg: "blue", color: "white" },
  { bg: "white", color: "black" }
  

];

let themeIndex = 0;
let fontIndex = 0;
const fontSizes = ["16px", "20px", "28px"];

themeBtn.addEventListener("click", () => {
  themeIndex = (themeIndex + 1) % themes.length;
  document.body.style.backgroundColor = themes[themeIndex].bg;
  document.body.style.color = themes[themeIndex].color;
});

fontBtn.addEventListener("click", () => {
  fontIndex = (fontIndex + 1) % fontSizes.length;
  text.style.fontSize = fontSizes[fontIndex];
});
