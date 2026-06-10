
  const order = ['cover','page-1','page-2','page-3','page-4','page-5','page-6','page-7','page-8','page-9'];
  let current = 0;

  // Fade hint after 3s
  setTimeout(() => {
    const h = document.getElementById('hint');
    if (h) h.style.opacity = '0';
  }, 3000);

  function playRipSound() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const buf = ctx.createBuffer(1, ctx.sampleRate * 0.35, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        const env = i < 2000
          ? i / 2000
          : Math.exp(-3.5 * (i - 2000) / (data.length - 2000));
        data[i] = (Math.random() * 2 - 1) * env * (0.6 + 0.4 * Math.random());
      }
      // Band-pass filter for papery texture
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const bpf = ctx.createBiquadFilter();
      bpf.type = 'bandpass';
      bpf.frequency.value = 2800;
      bpf.Q.value = 0.6;
      const gain = ctx.createGain();
      gain.gain.value = 1.2;
      src.connect(bpf);
      bpf.connect(gain);
      gain.connect(ctx.destination);
      src.start();
    } catch(e) {}
  }

  function rip(id) {
    const el = document.getElementById(id);
    if (!el || el.classList.contains('ripping')) return;

    // Get the current CSS rotation
    const rotMap = {
      'cover':  'rotate(-0.5deg)',
      'page-1': 'rotate(0.9deg)',
      'page-2': 'rotate(-0.5deg)',
      'page-3': 'rotate(0.2deg)',
      'page-4': 'rotate(-0.7deg)',
      'page-5': 'rotate(0.6deg)',
      'page-6': 'rotate(-0.4deg)',
      'page-7': 'rotate(0.8deg)',
      'page-8': 'rotate(-0.6deg)',
      'page-9': 'rotate(0.3deg)',
    };
    el.style.setProperty('--base-rot', rotMap[id] || 'rotate(0deg)');

    playRipSound();
    el.classList.add('ripping');

    // Update dots
    if (current < 11) {
      const prev = document.getElementById('dot-' + current);
      if (prev) prev.classList.remove('active'), prev.classList.add('done');
    }
    current++;
    if (current <= 10) {
      const next = document.getElementById('dot-' + current);
      if (next) next.classList.add('active');
    }

    setTimeout(() => {
      el.style.display = 'none';
    }, 560);
  }
