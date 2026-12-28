
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function firework() {
  const x = Math.random() * canvas.width;
  const y = Math.random() * canvas.height * .6;
  const colors = ["#ffd166", "#ff66c4", "#8be9fd", "#ffffff", "#b78aff"];

  for (let i = 0; i < 45; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 4 + 1;

    particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 70,
      color: colors[Math.floor(Math.random() * colors.length)]
    });
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach((p, i) => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += .025;
    p.life--;

    ctx.globalAlpha = p.life / 70;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
    ctx.fill();

    if (p.life <= 0) particles.splice(i, 1);
  });

  ctx.globalAlpha = 1;
  requestAnimationFrame(animate);
}

setInterval(firework, 900);
animate();

// Copy wish
const wishText = "Happy New Year 2027! May your year be filled with happiness, success and peace. Best Wishes - Ritik Katiyar";

document.getElementById("copyBtn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(wishText);
    alert("Wish copied successfully!");
  } catch {
    alert("Please open this website using a local server to copy the wish.");
  }
});

// Share wish
document.getElementById("shareBtn").addEventListener("click", async () => {
  if (navigator.share) {
    try {
      await navigator.share({
        title: "Happy New Year 2027",
        text: wishText,
        url: window.location.href
      });
    } catch (error) {
      if (error.name !== "AbortError") {
        alert("Sharing is not available right now.");
      }
    }
  } else {
    const url = "https://wa.me/?text=" + encodeURIComponent(wishText);
    window.open(url, "_blank");
  }
});
