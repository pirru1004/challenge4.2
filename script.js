/* =========================================
   AI ADVERSARIAL REVIEW — script.js
   MSS26 Challenge 4.2
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {

  // ── 1. Animated background canvas (particle network) ──────────
  const canvas = document.getElementById('bg-canvas');
  const ctx    = canvas.getContext('2d');
  let W, H, particles;

  function resizeCanvas() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
    initParticles();
  }

  function initParticles() {
    particles = Array.from({ length: 80 }, () => ({
      x:  Math.random() * W,
      y:  Math.random() * H,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r:  Math.random() * 1.5 + 0.4,
      o:  Math.random() * 0.5 + 0.1,
    }));
  }

  function drawParticles() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = W;
      if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H;
      if (p.y > H) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0, 240, 255, ${p.o})`;
      ctx.fill();
    });

    // draw connection lines for close pairs
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(0, 240, 255, ${0.08 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(drawParticles);
  }

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
  drawParticles();

  // ── 2. IntersectionObserver scroll reveals ────────────────────
  const revealTargets = document.querySelectorAll(
    '.reveal, .review-card, .verdict-block'
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger cards based on their natural index
        const delay = entry.target.classList.contains('review-card')
          ? parseInt(entry.target.id?.replace('rc-', '') || 0) * 100
          : 0;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  revealTargets.forEach(el => observer.observe(el));

  // ── 3. Hover cross-link: review card ↔ abstract passage ───────
  const reviewCards = document.querySelectorAll('.review-card');

  reviewCards.forEach(card => {
    const wNum    = card.dataset.weakness;
    const hlSpan  = document.getElementById(`hl-${wNum}`);

    card.addEventListener('mouseenter', () => {
      if (hlSpan) {
        clearAllHighlights();
        hlSpan.classList.add(`active-${wNum}`);
        // Smooth scroll abstract into view if off-screen
        hlSpan.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
      }
    });

    card.addEventListener('mouseleave', () => {
      if (hlSpan) hlSpan.classList.remove(`active-${wNum}`);
    });
  });

  // ── 4. Weakness index sidebar links ───────────────────────────
  document.querySelectorAll('.wi-item').forEach(item => {
    const wNum = item.dataset.link;
    const card = document.getElementById(`rc-${wNum}`);
    const hl   = document.getElementById(`hl-${wNum}`);

    item.addEventListener('click', () => {
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        // Flash highlight
        card.style.boxShadow = `0 0 40px rgba(0,240,255,0.3)`;
        setTimeout(() => { card.style.boxShadow = ''; }, 1000);
      }
      if (hl) {
        clearAllHighlights();
        hl.classList.add(`active-${wNum}`);
        setTimeout(() => hl.classList.remove(`active-${wNum}`), 2500);
      }
    });
  });

  // ── 5. Abstract span clicks also highlight matching card ──────
  document.querySelectorAll('.hl-span').forEach(span => {
    const wNum = span.dataset.weakness;
    const card = document.getElementById(`rc-${wNum}`);

    span.style.cursor = 'pointer';

    span.addEventListener('click', () => {
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        card.style.boxShadow = `0 0 40px rgba(0,240,255,0.25)`;
        setTimeout(() => { card.style.boxShadow = ''; }, 1200);
      }
    });
  });

  function clearAllHighlights() {
    document.querySelectorAll('.hl-span').forEach(s => {
      s.classList.remove('active-1', 'active-2', 'active-3');
    });
  }

  // ── 6. Severity bar hover tooltips (CSS handles, JS logs) ─────
  // Intentionally minimal — CSS ::after handles it natively

  // ── 7. Glitch effect: occasional extra shake on load ─────────
  const glitchEl = document.querySelector('.glitch');
  if (glitchEl) {
    setTimeout(() => {
      glitchEl.style.animation = 'none';
      void glitchEl.offsetWidth; // reflow
    }, 5000);
  }

  // ── 8. Console easter egg ─────────────────────────────────────
  console.log('%c\n🛰️  MSS26 · Challenge 4.2 · AI Adversarial Peer Review\n', 'color:#00f0ff;font-size:14px;font-weight:bold;');
  console.log('%cPaper: K2-18 b — Carbon-bearing Molecules in a Possible Hycean Atmosphere\n', 'color:#a0b4cc;font-size:12px;');
  console.log('%cWeaknesses: [01] 1D Modelling  [02] DMS Biomarker  [03] Hycean Assumption\n', 'color:#ffb800;font-size:12px;');
});
