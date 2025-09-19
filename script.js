// Personalized birthday card script for Irene
(function () {
  const name = "Irene";
  const month = 9; // October is month index 9 (0-based: Jan=0). We'll use Oct 11.
  const day = 11;

  // Elements
  const daysEl = document.getElementById('days');
  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');
  const surpriseBtn = document.getElementById('surpriseBtn');
  const surprise = document.getElementById('surprise');

  // Find next Oct 11 (works any year)
  function nextBirthdayDate() {
    const now = new Date();
    let year = now.getFullYear();
    const candidate = new Date(year, month, day, 0, 0, 0, 0);
    if (candidate <= now) year += 1;
    return new Date(year, month, day, 0, 0, 0, 0);
  }

  function pad(n){ return String(n).padStart(2,'0'); }

  function updateCountdown() {
    const target = nextBirthdayDate();
    const now = new Date();
    let diff = Math.max(0, target - now);

    const s = Math.floor(diff / 1000);
    const days = Math.floor(s / (24*60*60));
    const hours = Math.floor((s % (24*60*60)) / 3600);
    const minutes = Math.floor((s % 3600) / 60);
    const seconds = s % 60;

    daysEl.textContent = days;
    hoursEl.textContent = pad(hours);
    minutesEl.textContent = pad(minutes);
    secondsEl.textContent = pad(seconds);

    // When the countdown hits zero, show celebratory text
    if (diff <= 0) {
      daysEl.textContent = "0";
      hoursEl.textContent = "00";
      minutesEl.textContent = "00";
      secondsEl.textContent = "00";
      surpriseBtn.textContent = Happy Birthday, ${Irene}! 🎉;
      startConfetti(300);
      // reveal message automatically
      showSurprise();
    }
  }

  // Surprise toggle
  function showSurprise() {
    surprise.classList.remove('hidden');
    surprise.setAttribute('aria-hidden','false');
  }

  surpriseBtn.addEventListener('click', () => {
    showSurprise();
    startConfetti(180);
  });

  // Start interval
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // Simple confetti using canvas
  // Lightweight, minimal dependency-free confetti
  function startConfetti(pieces = 120) {
    const canvas = document.getElementById('confetti');
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    const colors = ['#ff8aa1','#ffd29f','#a8ffda','#bde0ff','#ffd6f0','#fff6a8'];

    let confetti = [];
    for (let i=0;i<pieces;i++){
      confetti.push({
        x: Math.random()*W,
        y: Math.random()*H - H,
        r: 6 + Math.random()*10,
        d: Math.random()*pieces + 10,
        color: colors[Math.floor(Math.random()*colors.length)],
        tilt: Math.random()*10 - 10,
        tiltSpeed: Math.random() * 0.1 + 0.01,
        speedY: 2 + Math.random()*5,
      });
    }

    let frames = 0;
    function draw(){
      ctx.clearRect(0,0,W,H);
      for (let i=0;i<confetti.length;i++){
        const p = confetti[i];
        ctx.beginPath();
        ctx.fillStyle = p.color;
        // draw rectangle rotated slightly
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(Math.sin(frames/10 + i) * 0.2 + p.tilt*0.01);
        ctx.fillRect(-p.r/2, -p.r/2, p.r, p.r*0.6);
        ctx.restore();

        p.y += p.speedY;
        p.tilt += p.tiltSpeed;
        if (p.y > H + 20) {
          p.x = Math.random()*W;
          p.y = -20;
        }
      }
      frames++;
      confettiAnim = requestAnimationFrame(draw);
    }

    let confettiAnim = requestAnimationFrame(draw);

    // stop after ~8 seconds
    setTimeout(() => {
      cancelAnimationFrame(confettiAnim);
      ctx.clearRect(0,0,W,H);
    }, 8000);
  }

  // Resize canvas when window changes
  window.addEventListener('resize', () => {
    const canvas = document.getElementById('confetti');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });

})();