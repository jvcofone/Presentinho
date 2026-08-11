const btn = document.getElementById("surpriseBtn");
const surprise = document.getElementById("surpriseText");

btn.addEventListener("click", () => {
  surprise.classList.remove("hidden");
  btn.textContent = "💜 Agora você sabe...";
  for (let i = 0; i < 18; i++) {
    setTimeout(() => makeHeart(), i * 90);
  }
});

function makeHeart() {
  const h = document.createElement("div");
  h.className = "floating-heart";
  h.textContent = ["💜","💗","💖","♡","✨"][Math.floor(Math.random()*5)];
  h.style.left = Math.random() * 100 + "vw";
  h.style.bottom = "-30px";
  h.style.fontSize = (16 + Math.random() * 24) + "px";
  document.body.appendChild(h);
  setTimeout(() => h.remove(), 5200);
}

// Pequenos corações aparecem ocasionalmente no fundo.
setInterval(() => {
  if (Math.random() > 0.45) makeHeart();
}, 1800);
