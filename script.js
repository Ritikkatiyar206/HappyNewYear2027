
const TEST_MODE = false;

const targetDate = TEST_MODE
  ? Date.now() + 10000
  : new Date("2027-01-01T00:00:00+05:30").getTime();

let redirected = false;
let timer;


// =================================
// COUNTDOWN FUNCTION
// =================================

function updateCountdown() {

  const daysElement = document.getElementById("days");
  const hoursElement = document.getElementById("hours");
  const minutesElement = document.getElementById("minutes");
  const secondsElement = document.getElementById("seconds");

  if (!daysElement || !hoursElement || !minutesElement || !secondsElement) {
    console.error("Countdown HTML elements nahi mile!");
    clearInterval(timer);
    return;
  }

  const now = Date.now();
  const distance = targetDate - now;

  // COUNTDOWN COMPLETE
  if (distance <= 0) {

    if (!redirected) {
      redirected = true;

      clearInterval(timer);

      // Countdown hide karo
      const countdown = document.querySelector(".countdown");

      if (countdown) {
        countdown.style.display = "none";
      }

      // Direct wishes page open karo
      window.location.replace("wishes.html");
    }

    return;
  }

  // UPDATE TIMER
  daysElement.textContent =
    String(Math.floor(distance / 86400000)).padStart(2, "0");

  hoursElement.textContent =
    String(Math.floor((distance / 3600000) % 24)).padStart(2, "0");

  minutesElement.textContent =
    String(Math.floor((distance / 60000) % 60)).padStart(2, "0");

  secondsElement.textContent =
    String(Math.floor((distance / 1000) % 60)).padStart(2, "0");
}


// =================================
// START COUNTDOWN
// =================================

updateCountdown();

timer = setInterval(updateCountdown, 200);


// =================================
// FIREWORKS ANIMATION
// =================================

const canvas = document.getElementById("fireworks");

if (canvas) {

  const ctx = canvas.getContext("2d");
  let particles = [];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  function createFirework() {

    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height * 0.55;

    const colors = [
      "#ffd166",
      "#ff66c4",
      "#8be9fd",
      "#ffffff",
      "#b78aff"
    ];

    for (let i = 0; i < 45; i++) {

      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 4 + 1;

      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 70,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
  }

  function animate() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = particles.length - 1; i >= 0; i--) {

      const p = particles[i];

      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.025;
      p.life--;

      ctx.globalAlpha = p.life / 70;
      ctx.fillStyle = p.color;

      ctx.beginPath();
      ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
      ctx.fill();

      if (p.life <= 0) {
        particles.splice(i, 1);
      }
    }

    ctx.globalAlpha = 1;
    requestAnimationFrame(animate);
  }

  setInterval(createFirework, 900);
  animate();
}
