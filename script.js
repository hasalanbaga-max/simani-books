(function () {
  const isIndex = document.querySelector('#previewBtn');
  const modal = document.querySelector('#modal');
  const closeModal = document.querySelector('#closeModal');

  if (isIndex) {
    isIndex.addEventListener('click', () => modal?.classList.add('show'));
    closeModal?.addEventListener('click', () => modal?.classList.remove('show'));
    modal?.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('show');
    });
  }

  if (location.pathname.endsWith('checkout.html')) {
    const bar = document.querySelector('#bar');
    const status = document.querySelector('#status');
    const steps = [
      'בודק מלאי',
      'אורז את הספר',
      'מעדכן שליח',
      'מסיים תהליך',
      'כמעט מוכן'
    ];
    let progress = 0;
    let stepIndex = 0;
    const timer = setInterval(() => {
      progress += 1.6;
      if (bar) bar.style.width = `${Math.min(progress, 100)}%`;
      if (progress >= 20 && stepIndex === 0) { status.textContent = steps[++stepIndex]; }
      if (progress >= 42 && stepIndex === 1) { status.textContent = steps[++stepIndex]; }
      if (progress >= 62 && stepIndex === 2) { status.textContent = steps[++stepIndex]; }
      if (progress >= 82 && stepIndex === 3) { status.textContent = steps[++stepIndex]; }
      if (progress >= 100) {
        clearInterval(timer);
        status.textContent = 'הכל מוכן';
        setTimeout(() => { location.href = 'surprise.html'; }, 650);
      }
    }, 55);
  }

  if (document.querySelector('#confetti')) {
    const canvas = document.querySelector('#confetti');
    const ctx = canvas.getContext('2d');
    let w, h;
    const pieces = Array.from({ length: 120 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: 3 + Math.random() * 5,
      s: 0.8 + Math.random() * 2,
      a: Math.random() * Math.PI * 2,
      c: ['#2f6fed', '#7a5cff', '#ffb24c', '#34d399'][i % 4]
    }));

    function resize() {
      w = canvas.width = window.innerWidth * devicePixelRatio;
      h = canvas.height = window.innerHeight * devicePixelRatio;
      canvas.style.width = window.innerWidth + 'px';
      canvas.style.height = window.innerHeight + 'px';
    }
    resize();
    window.addEventListener('resize', resize);

    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (const p of pieces) {
        p.y += (0.0014 * p.s);
        p.x += Math.sin(p.a + p.y * 12) * 0.0009;
        if (p.y > 1.1) { p.y = -0.1; p.x = Math.random(); }
        ctx.fillStyle = p.c;
        ctx.beginPath();
        ctx.arc(p.x * w, p.y * h, p.r * devicePixelRatio, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }
    draw();
  }
})();
