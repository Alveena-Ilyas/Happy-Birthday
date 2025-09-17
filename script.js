const FRIEND_NAME = "Best Friend";
const slides = [
  { title: "🎂 Happy 19th Birthday Dear! 🥳" },
  { title: "🎉 May your life be filled with endless happiness!" },
  { title: "🌸 May you always glow with confidence and positivity!" },
  { title: "💫 I pray you achieve all your dreams, big and small!" },
  { title: "💖 May love and kindness surround you every day!" },
  { title: "🌟 You deserve every bit of success in life!" },
  { title: "🍀 Good luck and blessings always be with you!" },
  { title: "🌈 May your days be as colorful and bright as a rainbow!" },
  { title: "✨ Stay as unique, sweet, and amazing as you are!" },
  { title: "🎶 May your life always dance to the rhythm of joy!" },
  { title: "🌹 You’re like a rose, may you always bloom beautifully!" },
  { title: "☀️ May sunshine and smiles never leave your face!" },
  { title: "🌻 Keep spreading positivity everywhere you go!" },
  { title: "🤍 May you always have true friends by your side!" },
  { title: "🦋 I wish you peace, growth, and endless strength!" },
  { title: "🎀 May your heart always stay pure and full of love!" },
  { title: "💝 You’ll always be my forever bestie happy birthday again! Thanks For Everything!  🥰" }
];

let idx = 0;
const slideContainer = document.getElementById("slideContainer");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

function render() {
  const s = slides[idx];
  let html = `<h1>${s.title}</h1><p>${s.subtitle}</p>`;
  if (idx === slides.length - 1) {
    html += `
      <div class="question">
        <button id="yesBtn">Yes</button>
        <button id="noBtn">No</button>
      </div>`;
  }
  slideContainer.innerHTML = html;

  if (idx === slides.length - 1) {
    const noBtn = document.getElementById("noBtn");
    noBtn.addEventListener("mouseover", () => {
      noBtn.style.position = "absolute";
      noBtn.style.top = Math.random() * 80 + "%";
      noBtn.style.left = Math.random() * 80 + "%";
    });

    document.getElementById("yesBtn").addEventListener("click", showConfetti);
  }
}

function showConfetti() {
  for (let i = 0; i < 50; i++) {
    const emoji = ["🎂", "🎁", "🎉", "🎊", "🎈", "👏"][Math.floor(Math.random() * 6)];
    const span = document.createElement("span");
    span.className = "confetti";
    span.innerText = emoji;
    span.style.left = Math.random() * 100 + "vw";
    span.style.animationDuration = 2 + Math.random() * 3 + "s";
    document.body.appendChild(span);
    setTimeout(() => span.remove(), 5000);
  }
}

prevBtn.addEventListener("click", () => {
  if (idx > 0) idx--;
  render();
});

nextBtn.addEventListener("click", () => {
  if (idx < slides.length - 1) idx++;
  render();
});

render();