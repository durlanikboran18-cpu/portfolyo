// Nahit Boran Durlanık - Modern Editoryal Portföy
(function () {
  // ---- İÇERİK VERİLERİ ----
  const chapters = [
    { name: 'Hakkımda', sub: 'Geçmişim ve hedeflerim', r: 'I', color: '#8c2736', go: 2 },
    { name: 'Projeler', sub: 'Web, C analizi ve oyun', r: 'II', color: '#1c4b78', go: 3 },
    { name: 'Yetenekler', sub: 'Kodlama, matematik ve diller', r: 'III', color: '#9c6a17', go: 4 },
    { name: 'İletişim', sub: 'E-posta, GitHub, LinkedIn', r: 'IV', color: '#215953', go: 5 },
    { name: 'Güncel Proje', sub: 'PitchLab · Projeden örnek', r: 'V', color: '#0f6b4a', go: 6 }
  ];

  const projects = [
    {
      t: 'Futbol web sitesi (PitchLab)',
      d: 'Futbol ve futbolcular üzerine kendi web sitemi geliştiriyorum; tamamlandığında yayınlamayı planlıyorum.',
      tags: ['HTML', 'CSS', 'JavaScript'],
      status: 'Geliştiriliyor',
      previewGo: 6
    },
    {
      t: 'C ile matematiksel analiz',
      d: 'Yüksek hesaplama gücü gerektiren, teoremlere dayalı analiz problemleri için C dilinde özel programlar yazıyorum.',
      tags: ['C', 'Matematiksel Analiz']
    },
    {
      t: 'Sitcomdan hikayeli oyuna',
      d: '60 bölümlük, 4 sezonluk bir sitcom dizisi yazdım. Şimdi bu hikayeyi bir oyuna dönüştürüyorum.',
      tags: ['Senaryo', 'Oyun Tasarımı']
    }
  ];

  const skills = [
    { g: 'Programlama', items: ['C', 'Python', 'Java'] },
    { g: 'Web', items: ['HTML', 'CSS', 'JavaScript'] },
    { g: 'Matematik', items: ['Calculus 1 ve 2', 'Analiz'] },
    { g: 'Diller', items: ['İngilizce', 'İspanyolca', 'Flemenkçe (giriş)'] }
  ];

  const icons = {
    mail: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    gh: `<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.55v-2.1c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.26 5.67.42.36.78 1.06.78 2.14v3.17c0 .31.21.66.8.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>`,
    in: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.48 2.48 0 1 1 0 4.96 2.48 2.48 0 0 1 0-4.96ZM3 9h4v12H3V9Zm7 0h3.8v1.65h.05c.53-1 1.82-2.05 3.75-2.05 4.01 0 4.75 2.64 4.75 6.07V21h-4v-5.6c0-1.33-.03-3.05-1.86-3.05-1.86 0-2.15 1.45-2.15 2.95V21h-4V9Z"/></svg>`
  };

  const contact = [
    { i: 'mail', t: 'E-posta', s: '260408402@ostimteknik.edu.tr', h: 'mailto:260408402@ostimteknik.edu.tr', copy: '260408402@ostimteknik.edu.tr' },
    { i: 'gh', t: 'GitHub', s: 'github.com/BoranDur', h: 'https://github.com/BoranDur' },
    { i: 'in', t: 'LinkedIn', s: 'Nahit Boran Durlanık', h: 'https://www.linkedin.com/in/nahit-boran-durlan%C4%B1k-46b4552a1' }
  ];

  const labels = [
    'Kapak',
    'İçindekiler',
    'Bölüm I · Hakkımda',
    'Bölüm II · Projeler',
    'Bölüm III · Yetenekler',
    'Bölüm IV · İletişim',
    'Bölüm V · Güncel Proje',
    'Son'
  ];

  const themes = [
    { tint: 'radial-gradient(circle at 50% 42%, rgba(28, 42, 62, .48), rgba(10, 13, 19, .9))', glow: 'rgba(96, 165, 250, .25)', bar: '#93c5fd', p: '147,197,253' },
    { tint: 'radial-gradient(circle at 50% 42%, rgba(34, 38, 46, .52), rgba(11, 13, 18, .9))', glow: 'rgba(210, 214, 224, .2)', bar: '#18181b', p: '215,220,230' },
    { tint: 'radial-gradient(circle at 40% 40%, rgba(112, 32, 46, .58), rgba(17, 11, 14, .92))', glow: 'rgba(180, 56, 76, .34)', bar: '#8c2736', p: '232,121,138' },
    { tint: 'radial-gradient(circle at 40% 40%, rgba(24, 68, 112, .58), rgba(10, 15, 24, .92))', glow: 'rgba(42, 112, 180, .35)', bar: '#1c4b78', p: '125,188,248' },
    { tint: 'radial-gradient(circle at 40% 40%, rgba(124, 84, 20, .55), rgba(18, 15, 10, .92))', glow: 'rgba(196, 136, 36, .32)', bar: '#9c6a17', p: '240,196,105' },
    { tint: 'radial-gradient(circle at 40% 40%, rgba(26, 82, 76, .56), rgba(10, 18, 17, .92))', glow: 'rgba(48, 140, 130, .33)', bar: '#215953', p: '110,214,202' },
    { tint: 'radial-gradient(circle at 40% 40%, rgba(16, 107, 74, .58), rgba(7, 18, 14, .94))', glow: 'rgba(16, 185, 129, .36)', bar: '#10b981', p: '52,211,153' },
    { tint: 'radial-gradient(circle at 50% 40%, rgba(25, 38, 56, .6), rgba(9, 12, 18, .94))', glow: 'rgba(110, 165, 240, .28)', bar: '#e2e8f0', p: '165,198,245' }
  ];

  const tabs = [
    ['Giriş', 1],
    ['Hakkımda', 2],
    ['Projeler', 3],
    ['Yetenekler', 4],
    ['İletişim', 5],
    ['Örnek', 6]
  ];

  const $ = s => document.querySelector(s);
  const dev = $('#dev'), screen = $('#screen'), track = $('#track');
  const slides = [...track.children], N = slides.length;
  const tabWrap = $('#tabs'), tabPill = $('#tabPill'), progress = $('#progress');
  const lightbox = $('#lightbox');

  // ---- DOM OLUŞTURMA ----
  $('#toc').innerHTML = chapters.map((c, i) => `
    <li>
      <button data-go="${c.go}" style="--k:${c.color}" type="button">
        <span class="r">${c.r}</span>
        <span class="t">${c.name}<span class="sub">${c.sub}</span></span>
        <span class="p">0${i + 1} →</span>
      </button>
    </li>`).join('');

  $('#projects').innerHTML = projects.map((p, i) => `
    <article class="item">
      <span class="i">0${i + 1}</span>
      <div class="item-head">
        <b>${p.t}</b>
        ${p.status ? `<span class="live-badge">${p.status}</span>` : ''}
      </div>
      <p>${p.d}</p>
      <div class="item-foot">
        <div class="tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</div>
        ${p.previewGo ? `<button class="jump-link" data-go="${p.previewGo}" type="button">Örneği Gör →</button>` : ''}
      </div>
    </article>`).join('');

  $('#skills').innerHTML = skills.map(s => `
    <div class="grp">
      <span>${s.g}</span>
      <div>${s.items.map(x => `<i>${x}</i>`).join('')}</div>
    </div>`).join('');

  $('#contact').innerHTML = contact.map(c => `
    <div class="contact-row">
      <a href="${c.h}" target="_blank" rel="noopener">
        <span class="ic">${icons[c.i]}</span>
        <span class="meta-text">${c.t}<small>${c.s}</small></span>
        <span class="ar">→</span>
      </a>
      ${c.copy ? `<button class="copy-btn" data-copy="${c.copy}" type="button" title="E-posta adresini kopyala">Kopyala</button>` : ''}
    </div>`).join('');

  tabs.forEach(([n, g]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.go = g;
    b.textContent = n;
    b.setAttribute('role', 'tab');
    tabWrap.appendChild(b);
  });

  $('#dots').innerHTML = slides.map(() => '<span></span>').join('');
  const dotEls = [...$('#dots').children];
  const tabBtns = [...tabWrap.querySelectorAll('button')];

  // ---- CANLI SAAT ----
  function tick() {
    const d = new Date();
    const t = d.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
    $('#time').textContent = t;
    $('#sbl').textContent = t;
    $('#date').textContent = d.toLocaleDateString('tr-TR', { weekday: 'long', day: 'numeric', month: 'long' });
  }
  tick();
  setInterval(tick, 15000);

  // ---- TOAST BİLDİRİMİ ----
  let toastTimer;
  function showToast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }

  // ---- LIGHTBOX (TAM EKRAN PROJE ÖNİZLEME) ----
  function setLightbox(open) {
    lightbox.classList.toggle('open', open);
    lightbox.setAttribute('aria-hidden', String(!open));
  }
  const openLbBtn = $('#openLightbox');
  if (openLbBtn) {
    openLbBtn.addEventListener('click', e => {
      e.stopPropagation();
      setLightbox(true);
    });
    openLbBtn.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setLightbox(true);
      }
    });
  }
  $('#closeLightbox').addEventListener('click', () => setLightbox(false));
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) setLightbox(false);
  });

  // ---- BOYUTLANDIRMA & SEKME HAPI ----
  let cur = 0, port = false;

  function moveTabPill() {
    const active = tabBtns.find(b => +b.dataset.go === cur);
    if (!active) return;
    tabPill.style.width = active.offsetWidth + 'px';
    tabPill.style.transform = `translateX(${active.offsetLeft}px)`;
  }

  function size() {
    const vw = innerWidth, vh = innerHeight;
    port = vw / vh < 0.95;
    const aw = vw - 28, ah = vh - 128;
    let tw, th;
    if (port) {
      tw = Math.min(aw, 600);
      th = Math.min(ah, tw / 0.56);
    } else {
      th = Math.min(ah, aw / 1.44, 840);
      tw = th * 1.44;
    }
    const b = Math.max(9, Math.min(18, Math.min(tw, th) * 0.024));
    const r = document.documentElement.style;
    r.setProperty('--tw', tw + 'px');
    r.setProperty('--th', th + 'px');
    r.setProperty('--b', b + 'px');
    r.setProperty('--s', (port ? tw * 1.55 : tw) + 'px');
    dev.classList.toggle('port', port);
    show(false);
    requestAnimationFrame(moveTabPill);
  }

  // ---- SLAYT GÖSTERİMİ ----
  let activeParticleRGB = themes[0].p;

  function show(anim = true) {
    track.style.transition = anim ? '' : 'none';
    track.style.transform = `translateX(${-cur * 100}%)`;
    if (!anim) requestAnimationFrame(() => (track.style.transition = ''));

    slides.forEach((s, i) => s.classList.toggle('on', i === cur));
    screen.classList.toggle('locked', cur === 0 || cur === N - 1);

    let sb = slides[cur].dataset.sb;
    if (port && sb === 'ld') sb = 'll';
    const leftColor = sb[0] === 'l' ? '#fff' : 'var(--ink)';
    const rightColor = sb[1] === 'l' ? '#fff' : 'var(--ink)';
    $('#sbl').style.color = leftColor;
    $('#sbr').style.color = rightColor;
    $('#sbm').style.color = sb === 'dd' ? 'var(--ink)' : '#fff';

    tabBtns.forEach(b => {
      const isCur = +b.dataset.go === cur;
      b.classList.toggle('cur', isCur);
      b.setAttribute('aria-selected', isCur);
    });
    requestAnimationFrame(moveTabPill);

    dotEls.forEach((d, i) => d.classList.toggle('on', i === cur));
    $('#label').textContent = labels[cur];
    $('#prev').disabled = cur === 0;
    $('#next').disabled = cur === N - 1;

    const th = themes[cur];
    $('#tint').style.background = th.tint;
    document.documentElement.style.setProperty('--accent-glow', th.glow);
    document.documentElement.style.setProperty('--kc-bar', th.bar);
    progress.style.width = `${(cur / (N - 1)) * 100}%`;
    activeParticleRGB = th.p;
  }

  const go = n => {
    n = Math.max(0, Math.min(N - 1, n));
    if (n !== cur) {
      cur = n;
      show();
    }
  };

  // ---- SÜRÜKLEME & AKILLI EKSEN ALGILAMA ----
  let sx = null, sy = null, dx = 0, t0 = 0, moved = false, axis = null, w = 1;

  screen.addEventListener('pointerdown', e => {
    if (lightbox.classList.contains('open')) return;
    if (e.button > 0) return;
    if (e.target.closest('button, a, .preview-frame')) return;
    sx = e.clientX; sy = e.clientY;
    dx = 0; t0 = performance.now();
    moved = false; axis = null;
    w = screen.clientWidth;
  });

  addEventListener('pointermove', e => {
    if (sx === null) return;
    const mx = e.clientX - sx, my = e.clientY - sy;
    if (!axis && (Math.abs(mx) > 8 || Math.abs(my) > 8)) {
      axis = Math.abs(mx) > Math.abs(my) * 1.15 ? 'x' : 'y';
    }
    if (axis !== 'x') return;
    dx = mx;
    if (!moved) {
      moved = true;
      screen.classList.add('drag');
      track.style.transition = 'none';
    }
    let d = dx;
    if ((cur === 0 && d > 0) || (cur === N - 1 && d < 0)) d *= 0.28;
    track.style.transform = `translateX(calc(${-cur * 100}% + ${d}px))`;
  });

  addEventListener('pointerup', e => {
    if (sx === null) return;
    const wasMoved = moved, v = dx / Math.max(1, performance.now() - t0);
    sx = sy = axis = null;
    screen.classList.remove('drag');
    track.style.transition = '';

    if (wasMoved) {
      if (dx < -w * 0.16 || v < -0.45) go(cur + 1);
      else if (dx > w * 0.16 || v > 0.45) go(cur - 1);
      else show();
      return;
    }
    if (e.target.closest('a, button, .item, .grp, .facts div, .j-step, .preview-frame, .showcase-stats')) return;
    if (cur === 0) { go(1); return; }
    const r = screen.getBoundingClientRect();
    go(cur + (e.clientX > r.left + r.width / 2 ? 1 : -1));
  });

  addEventListener('pointercancel', () => {
    if (sx !== null) {
      sx = sy = axis = null;
      screen.classList.remove('drag');
      show();
    }
  });

  screen.addEventListener('click', e => {
    if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; return; }

    const copyBtn = e.target.closest('[data-copy]');
    if (copyBtn) {
      e.preventDefault();
      e.stopPropagation();
      const val = copyBtn.dataset.copy;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(val).then(() => showToast('E-posta adresi kopyalandı!'));
      } else {
        showToast(val);
      }
      return;
    }

    const g = e.target.closest('[data-go]');
    if (g) go(+g.dataset.go);
  }, true);

  $('#restart').addEventListener('click', () => go(0));
  $('#prev').addEventListener('click', () => go(cur - 1));
  $('#next').addEventListener('click', () => go(cur + 1));

  // ---- KLAVYE & FARE TEKERLEĞİ ----
  addEventListener('keydown', e => {
    if (lightbox.classList.contains('open')) {
      if (e.key === 'Escape') setLightbox(false);
      return;
    }
    if (e.key === 'ArrowRight') go(cur + 1);
    else if (e.key === 'ArrowLeft') go(cur - 1);
    else if (e.key === 'Home') go(0);
    else if (e.key === 'End') go(N - 1);
    else if (/^[1-7]$/.test(e.key)) go(+e.key);
  });

  let wl = 0;
  addEventListener('wheel', e => {
    if (lightbox.classList.contains('open')) return;
    const pad = e.target.closest('.pad');
    if (pad && pad.scrollHeight > pad.clientHeight + 4 && Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      return;
    }
    const now = Date.now();
    if (now - wl < 620) return;
    const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(d) < 22) return;
    wl = now;
    go(cur + (d > 0 ? 1 : -1));
  }, { passive: true });

  // ---- HAFİF 3D EĞİM & ÇERÇEVE PARILTISI (MASAÜSTÜ) ----
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reducedMotion) {
    let tx = 0, ty = 0;
    addEventListener('pointermove', e => {
      if (port || e.pointerType !== 'mouse' || screen.classList.contains('drag') || lightbox.classList.contains('open')) return;
      const nx = (e.clientX / innerWidth - 0.5) * 2;
      const ny = (e.clientY / innerHeight - 0.5) * 2;
      ty = nx * 2.2;
      tx = -ny * 1.8;
      dev.style.transform = `rotateX(${tx.toFixed(2)}deg) rotateY(${ty.toFixed(2)}deg)`;
      dev.style.setProperty('--mx', `${(e.clientX / innerWidth) * 100}%`);
      dev.style.setProperty('--my', `${(e.clientY / innerHeight) * 100}%`);
    });
    document.addEventListener('mouseleave', () => {
      dev.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
  }

  // ---- ARKA PLAN MİNİMAL AĞ ANİMASYONU (MATEMATİK & KOD TEMASI) ----
  const canvas = $('#ambient');
  const ctx = canvas.getContext('2d');
  let cw = 0, ch = 0, pts = [];

  function initCanvas() {
    cw = canvas.width = innerWidth;
    ch = canvas.height = innerHeight;
    const count = Math.min(42, Math.floor((cw * ch) / 34000));
    pts = Array.from({ length: count }, () => ({
      x: Math.random() * cw,
      y: Math.random() * ch,
      vx: (Math.random() - 0.5) * 0.32,
      vy: (Math.random() - 0.5) * 0.32,
      r: Math.random() * 1.6 + 0.9
    }));
  }

  function drawAmbient() {
    ctx.clearRect(0, 0, cw, ch);
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i];
      a.x += a.vx; a.y += a.vy;
      if (a.x < 0 || a.x > cw) a.vx *= -1;
      if (a.y < 0 || a.y > ch) a.vy *= -1;

      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${activeParticleRGB}, 0.42)`;
      ctx.fill();

      for (let j = i + 1; j < pts.length; j++) {
        const b = pts[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 145) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(${activeParticleRGB}, ${(1 - dist / 145) * 0.14})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(drawAmbient);
  }

  if (!reducedMotion) {
    initCanvas();
    drawAmbient();
    addEventListener('resize', initCanvas);
  }

  new ResizeObserver(size).observe(document.documentElement);
  size();
  document.fonts && document.fonts.ready.then(moveTabPill);
})();
