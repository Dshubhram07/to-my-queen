const heartField = document.getElementById("heartField");
const heartSymbols = ["♥", "♡", "❤", "💕"];

function makeHeart() {
  const heart = document.createElement("span");
  heart.className = "floating-heart";
  heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (14 + Math.random() * 25) + "px";
  heart.style.animationDuration = (7 + Math.random() * 9) + "s";
  heart.style.animationDelay = (Math.random() * 2) + "s";
  heartField.appendChild(heart);
  setTimeout(() => heart.remove(), 18000);
}
for (let i = 0; i < 28; i++) setTimeout(makeHeart, i * 180);
setInterval(makeHeart, 420);

document.getElementById("openLetter").addEventListener("click", () => {
  document.getElementById("letter").classList.remove("hidden");
  document.getElementById("envelopeWrap").classList.add("hidden");
  document.getElementById("letter").scrollIntoView({ behavior: "smooth", block: "start" });
});

document.getElementById("revealCurrency").addEventListener("click", (event) => {
  const surprise = document.getElementById("currencyReveal");
  surprise.classList.toggle("hidden");
  event.currentTarget.textContent = surprise.classList.contains("hidden")
    ? "Open your surprise ♥" : "Hide the surprise ♥";
  if (!surprise.classList.contains("hidden")) {
    surprise.scrollIntoView({ behavior: "smooth", block: "center" });
  }
});
