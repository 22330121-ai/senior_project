/* ══════════════════════════════════════════════════════════════════
   THUNY — The Storm Oracle  —  advisor.js  [v6.1 AI STORMFORGE FIX]
   AI-Generated Plans · Database-Driven · Real Prerequisite Chains
   Bug Fix: Hardcoded curriculum fallback + comprehensive logging
   ══════════════════════════════════════════════════════════════════ */

/* ══════════════════════════════════════════════════════════════════
   ⚡ THUNDER INTRO ENGINE — Robot Materialization from Lightning
   ══════════════════════════════════════════════════════════════════ */
const THUNDER = (() => {

  function buildBolt(x1, y1, x2, y2, depth) {
    if (depth <= 0) return [{ x: x1, y: y1 }, { x: x2, y: y2 }];
    const mx = (x1 + x2) / 2 + (Math.random() - 0.5) * 150;
    const my = (y1 + y2) / 2 + (Math.random() - 0.5) * 80;
    return [
      ...buildBolt(x1, y1, mx, my, depth - 1),
      ...buildBolt(mx, my, x2, y2, depth - 1).slice(1),
    ];
  }

  function drawBolt(ctx, pts, alpha, color, width) {
    if (!pts || pts.length < 2) return;
    ctx.save();
    ctx.globalAlpha = alpha * 0.55;
    ctx.strokeStyle = color;
    ctx.lineWidth   = width + 6;
    ctx.shadowColor = color;
    ctx.shadowBlur  = 45;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.stroke();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth   = width;
    ctx.shadowBlur  = 18;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.stroke();
    ctx.restore();
  }

  function play(onDone) {
    const overlay = document.createElement('div');
    overlay.id = 'adv-thunder-overlay';

    const cvs = document.createElement('canvas');
    cvs.id = 'adv-thunder-canvas';
    cvs.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;';
    overlay.appendChild(cvs);

    const textWrap = document.createElement('div');
    textWrap.className = 'adv-thunder-text-wrap';

    const label = document.createElement('span');
    label.className   = 'adv-thunder-label';
    label.textContent = 'THUNY';

    const sub = document.createElement('span');
    sub.className   = 'adv-thunder-sublabel';
    sub.textContent = 'Academic Intelligence System';

    textWrap.appendChild(label);
    textWrap.appendChild(sub);
    overlay.appendChild(textWrap);
    document.body.appendChild(overlay);

    function resizeCvs() {
      cvs.width  = window.innerWidth;
      cvs.height = window.innerHeight;
    }
    resizeCvs();
    window.addEventListener('resize', resizeCvs);
    const ctx = cvs.getContext('2d');

    const start       = performance.now();
    let animId        = null;
    let textShattered = false;
    let done          = false;

    const boltBank = [];
    for (let i = 0; i < 22; i++) {
      const W = window.innerWidth, H = window.innerHeight;
      const cx = W * 0.50;
      const x1 = W * 0.02 + Math.random() * W * 0.96;
      const x2 = cx + (Math.random() - 0.5) * W * 0.20;
      boltBank.push(buildBolt(x1, 0, x2, H * 0.45 + Math.random() * H * 0.25, 7));
    }

    const schedule = [
      { t: 500,  bi: 0,  color: '#40e0ff', w: 3.0 },
      { t: 650,  bi: 1,  color: '#a0f8ff', w: 2.2 },
      { t: 780,  bi: 2,  color: '#40e0ff', w: 3.5 },
      { t: 880,  bi: 3,  color: '#ffffff', w: 2.5 },
      { t: 980,  bi: 4,  color: '#40e0ff', w: 3.0 },
      { t: 1080, bi: 5,  color: '#a0f8ff', w: 2.2 },
      { t: 1200, bi: 6,  color: '#40e0ff', w: 4.0 },
      { t: 1300, bi: 7,  color: '#ffffff', w: 2.5 },
      { t: 1400, bi: 8,  color: '#40e0ff', w: 3.0 },
      { t: 1500, bi: 9,  color: '#a0f8ff', w: 3.5 },
      { t: 1600, bi: 10, color: '#40e0ff', w: 2.5 },
      { t: 1700, bi: 11, color: '#ffffff', w: 3.0 },
    ];
    const active = [];
    let schedIdx = 0;

    const shatterBolts = [
      { t: 1820, bi: 12, color: '#ffffff', w: 5.5 },
      { t: 1845, bi: 13, color: '#40e0ff', w: 5.0 },
      { t: 1865, bi: 14, color: '#ffffff', w: 7.0 },
      { t: 1890, bi: 15, color: '#a0f8ff', w: 4.5 },
      { t: 1910, bi: 16, color: '#40e0ff', w: 6.0 },
      { t: 1940, bi: 17, color: '#ffffff', w: 5.0 },
    ];
    let shatterIdx = 0;

    let particles = [];
    function burstParticles() {
      const W = cvs.width, H = cvs.height;
      const cx = W / 2, cy = H * 0.50;
      for (let i = 0; i < 80; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 2 + Math.random() * 8;
        particles.push({
          x: cx, y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1.0,
          decay: 0.02 + Math.random() * 0.03,
          size: 1 + Math.random() * 3,
          color: Math.random() > 0.5 ? '#40e0ff' : '#ffffff',
        });
      }
    }

    function flash(opacity) {
      const f = document.createElement('div');
      f.className = 'adv-thunder-flash';
      f.style.opacity = String(opacity);
      overlay.appendChild(f);
      setTimeout(() => { if (f.parentNode) f.parentNode.removeChild(f); }, 200);
    }

    let particleBurst = false;

    function tick(now) {
      const el = now - start;
      const W  = cvs.width, H = cvs.height;

      ctx.clearRect(0, 0, W, H);
      const grad = ctx.createRadialGradient(W/2, H/2, 0, W/2, H/2, W * 0.80);
      grad.addColorStop(0,   'rgba(8,22,60,1)');
      grad.addColorStop(0.5, 'rgba(3,10,28,1)');
      grad.addColorStop(1,   'rgba(0,0,0,1)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      if (el < 1400) {
        const ga = Math.min(0.08, el / 1000 * 0.08);
        ctx.save();
        ctx.strokeStyle = `rgba(64,200,255,${ga})`;
        ctx.lineWidth = 0.5;
        for (let x = 0; x < W; x += 80) { ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,H); ctx.stroke(); }
        for (let y = 0; y < H; y += 80) { ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(W,y); ctx.stroke(); }
        ctx.restore();
      }

      while (schedIdx < schedule.length && el >= schedule[schedIdx].t) {
        const s = schedule[schedIdx++];
        active.push({ pts: boltBank[s.bi % boltBank.length], born: el, dur: 160 + Math.random() * 140, color: s.color, w: s.w });
        flash(0.28 + Math.random() * 0.30);
      }
      while (shatterIdx < shatterBolts.length && el >= shatterBolts[shatterIdx].t) {
        const s = shatterBolts[shatterIdx++];
        active.push({ pts: boltBank[s.bi % boltBank.length], born: el, dur: 280, color: s.color, w: s.w });
        flash(0.65 + Math.random() * 0.30);
      }

      for (let i = active.length - 1; i >= 0; i--) {
        const b = active[i];
        const age = el - b.born;
        if (age > b.dur) { active.splice(i, 1); continue; }
        const alpha = Math.sin((age / b.dur) * Math.PI);
        drawBolt(ctx, b.pts, alpha, b.color, b.w);
      }

      if (el >= 1820 && !particleBurst) {
        particleBurst = true;
        burstParticles();
      }
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx; p.y += p.vy;
        p.vx *= 0.96; p.vy *= 0.96;
        p.life -= p.decay;
        if (p.life <= 0) { particles.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = p.life * 0.9;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.restore();
      }

      if (el >= 1860 && !textShattered) {
        textShattered = true;
        label.classList.add('adv-thunder-shatter');
        sub.style.transition = 'opacity 0.12s';
        sub.style.opacity    = '0';
      }

      if (el >= 2200) {
        const t = Math.min(1, (el - 2200) / 700);
        overlay.style.opacity = String(1 - t);
      }

      if (el >= 2900 && !done) {
        done = true;
        cancelAnimationFrame(animId);
        window.removeEventListener('resize', resizeCvs);
        if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
        onDone && onDone();
        return;
      }

      animId = requestAnimationFrame(tick);
    }

    animId = requestAnimationFrame(tick);
  }

  return { play };
})();


/* ══════════════════════════════════════════════════════════════════
   HARD-CODED CURRICULUM CATALOG — Ultimate Fallback
   Used when Supabase DB is unavailable. Must NEVER be empty.
   ══════════════════════════════════════════════════════════════════ */
const CATALOG = {
  CENG: {
    name: 'Computer Engineering',
    code: 'CENG',
    icon: '💻',
    totalCredits: 108,
    courses: [
      // Year 1 Fall
      { code: 'MATH225', name: 'Linear Algebra with Applications', credits: 3, year: 1, semester: 1, type: 'required' },
      { code: 'PHYS220', name: 'Physics for Engineers', credits: 3, year: 1, semester: 1, type: 'required' },
      { code: 'CULT200', name: 'Introduction to Arab-Islamic Civilization', credits: 3, year: 1, semester: 1, type: 'required' },
      { code: 'MATH210', name: 'Calculus II', credits: 3, year: 1, semester: 1, type: 'required' },
      { code: 'ENGG200', name: 'Introduction to Engineering', credits: 3, year: 1, semester: 1, type: 'required' },
      { code: 'ENGL201', name: 'Composition and Research Skills', credits: 3, year: 1, semester: 1, type: 'required' },
      // Year 1 Spring
      { code: 'EENG250', name: 'Electric Circuits I', credits: 3, year: 1, semester: 2, type: 'required' },
      { code: 'CENG250', name: 'Digital Logic I', credits: 3, year: 1, semester: 2, type: 'required' },
      { code: 'MATH270', name: 'Ordinary Differential Equations', credits: 3, year: 1, semester: 2, type: 'required' },
      { code: 'ENGL251', name: 'Communication Skills', credits: 3, year: 1, semester: 2, type: 'required' },
      { code: 'CSCI250L', name: 'Introduction to Programming Lab', credits: 1, year: 1, semester: 2, type: 'lab' },
      { code: 'MATH220', name: 'Calculus III', credits: 3, year: 1, semester: 2, type: 'required' },
      { code: 'CSCI250', name: 'Introduction to Programming', credits: 3, year: 1, semester: 2, type: 'required' },
      // Year 2 Fall
      { code: 'CSCI300', name: 'Intermediate Programming with Objects', credits: 3, year: 2, semester: 1, type: 'required' },
      { code: 'EENG300', name: 'Electric Circuits II', credits: 3, year: 2, semester: 1, type: 'required' },
      { code: 'ENGG300', name: 'Engineering Economics', credits: 3, year: 2, semester: 1, type: 'required' },
      { code: 'MATH310', name: 'Probability & Statistics for Engineers', credits: 3, year: 2, semester: 1, type: 'required' },
      { code: 'CENG335', name: 'Digital Logic II', credits: 3, year: 2, semester: 1, type: 'required' },
      { code: 'CENG325', name: 'Software Applications and Design', credits: 3, year: 2, semester: 1, type: 'required' },
      { code: 'EENG301L', name: 'Electric Circuits Lab', credits: 1, year: 2, semester: 1, type: 'lab' },
      // Year 2 Spring
      { code: 'ARAB200', name: 'Arabic Language and Literature', credits: 3, year: 2, semester: 2, type: 'required' },
      { code: 'EENG350L', name: 'Electronic Circuits I Lab', credits: 1, year: 2, semester: 2, type: 'lab' },
      { code: 'CENG352L', name: 'Digital Logic Circuits Lab', credits: 1, year: 2, semester: 2, type: 'lab' },
      { code: 'CENG380', name: 'Microprocessors and Microcontrollers', credits: 3, year: 2, semester: 2, type: 'required' },
      { code: 'EENG385', name: 'Signals and Systems', credits: 3, year: 2, semester: 2, type: 'required' },
      { code: 'CENG375', name: 'Introduction to Database Systems', credits: 3, year: 2, semester: 2, type: 'required' },
      { code: 'EENG350', name: 'Electronic Circuits I', credits: 3, year: 2, semester: 2, type: 'required' },
      // Year 3 Fall
      { code: 'CENG430L', name: 'Linux Lab', credits: 1, year: 3, semester: 1, type: 'lab' },
      { code: 'EENG447', name: 'Analog Communication Systems', credits: 3, year: 3, semester: 1, type: 'required' },
      { code: 'CENG435', name: 'Mobile Application Development', credits: 3, year: 3, semester: 1, type: 'required' },
      { code: 'CENG415', name: 'Communication Networks', credits: 3, year: 3, semester: 1, type: 'required' },
      { code: 'CENG400L', name: 'Microcontroller Applications Lab', credits: 1, year: 3, semester: 1, type: 'lab' },
      { code: 'CENG420', name: 'Web Programming and Technologies', credits: 3, year: 3, semester: 1, type: 'required' },
      { code: 'CENG400', name: 'Computer Organization and Design', credits: 3, year: 3, semester: 1, type: 'required' },
      // Year 3 Spring
      { code: 'CENG450L', name: 'Scripting Languages Lab', credits: 1, year: 3, semester: 2, type: 'lab' },
      { code: 'CENG455L', name: 'Communication Networks Lab', credits: 1, year: 3, semester: 2, type: 'lab' },
      { code: 'CENG495', name: 'Senior Project', credits: 3, year: 3, semester: 2, type: 'required' },
      { code: 'EENG467L', name: 'Analog Communication Systems Lab', credits: 1, year: 3, semester: 2, type: 'lab' },
      { code: 'ENGG450', name: 'Engineering Ethics and Professional Practice', credits: 3, year: 3, semester: 2, type: 'required' },
      // Electives
      { code: 'CENG460', name: 'Operating Systems', credits: 3, year: 3, semester: 1, type: 'elective' },
      { code: 'CENG470', name: 'Data Structures and Algorithms', credits: 3, year: 3, semester: 2, type: 'elective' },
    ],
    prerequisites: [
      // ── Year 1 Spring ───────────────────────────────────────────
      // EENG250: Electric Circuits I — PDF: prereqs PHYS161,PHYS160,MATH161,MATH160,ENGL051; coreqs ENGG200,MATH210
      // (PHYS220, MATH210 map to the university's pre-university courses already passed at entry;
      //  ENGG200 and MATH210 are corequisites treated as prerequisites in the lock engine)
      { course_code: 'EENG250', prerequisite_code: 'PHYS220' },
      { course_code: 'EENG250', prerequisite_code: 'MATH210' },
      // CENG250: Digital Logic I — coreq EENG250 (must be taken alongside or after)
      { course_code: 'CENG250', prerequisite_code: 'EENG250' },
      // MATH270: Ordinary Differential Equations — prereq MATH210, coreq MATH225
      { course_code: 'MATH270', prerequisite_code: 'MATH210' },
      { course_code: 'MATH270', prerequisite_code: 'MATH225' },
      // MATH220: Calculus III — prereq MATH210
      { course_code: 'MATH220', prerequisite_code: 'MATH210' },
      // ENGL251: Communication Skills — prereq ENGL201
      { course_code: 'ENGL251', prerequisite_code: 'ENGL201' },
      // CSCI250L and CSCI250 are corequisites of each other (no lockable prereqs beyond year-0 entries)

      // ── Year 2 Fall ─────────────────────────────────────────────
      // CSCI300: Intermediate Programming with Objects — prereqs CSCI250L, CSCI250
      { course_code: 'CSCI300', prerequisite_code: 'CSCI250L' },
      { course_code: 'CSCI300', prerequisite_code: 'CSCI250' },
      // EENG300: Electric Circuits II — prereq EENG250, coreq EENG301L
      { course_code: 'EENG300', prerequisite_code: 'EENG250' },
      // ENGG300: Engineering Economics — prereqs ENGL201, MATH225; coreq MATH220
      { course_code: 'ENGG300', prerequisite_code: 'ENGL201' },
      { course_code: 'ENGG300', prerequisite_code: 'MATH225' },
      { course_code: 'ENGG300', prerequisite_code: 'MATH220' },
      // MATH310: Probability & Statistics — prereqs MATH210, ENGL201
      { course_code: 'MATH310', prerequisite_code: 'MATH210' },
      { course_code: 'MATH310', prerequisite_code: 'ENGL201' },
      // CENG335: Digital Logic II — prereqs CSCI250, CENG250
      { course_code: 'CENG335', prerequisite_code: 'CSCI250' },
      { course_code: 'CENG335', prerequisite_code: 'CENG250' },
      // CENG325: Software Applications and Design — prereq CSCI300
      { course_code: 'CENG325', prerequisite_code: 'CSCI300' },
      // EENG301L: Electric Circuits Lab — prereq EENG250, coreq EENG300
      { course_code: 'EENG301L', prerequisite_code: 'EENG250' },

      // ── Year 2 Spring ───────────────────────────────────────────
      // EENG350L: Electronic Circuits I Lab — prereqs EENG300, EENG250, EENG301L; coreq EENG350
      { course_code: 'EENG350L', prerequisite_code: 'EENG300' },
      { course_code: 'EENG350L', prerequisite_code: 'EENG250' },
      { course_code: 'EENG350L', prerequisite_code: 'EENG301L' },
      // CENG352L: Digital Logic Circuits Lab — prereqs CENG250, EENG301L; coreq CENG380
      { course_code: 'CENG352L', prerequisite_code: 'CENG250' },
      { course_code: 'CENG352L', prerequisite_code: 'EENG301L' },
      // CENG380: Microprocessors and Microcontrollers — prereqs CENG250, CENG335, EENG250, CSCI250; coreq CENG352L
      { course_code: 'CENG380', prerequisite_code: 'CENG250' },
      { course_code: 'CENG380', prerequisite_code: 'CENG335' },
      { course_code: 'CENG380', prerequisite_code: 'EENG250' },
      { course_code: 'CENG380', prerequisite_code: 'CSCI250' },
      { course_code: 'CENG380', prerequisite_code: 'CENG352L' },
      // EENG385: Signals and Systems — prereqs MATH225, EENG300; coreqs MATH310, MATH270
      { course_code: 'EENG385', prerequisite_code: 'MATH225' },
      { course_code: 'EENG385', prerequisite_code: 'EENG300' },
      { course_code: 'EENG385', prerequisite_code: 'MATH310' },
      { course_code: 'EENG385', prerequisite_code: 'MATH270' },
      // CENG375: Introduction to Database Systems — prereqs CENG325, CSCI300
      { course_code: 'CENG375', prerequisite_code: 'CENG325' },
      { course_code: 'CENG375', prerequisite_code: 'CSCI300' },
      // EENG350: Electronic Circuits I — prereqs ENGG200, CENG250, EENG300, EENG250; coreq EENG350L
      { course_code: 'EENG350', prerequisite_code: 'ENGG200' },
      { course_code: 'EENG350', prerequisite_code: 'CENG250' },
      { course_code: 'EENG350', prerequisite_code: 'EENG300' },
      { course_code: 'EENG350', prerequisite_code: 'EENG250' },

      // ── Year 3 Fall ─────────────────────────────────────────────
      // CENG430L: Linux Lab — prereqs CENG380, CENG325
      { course_code: 'CENG430L', prerequisite_code: 'CENG380' },
      { course_code: 'CENG430L', prerequisite_code: 'CENG325' },
      // EENG447: Analog Communication Systems — prereqs MATH310, EENG385
      { course_code: 'EENG447', prerequisite_code: 'MATH310' },
      { course_code: 'EENG447', prerequisite_code: 'EENG385' },
      // CENG435: Mobile Application Development — prereqs CENG325, CSCI300, CENG375
      { course_code: 'CENG435', prerequisite_code: 'CENG325' },
      { course_code: 'CENG435', prerequisite_code: 'CSCI300' },
      { course_code: 'CENG435', prerequisite_code: 'CENG375' },
      // CENG415: Communication Networks — prereqs CENG250, CENG325, CSCI250, CSCI300
      { course_code: 'CENG415', prerequisite_code: 'CENG250' },
      { course_code: 'CENG415', prerequisite_code: 'CENG325' },
      { course_code: 'CENG415', prerequisite_code: 'CSCI250' },
      { course_code: 'CENG415', prerequisite_code: 'CSCI300' },
      // CENG400L: Microcontroller Applications Lab — prereq CENG380
      { course_code: 'CENG400L', prerequisite_code: 'CENG380' },
      // CENG420: Web Programming and Technologies — prereqs CENG325, CSCI300, CENG375
      { course_code: 'CENG420', prerequisite_code: 'CENG325' },
      { course_code: 'CENG420', prerequisite_code: 'CSCI300' },
      { course_code: 'CENG420', prerequisite_code: 'CENG375' },
      // CENG400: Computer Organization and Design — prereqs CENG335, CENG250, CENG380
      { course_code: 'CENG400', prerequisite_code: 'CENG335' },
      { course_code: 'CENG400', prerequisite_code: 'CENG250' },
      { course_code: 'CENG400', prerequisite_code: 'CENG380' },

      // ── Year 3 Spring ───────────────────────────────────────────
      // CENG450L: Scripting Languages Lab — prereq CENG430L
      { course_code: 'CENG450L', prerequisite_code: 'CENG430L' },
      // CENG455L: Communication Networks Lab — prereq CENG415
      { course_code: 'CENG455L', prerequisite_code: 'CENG415' },
      // CENG495: Senior Project — prereqs CENG420, EENG350, EENG447, CENG435, CENG415, CENG380, CENG375
      { course_code: 'CENG495', prerequisite_code: 'CENG420' },
      { course_code: 'CENG495', prerequisite_code: 'EENG350' },
      { course_code: 'CENG495', prerequisite_code: 'EENG447' },
      { course_code: 'CENG495', prerequisite_code: 'CENG435' },
      { course_code: 'CENG495', prerequisite_code: 'CENG415' },
      { course_code: 'CENG495', prerequisite_code: 'CENG380' },
      { course_code: 'CENG495', prerequisite_code: 'CENG375' },
      // EENG467L: Analog Communication Systems Lab — prereq EENG447
      { course_code: 'EENG467L', prerequisite_code: 'EENG447' },
      // ENGG450: Engineering Ethics — prereq ENGL251; coreqs CENG495, ENGG300 (treated as prereqs)
      { course_code: 'ENGG450', prerequisite_code: 'ENGL251' },
      { course_code: 'ENGG450', prerequisite_code: 'CENG495' },
      { course_code: 'ENGG450', prerequisite_code: 'ENGG300' },

      // ── Major Electives ─────────────────────────────────────────
      // CENG460: Operating Systems — prereqs CENG380, CSCI300
      { course_code: 'CENG460', prerequisite_code: 'CENG380' },
      { course_code: 'CENG460', prerequisite_code: 'CSCI300' },
      // CENG470: Data Structures and Analysis of Algorithms — prereqs CENG325, CSCI300, CENG430L
      // CENG430L anchors this to Year 3 Spring (prevents it appearing before Fall is cleared)
      { course_code: 'CENG470', prerequisite_code: 'CENG325' },
      { course_code: 'CENG470', prerequisite_code: 'CSCI300' },
      { course_code: 'CENG470', prerequisite_code: 'CENG430L' },
    ]
  },
  EENG: {
    name: 'Electrical Engineering',
    code: 'EENG',
    icon: '⚡',
    totalCredits: 108,
    courses: [
      // Year 1 Fall
      { code: 'MATH225', name: 'Linear Algebra with Applications', credits: 3, year: 1, semester: 1, type: 'required' },
      { code: 'PHYS220', name: 'Physics for Engineers', credits: 3, year: 1, semester: 1, type: 'required' },
      { code: 'CULT200', name: 'Introduction to Arab-Islamic Civilization', credits: 3, year: 1, semester: 1, type: 'required' },
      { code: 'MATH210', name: 'Calculus II', credits: 3, year: 1, semester: 1, type: 'required' },
      { code: 'ENGG200', name: 'Introduction to Engineering', credits: 3, year: 1, semester: 1, type: 'required' },
      { code: 'ENGL201', name: 'Composition and Research Skills', credits: 3, year: 1, semester: 1, type: 'required' },
      // Year 1 Spring
      { code: 'EENG250', name: 'Electric Circuits I', credits: 3, year: 1, semester: 2, type: 'required' },
      { code: 'MATH270', name: 'Ordinary Differential Equations', credits: 3, year: 1, semester: 2, type: 'required' },
      { code: 'ENGL251', name: 'Communication Skills', credits: 3, year: 1, semester: 2, type: 'required' },
      { code: 'MATH220', name: 'Calculus III', credits: 3, year: 1, semester: 2, type: 'required' },
      { code: 'CSCI250', name: 'Introduction to Programming', credits: 3, year: 1, semester: 2, type: 'required' },
      { code: 'PHYS221', name: 'Physics for Engineers II', credits: 3, year: 1, semester: 2, type: 'required' },
      // Year 2 Fall
      { code: 'EENG300', name: 'Electric Circuits II', credits: 3, year: 2, semester: 1, type: 'required' },
      { code: 'ENGG300', name: 'Engineering Economics', credits: 3, year: 2, semester: 1, type: 'required' },
      { code: 'MATH310', name: 'Probability & Statistics for Engineers', credits: 3, year: 2, semester: 1, type: 'required' },
      { code: 'EENG320', name: 'Electromagnetic Fields I', credits: 3, year: 2, semester: 1, type: 'required' },
      { code: 'EENG301L', name: 'Electric Circuits Lab', credits: 1, year: 2, semester: 1, type: 'lab' },
      { code: 'EENG310', name: 'Electronic Circuits I', credits: 3, year: 2, semester: 1, type: 'required' },
      // Year 2 Spring
      { code: 'ARAB200', name: 'Arabic Language and Literature', credits: 3, year: 2, semester: 2, type: 'required' },
      { code: 'EENG350', name: 'Electronic Circuits II', credits: 3, year: 2, semester: 2, type: 'required' },
      { code: 'EENG350L', name: 'Electronic Circuits Lab', credits: 1, year: 2, semester: 2, type: 'lab' },
      { code: 'EENG385', name: 'Signals and Systems', credits: 3, year: 2, semester: 2, type: 'required' },
      { code: 'EENG360', name: 'Electromagnetic Fields II', credits: 3, year: 2, semester: 2, type: 'required' },
      { code: 'EENG370', name: 'Control Systems I', credits: 3, year: 2, semester: 2, type: 'required' },
      // Year 3 Fall
      { code: 'EENG420', name: 'Power Systems I', credits: 3, year: 3, semester: 1, type: 'required' },
      { code: 'EENG430', name: 'Digital Signal Processing', credits: 3, year: 3, semester: 1, type: 'required' },
      { code: 'EENG447', name: 'Analog Communication Systems', credits: 3, year: 3, semester: 1, type: 'required' },
      { code: 'EENG440', name: 'Control Systems II', credits: 3, year: 3, semester: 1, type: 'required' },
      { code: 'EENG420L', name: 'Power Systems Lab', credits: 1, year: 3, semester: 1, type: 'lab' },
      // Year 3 Spring
      { code: 'EENG495', name: 'Senior Project', credits: 3, year: 3, semester: 2, type: 'required' },
      { code: 'EENG460', name: 'Power Electronics', credits: 3, year: 3, semester: 2, type: 'required' },
      { code: 'EENG467L', name: 'Communication Systems Lab', credits: 1, year: 3, semester: 2, type: 'lab' },
      { code: 'ENGG450', name: 'Engineering Ethics and Professional Practice', credits: 3, year: 3, semester: 2, type: 'required' },
      // Electives
      { code: 'EENG470', name: 'Renewable Energy Systems', credits: 3, year: 3, semester: 1, type: 'elective' },
      { code: 'EENG480', name: 'Wireless Communications', credits: 3, year: 3, semester: 2, type: 'elective' },
    ],
    prerequisites: [
      { course_code: 'EENG250', prerequisite_code: 'PHYS220' },
      { course_code: 'EENG250', prerequisite_code: 'MATH210' },
      { course_code: 'MATH270', prerequisite_code: 'MATH210' },
      { course_code: 'MATH220', prerequisite_code: 'MATH210' },
      { course_code: 'EENG300', prerequisite_code: 'EENG250' },
      { course_code: 'ENGG300', prerequisite_code: 'ENGL201' },
      { course_code: 'ENGG300', prerequisite_code: 'MATH225' },
      { course_code: 'ENGG300', prerequisite_code: 'MATH220' },
      { course_code: 'MATH310', prerequisite_code: 'MATH210' },
      { course_code: 'EENG320', prerequisite_code: 'PHYS220' },
      { course_code: 'EENG320', prerequisite_code: 'MATH270' },
      { course_code: 'EENG301L', prerequisite_code: 'EENG250' },
      { course_code: 'EENG310', prerequisite_code: 'EENG250' },
      { course_code: 'EENG350', prerequisite_code: 'EENG300' },
      { course_code: 'EENG350L', prerequisite_code: 'EENG300' },
      { course_code: 'EENG350L', prerequisite_code: 'EENG310' },
      { course_code: 'EENG385', prerequisite_code: 'MATH225' },
      { course_code: 'EENG385', prerequisite_code: 'EENG300' },
      { course_code: 'EENG360', prerequisite_code: 'EENG320' },
      { course_code: 'EENG370', prerequisite_code: 'MATH270' },
      { course_code: 'EENG370', prerequisite_code: 'EENG300' },
      { course_code: 'EENG420', prerequisite_code: 'EENG300' },
      { course_code: 'EENG420', prerequisite_code: 'EENG350' },
      { course_code: 'EENG430', prerequisite_code: 'EENG385' },
      { course_code: 'EENG447', prerequisite_code: 'EENG385' },
      { course_code: 'EENG440', prerequisite_code: 'EENG370' },
      { course_code: 'EENG420L', prerequisite_code: 'EENG420' },
      { course_code: 'EENG460', prerequisite_code: 'EENG350' },
      { course_code: 'EENG467L', prerequisite_code: 'EENG447' },
    ]
  }
};


/* ══════════════════════════════════════════════════════════════════
   ACADEMIC ADVISOR MODULE — The Storm Oracle
   AI-Powered · Database-Driven · Real Prerequisite Chains
   ══════════════════════════════════════════════════════════════════ */
const ADV = (() => {

  /* ── Supabase Client ──────────────────────────────────────────── */
  let supabase = null;
  function getSupabase() {
    if (supabase) return supabase;
    if (typeof window !== 'undefined' && window.supabase) {
      supabase = window.supabase;
      console.log('[THUNY] Using window.supabase client');
      return supabase;
    }
    if (window.THUNY_SUPABASE_URL && window.THUNY_SUPABASE_ANON_KEY) {
      try {
        const { createClient } = window.supabaseJs || {};
        if (createClient) {
          supabase = createClient(window.THUNY_SUPABASE_URL, window.THUNY_SUPABASE_ANON_KEY);
          console.log('[THUNY] Created new Supabase client');
        } else {
          console.warn('[THUNY] window.supabaseJs.createClient not available');
        }
      } catch (e) {
        console.warn('[THUNY] Could not create Supabase client:', e);
      }
    } else {
      console.warn('[THUNY] THUNY_SUPABASE_URL or THUNY_SUPABASE_ANON_KEY not set');
    }
    return supabase;
  }

  /* ── Edge Function URL ────────────────────────────────────────── */
  function edgeUrl() {
    return `${window.THUNY_SUPABASE_URL}/functions/v1/academic-advisor`;
  }

  /* ── State ──────────────────────────────────────────────────── */
  let state = {
    step: 0,
    major: null,
    year: null,
    preferredCreditsPerSemester: 15,
    summerAvailable: false,
    completedCodes: [],
    failedCourses: [],
    retakingCourses: [],
    courseStatuses: {},        // { [code]: 'passed' | 'failed' | 'retaking' | 'remaining' }
    conversationHistory: [],
    planGenerated: false,
    currentPlan: null,
    currentSessionId: null,
    currentPlanId: null,
    isTyping: false,
    transcriptOpen: false,
    questions: [],
    answers: [],
    _generatedQuestions: [],
    curriculumLoaded: false,
    courses: [],
    prerequisites: [],
    usingFallbackCatalog: false,
  };

  /* ── DOM helpers ─────────────────────────────────────────────── */
  const $ = id => document.getElementById(id);
  const msgsEl      = () => $('adv-messages');
  const choicesEl   = () => $('adv-choices-grid');
  const choicesZone = () => document.querySelector('.adv-choices-zone');
  const bubbleTextEl  = () => $('adv-bubble-text');
  const speechBubbleEl = () => $('adv-speech-bubble');
  const lightningEl  = () => $('adv-lightning-flash');

  /* ══════════════════════════════════════════════════════════════
     LIGHTNING FLASH
  ══════════════════════════════════════════════════════════════ */
  function thunderFlash() {
    const flash = lightningEl();
    if (!flash) return;
    flash.classList.add('active');
    setTimeout(() => flash.classList.remove('active'), 220);
  }

  /* ══════════════════════════════════════════════════════════════
     THUNDER SOUND — Web Audio synthesized thunder rumble
  ══════════════════════════════════════════════════════════════ */
  function playThunderSound() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();

      // ── Crack: sharp high-freq burst ────────────────────────
      const crackBuf = ctx.createBuffer(1, ctx.sampleRate * 0.12, ctx.sampleRate);
      const crackData = crackBuf.getChannelData(0);
      for (let i = 0; i < crackData.length; i++) {
        crackData[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / crackData.length, 2.5);
      }
      const crack = ctx.createBufferSource();
      crack.buffer = crackBuf;
      const crackFilter = ctx.createBiquadFilter();
      crackFilter.type = 'highpass';
      crackFilter.frequency.value = 1800;
      const crackGain = ctx.createGain();
      crackGain.gain.setValueAtTime(1.8, ctx.currentTime);
      crackGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
      crack.connect(crackFilter);
      crackFilter.connect(crackGain);
      crackGain.connect(ctx.destination);
      crack.start(ctx.currentTime);

      // ── Rumble: low-freq rolling noise ──────────────────────
      const rumbleDur = 2.4;
      const rumbleBuf = ctx.createBuffer(1, ctx.sampleRate * rumbleDur, ctx.sampleRate);
      const rumbleData = rumbleBuf.getChannelData(0);
      for (let i = 0; i < rumbleData.length; i++) {
        rumbleData[i] = Math.random() * 2 - 1;
      }
      const rumble = ctx.createBufferSource();
      rumble.buffer = rumbleBuf;
      const rumbleFilter = ctx.createBiquadFilter();
      rumbleFilter.type = 'lowpass';
      rumbleFilter.frequency.value = 140;
      rumbleFilter.Q.value = 0.8;
      const rumbleGain = ctx.createGain();
      rumbleGain.gain.setValueAtTime(0.001, ctx.currentTime + 0.04);
      rumbleGain.gain.linearRampToValueAtTime(1.2, ctx.currentTime + 0.18);
      rumbleGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + rumbleDur);
      rumble.connect(rumbleFilter);
      rumbleFilter.connect(rumbleGain);
      rumbleGain.connect(ctx.destination);
      rumble.start(ctx.currentTime + 0.04);

      // Auto-close context after sound ends
      setTimeout(() => { try { ctx.close(); } catch(e){} }, (rumbleDur + 0.3) * 1000);
    } catch (e) {
      console.warn('[THUNY] Thunder sound failed:', e);
    }
  }

  /* ══════════════════════════════════════════════════════════════
     AMBIENT LIGHTNING
  ══════════════════════════════════════════════════════════════ */
  function initAmbientLightning() {
    const canvas = document.querySelector('.adv-ambient-lightning-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W, H;

    function resize() {
      W = canvas.width  = window.innerWidth;
      H = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    function buildBolt(x1, y1, x2, y2, depth) {
      if (depth <= 0) return [{ x: x1, y: y1 }, { x: x2, y: y2 }];
      const mx = (x1 + x2) / 2 + (Math.random() - 0.5) * 120;
      const my = (y1 + y2) / 2 + (Math.random() - 0.5) * 60;
      return [
        ...buildBolt(x1, y1, mx, my, depth - 1),
        ...buildBolt(mx, my, x2, y2, depth - 1).slice(1),
      ];
    }

    const bolts = [];
    let lastBolt = 0;

    function maybeSpawnBolt(now) {
      if (now - lastBolt < 4000 + Math.random() * 8000) return;
      if (state.isTyping) return;
      lastBolt = now;

      const side = Math.random() > 0.5;
      const x1 = side ? W * (0.05 + Math.random() * 0.25) : W * (0.70 + Math.random() * 0.25);
      const y1 = 0;
      const x2 = x1 + (Math.random() - 0.5) * 200;
      const y2 = H * (0.30 + Math.random() * 0.35);
      const pts = buildBolt(x1, y1, x2, y2, 5);
      bolts.push({ pts, born: now, dur: 180 + Math.random() * 120, color: Math.random() > 0.5 ? '#40e0ff' : '#a0f8ff', w: 1.5 + Math.random() * 1.5 });
      thunderFlash();
    }

    function drawAmbientBolt(pts, alpha, color, width) {
      if (!pts || pts.length < 2) return;
      ctx.save();
      ctx.globalAlpha = alpha * 0.45;
      ctx.strokeStyle = color;
      ctx.lineWidth = width + 3;
      ctx.shadowColor = color;
      ctx.shadowBlur = 25;
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
      ctx.stroke();
      ctx.globalAlpha = alpha * 0.90;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = width * 0.5;
      ctx.shadowBlur = 8;
      ctx.stroke();
      ctx.restore();
    }

    function drawFrame(now) {
      ctx.clearRect(0, 0, W, H);
      maybeSpawnBolt(now);

      for (let i = bolts.length - 1; i >= 0; i--) {
        const b = bolts[i];
        const age = now - b.born;
        if (age > b.dur) { bolts.splice(i, 1); continue; }
        const alpha = Math.sin((age / b.dur) * Math.PI);
        drawAmbientBolt(b.pts, alpha, b.color, b.w);
      }
      requestAnimationFrame(drawFrame);
    }
    requestAnimationFrame(drawFrame);
  }

  /* ══════════════════════════════════════════════════════════════
     PARTICLES
  ══════════════════════════════════════════════════════════════ */
  function initParticles() {
    const canvas = $('adv-particles');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W, H, particles = [];

    function resize() {
      W = canvas.width  = window.innerWidth;
      H = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < 40; i++) {
      particles.push({
        x:     Math.random() * (W || window.innerWidth),
        y:     Math.random() * (H || window.innerHeight),
        vx:    (Math.random() - 0.5) * 0.3,
        vy:    (Math.random() - 0.5) * 0.3,
        r:     Math.random() * 2.0 + 0.4,
        alpha: Math.random() * 0.45 + 0.10,
        type:  'network',
      });
    }
    for (let i = 0; i < 25; i++) {
      particles.push({
        x:     Math.random() * (W || window.innerWidth),
        y:     Math.random() * (H || window.innerHeight),
        vx:    (Math.random() - 0.5) * 0.5,
        vy:    -(0.6 + Math.random() * 1.8),
        r:     0.8 + Math.random() * 1.2,
        alpha: 0.12 + Math.random() * 0.28,
        type:  'rain',
        length: 8 + Math.random() * 20,
      });
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);

      const net = particles.filter(p => p.type === 'network');
      for (let i = 0; i < net.length; i++) {
        for (let j = i + 1; j < net.length; j++) {
          const dx = net[i].x - net[j].x;
          const dy = net[i].y - net[j].y;
          const dist = Math.sqrt(dx*dx + dy*dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(net[i].x, net[i].y);
            ctx.lineTo(net[j].x, net[j].y);
            ctx.strokeStyle = `rgba(40,140,255,${0.09 * (1 - dist/120)})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;

        if (p.type === 'rain') {
          if (p.y < -30) { p.y = H + 10; p.x = Math.random() * W; }
          if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.strokeStyle = `rgba(64,210,255,${p.alpha})`;
          ctx.lineWidth = p.r;
          ctx.shadowColor = 'rgba(64,210,255,0.5)';
          ctx.shadowBlur = 3;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + p.vx * p.length * 0.5, p.y + p.vy * p.length * 0.5);
          ctx.stroke();
          ctx.restore();
        } else {
          if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
          if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(64,200,255,${p.alpha})`;
          ctx.fill();
        }
      });
      requestAnimationFrame(draw);
    }
    draw();
  }

  /* ══════════════════════════════════════════════════════════════
     TYPEWRITER
  ══════════════════════════════════════════════════════════════ */
  let typewriterTimer = null;

  function showThinking() {
    const bubble = speechBubbleEl();
    const textEl = bubbleTextEl();
    if (!bubble || !textEl) return;
    textEl.innerHTML = `
      <div class="adv-bubble-thinking">
        <div class="adv-think-dot"></div>
        <div class="adv-think-dot"></div>
        <div class="adv-think-dot"></div>
      </div>`;
    bubble.classList.add('visible');
    activateBeam(true);
  }

  function activateBeam(on) {
    const beam = document.querySelector('.adv-speech-beam');
    if (!beam) return;
    if (on) beam.classList.add('active');
    else beam.classList.remove('active');
  }

  function typewriterSpeak(text, onDone) {
    const bubble = speechBubbleEl();
    const textEl = bubbleTextEl();
    if (!bubble || !textEl) { onDone && onDone(); return; }

    bubble.classList.add('visible');
    activateBeam(true);
    thunderFlash();

    if (typewriterTimer) clearInterval(typewriterTimer);

    function processHTML(t) {
      return t
        .replace(/\*\*(.*?)\*\*/g, (_, m) => `<strong>${m}</strong>`)
        .replace(/`([^`]+)`/g, (_, m) => `<span class="adv-code-flash">${m}</span>`)
        .replace(/\n/g, '<br>');
    }

    const html  = processHTML(text);
    const plain = text.replace(/\*\*(.*?)\*\*/g, '$1').replace(/`([^`]+)`/g, '$1').replace(/\\n/g, '\n');

    textEl.innerHTML = '<span class="adv-bubble-cursor"></span>';
    let i = 0;
    const speed = Math.max(14, Math.min(30, 2800 / plain.length));

    state.isTyping = true;
    lockChoices(true);

    typewriterTimer = setInterval(() => {
      i++;
      if (i >= plain.length) {
        clearInterval(typewriterTimer);
        typewriterTimer = null;
        textEl.innerHTML = html;
        state.isTyping = false;
        lockChoices(false);
        onDone && onDone();
        return;
      }
      const displayed = plain.substring(0, i);
      textEl.innerHTML = displayed.replace(/\n/g, '<br>') + '<span class="adv-bubble-cursor"></span>';
    }, speed);
  }

  function hideSpeechBubble() {
    const bubble = speechBubbleEl();
    if (bubble) bubble.classList.remove('visible');
    activateBeam(false);
  }

  function lockChoices(locked) {
    const zone = choicesZone();
    if (zone) {
      if (locked) zone.classList.add('locked');
      else zone.classList.remove('locked');
    }
  }


  /* ══════════════════════════════════════════════════════════════
     CHOICE ORBS
  ══════════════════════════════════════════════════════════════ */
  function renderChoices(choices) {
    const grid = choicesEl();
    if (!grid) return;
    grid.innerHTML = '';

    const zone = choicesZone();
    if (!zone) return;

    if (choices.length === 0) {
      zone.classList.remove('has-choices');
      return;
    }

    zone.classList.add('has-choices');

    choices.forEach((ch, idx) => {
      const btn = document.createElement('button');
      btn.className = 'adv-choice-orb';
      if (state.major === 'CENG') btn.classList.add('ceng-orb');
      else if (state.major === 'EENG') btn.classList.add('eeng-orb');

      btn.textContent = ch.label;
      btn.onclick = () => {
        if (state.isTyping) return;
        pickChoice(ch, btn);
      };
      grid.appendChild(btn);
    });
  }

  function clearChoices() {
    const grid = choicesEl();
    if (grid) grid.innerHTML = '';
    const zone = choicesZone();
    if (zone) zone.classList.remove('has-choices');
  }

  /* ══════════════════════════════════════════════════════════════
     FREE TEXT INPUT — for text_input question type
  ══════════════════════════════════════════════════════════════ */
  function renderTextInput(q) {
    const grid = choicesEl();
    const zone = choicesZone();
    if (!grid || !zone) return;

    grid.innerHTML = '';
    zone.classList.add('has-choices');

    const wrap = document.createElement('div');
    wrap.className = 'adv-text-input-wrap';

    const textarea = document.createElement('textarea');
    textarea.className   = 'adv-text-input';
    textarea.placeholder = q.placeholder || 'Type your answer here...';
    textarea.rows        = 3;
    textarea.maxLength   = 400;

    const footer = document.createElement('div');
    footer.className = 'adv-text-input-footer';

    const counter = document.createElement('span');
    counter.className   = 'adv-text-char-count';
    counter.textContent = '0 / 400';

    const submitBtn = document.createElement('button');
    submitBtn.className  = 'adv-text-submit-btn';
    submitBtn.innerHTML  = '⚡ Submit Answer';
    submitBtn.disabled   = true;

    const majorClass = state.major === 'CENG' ? 'ceng-orb' : state.major === 'EENG' ? 'eeng-orb' : '';
    if (majorClass) submitBtn.classList.add(majorClass);

    textarea.addEventListener('input', () => {
      const len = textarea.value.trim().length;
      counter.textContent = `${textarea.value.length} / 400`;
      submitBtn.disabled  = len < 2;
      counter.classList.toggle('adv-char-warn', textarea.value.length > 360);
    });

    // Submit on Enter (not Shift+Enter)
    textarea.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        if (!submitBtn.disabled) doSubmit();
      }
    });

    function doSubmit() {
      if (state.isTyping) return;
      const val = textarea.value.trim();
      if (!val) return;
      clearChoices();
      hideSpeechBubble();
      showUserTag(val.length > 40 ? val.slice(0, 40) + '…' : val);
      addUserMessageLog(val);
      thunderFlash();
      state.answers.push({ questionId: q.id, answer: val });
      state.questions.shift();
      setTimeout(() => askNextQuestion(), 500);
    }

    submitBtn.addEventListener('click', doSubmit);

    footer.appendChild(counter);
    footer.appendChild(submitBtn);
    wrap.appendChild(textarea);
    wrap.appendChild(footer);
    grid.appendChild(wrap);

    // Focus after robot finishes speaking (1.2 s delay matches typewriter)
    setTimeout(() => textarea.focus(), 1400);
  }

  /* ══════════════════════════════════════════════════════════════
     WORKLOAD SETUP SCREEN — Stage 1.5
     Student sets their per-semester credit load + summer availability
     BEFORE the course review, so stats are accurate immediately.
  ══════════════════════════════════════════════════════════════ */
  function renderWorkloadSetup() {
    const grid = choicesEl();
    const zone = choicesZone();
    if (!grid || !zone) return;

    grid.innerHTML = '';
    zone.classList.add('has-choices');

    const majorColor = state.major === 'CENG' ? '#40e0ff' : '#ffd060';

    const wrap = document.createElement('div');
    wrap.className = 'adv-workload-wrap';

    wrap.innerHTML = `
      <div class="adv-wl-header">
        <span class="adv-wl-icon">⚡</span>
        <span class="adv-wl-title">Semester Capacity Setup</span>
      </div>

      <div class="adv-wl-section">
        <div class="adv-wl-label">How many credits can you handle per semester?</div>
        <div class="adv-wl-hint">Consider work, family, and other commitments honestly.</div>
        <div class="adv-wl-credit-grid" id="adv-wl-credit-grid">
          <button class="adv-wl-credit-btn" data-credits="9">
            <span class="adv-wl-cr-num">9</span>
            <span class="adv-wl-cr-label">Very light<br><small>Part-time / heavy commitments</small></span>
          </button>
          <button class="adv-wl-credit-btn" data-credits="12">
            <span class="adv-wl-cr-num">12</span>
            <span class="adv-wl-cr-label">Light<br><small>Work full-time or major obligations</small></span>
          </button>
          <button class="adv-wl-credit-btn adv-wl-cr-selected" data-credits="15">
            <span class="adv-wl-cr-num">15</span>
            <span class="adv-wl-cr-label">Standard ✓<br><small>Typical load, balanced schedule</small></span>
          </button>
          <button class="adv-wl-credit-btn" data-credits="18">
            <span class="adv-wl-cr-num">18</span>
            <span class="adv-wl-cr-label">Heavy<br><small>Fully committed, high capacity</small></span>
          </button>
          <button class="adv-wl-credit-btn" data-credits="21">
            <span class="adv-wl-cr-num">21</span>
            <span class="adv-wl-cr-label">Maximum<br><small>All-in, no outside commitments</small></span>
          </button>
        </div>
      </div>

      <div class="adv-wl-section">
        <div class="adv-wl-label">Are you available for summer semesters?</div>
        <div class="adv-wl-hint">Summer courses can cut 1–2 semesters off your timeline.</div>
        <div class="adv-wl-summer-grid" id="adv-wl-summer-grid">
          <button class="adv-wl-summer-btn" data-summer="every">
            <span class="adv-wl-sum-icon">☀️</span>
            <span class="adv-wl-sum-label">Every summer<br><small>Max 6–9 credits allowed</small></span>
          </button>
          <button class="adv-wl-summer-btn" data-summer="sometimes">
            <span class="adv-wl-sum-icon">🌤️</span>
            <span class="adv-wl-sum-label">Occasionally<br><small>1–2 light courses when possible</small></span>
          </button>
          <button class="adv-wl-summer-btn adv-wl-sum-selected" data-summer="never">
            <span class="adv-wl-sum-icon">🚫</span>
            <span class="adv-wl-sum-label">Not available<br><small>Summer is off-limits for me</small></span>
          </button>
        </div>
      </div>

      <div class="adv-wl-footer">
        <div class="adv-wl-preview" id="adv-wl-preview">
          Up to <strong id="adv-wl-preview-cr" style="color:${majorColor}">15 credits/semester</strong> · 
          <span id="adv-wl-preview-sum" style="color:rgba(160,210,240,0.65)">No summer sessions</span>
        </div>
        <button class="adv-wl-confirm-btn" id="adv-wl-confirm">
          ⚡ Confirm & Review Courses
        </button>
      </div>
    `;

    grid.appendChild(wrap);

    // ── Interaction logic ────────────────────────────────────────
    let selectedCredits = 15;
    let selectedSummer  = 'never';

    function updatePreview() {
      const cr  = document.getElementById('adv-wl-preview-cr');
      const sum = document.getElementById('adv-wl-preview-sum');
      if (cr)  cr.textContent  = `${selectedCredits} credits/semester`;
      if (sum) sum.textContent = selectedSummer === 'every'
        ? 'Summers included'
        : selectedSummer === 'sometimes'
        ? 'Occasional summer courses'
        : 'No summer sessions';
    }

    wrap.addEventListener('click', (e) => {
      const crBtn = e.target.closest('.adv-wl-credit-btn');
      if (crBtn) {
        wrap.querySelectorAll('.adv-wl-credit-btn').forEach(b => b.classList.remove('adv-wl-cr-selected'));
        crBtn.classList.add('adv-wl-cr-selected');
        selectedCredits = parseInt(crBtn.dataset.credits);
        updatePreview();
        return;
      }

      const sumBtn = e.target.closest('.adv-wl-summer-btn');
      if (sumBtn) {
        wrap.querySelectorAll('.adv-wl-summer-btn').forEach(b => b.classList.remove('adv-wl-sum-selected'));
        sumBtn.classList.add('adv-wl-sum-selected');
        selectedSummer = sumBtn.dataset.summer;
        updatePreview();
        return;
      }

      const confirmBtn = e.target.closest('#adv-wl-confirm');
      if (confirmBtn) {
        state.preferredCreditsPerSemester = selectedCredits;
        state.summerAvailable = selectedSummer !== 'never';
        state.summerFrequency = selectedSummer; // 'every' | 'sometimes' | 'never'

        clearChoices();
        hideSpeechBubble();
        thunderFlash();
        const sumStr = selectedSummer === 'every' ? 'summers included' : selectedSummer === 'sometimes' ? 'occasional summer courses' : 'no summers';
        showUserTag(`${selectedCredits} cr/sem · ${sumStr}`);
        addUserMessageLog(`Workload: ${selectedCredits} credits/semester, summer: ${selectedSummer}`);
        setTimeout(() => processInput('__WORKLOAD_DONE__', 'Workload setup done'), 400);
      }
    });
  }

  /* ══════════════════════════════════════════════════════════════
     COURSE REVIEW SCREEN — Stage 2
     Students see ALL courses grouped by year/semester and mark
     each one as: Passed ✅ | Failed ❌ | Retaking 🔄 | Not taken ⏭
  ══════════════════════════════════════════════════════════════ */
  function renderCourseReview() {
    const grid = choicesEl();
    const zone = choicesZone();
    if (!grid || !zone) return;

    grid.innerHTML = '';
    zone.classList.add('has-choices');

    // Group courses by year then semester
    const grouped = {};
    const semLabel = { 1: 'Fall', 2: 'Spring', 3: 'Summer' };
    for (const c of state.courses) {
      const key = `Year ${c.year}`;
      if (!grouped[key]) grouped[key] = {};
      const semKey = semLabel[c.semester] || `Sem ${c.semester}`;
      if (!grouped[key][semKey]) grouped[key][semKey] = [];
      grouped[key][semKey].push(c);
    }

    // Initialize statuses — pre-populate based on student's declared year.
    // Courses belonging to years strictly before state.year are assumed passed.
    // The student can correct any exceptions in the review below.
    for (const c of state.courses) {
      if (!state.courseStatuses[c.code]) {
        state.courseStatuses[c.code] = (state.year && c.year < state.year) ? 'passed' : 'remaining';
      }
    }
    // Enforce prerequisite consistency on the initial pre-populated state
    _enforcePrereqCascade();

    const majorColor = state.major === 'CENG' ? '#40e0ff' : '#ffd060';
    const totalProgramCredits = CATALOG[state.major]?.totalCredits || 108;

    const wrap = document.createElement('div');
    wrap.className = 'adv-course-review-wrap';

    // Header
    const header = document.createElement('div');
    header.className = 'adv-cr-header';
    header.innerHTML = `
      <div class="adv-cr-header-top">
        <div class="adv-cr-title">
          <span class="adv-cr-icon">📋</span>
          <span>Course Status Review</span>
        </div>
        <div class="adv-cr-capacity-badge">
          <span style="color:${majorColor}">⚡ ${state.preferredCreditsPerSemester} cr/sem</span>
          ${state.summerAvailable ? '<span style="color:#34d972">· ☀️ Summer</span>' : ''}
        </div>
      </div>
      <div class="adv-cr-legend">
        <span class="adv-cr-leg passed">✅ Passed</span>
        <span class="adv-cr-leg failed">❌ Failed</span>
        <span class="adv-cr-leg retaking">🔄 Retaking</span>
        <span class="adv-cr-leg remaining">⏭ Not Taken</span>
        <span class="adv-cr-leg" style="color:rgba(255,144,64,0.85)">🔒 Prereq locked</span>
      </div>
      <div class="adv-cr-progress-wrap">
        <div class="adv-cr-progress-bar">
          <div class="adv-cr-progress-fill" id="adv-cr-progress-fill" style="width:0%;background:${majorColor};"></div>
        </div>
        <div class="adv-cr-progress-labels">
          <span id="adv-cr-progress-pct" style="color:${majorColor}">0% complete</span>
          <span id="adv-cr-progress-sems" style="color:rgba(160,210,240,0.55)">— semesters remaining</span>
        </div>
      </div>
    `;
    wrap.appendChild(header);

    // Quick actions bar
    const quickBar = document.createElement('div');
    quickBar.className = 'adv-cr-quickbar';
    quickBar.innerHTML = `
      <button class="adv-cr-quick-btn" data-action="all-passed">✅ Mark All Passed</button>
      <button class="adv-cr-quick-btn" data-action="clear-all">↺ Reset All</button>
      <div class="adv-cr-stats" id="adv-cr-stats">0 passed · 0 failed · 0 remaining</div>
    `;
    wrap.appendChild(quickBar);

    // Course list grouped by year/semester
    const listWrap = document.createElement('div');
    listWrap.className = 'adv-cr-list';

    const sortedYears = Object.keys(grouped).sort();
    for (const yearKey of sortedYears) {
      const yearDiv = document.createElement('div');
      yearDiv.className = 'adv-cr-year-group';

      const yearHeader = document.createElement('div');
      yearHeader.className = 'adv-cr-year-header';
      yearHeader.style.borderColor = majorColor;
      yearHeader.textContent = yearKey;
      yearDiv.appendChild(yearHeader);

      const semesters = grouped[yearKey];
      const semOrder = ['Fall', 'Spring', 'Summer'];
      for (const semKey of semOrder) {
        if (!semesters[semKey]) continue;
        const semDiv = document.createElement('div');
        semDiv.className = 'adv-cr-sem-group';

        const semHeader = document.createElement('div');
        semHeader.className = 'adv-cr-sem-header';
        semHeader.textContent = semKey;
        semDiv.appendChild(semHeader);

        for (const course of semesters[semKey]) {
          const row = document.createElement('div');
          row.className = `adv-cr-course-row`;
          row.dataset.code = course.code;
          row.dataset.status = state.courseStatuses[course.code] || 'remaining';

          row.innerHTML = `
            <div class="adv-cr-course-info">
              <span class="adv-cr-code">${course.code}</span>
              <span class="adv-cr-lock-icon" title="This course is locked: a required prerequisite has not been passed yet" style="display:none">🔒</span>
              <span class="adv-cr-name">${course.name}</span>
              <span class="adv-cr-credits">${course.credits}cr</span>
              <span class="adv-cr-type-badge ${course.type}">${course.type}</span>
            </div>
            <div class="adv-cr-status-btns">
              <button class="adv-cr-status-btn passed"    data-code="${course.code}" data-status="passed"    title="Passed">✅</button>
              <button class="adv-cr-status-btn failed"    data-code="${course.code}" data-status="failed"    title="Failed/Withdrawn">❌</button>
              <button class="adv-cr-status-btn retaking"  data-code="${course.code}" data-status="retaking"  title="Currently Retaking">🔄</button>
              <button class="adv-cr-status-btn remaining" data-code="${course.code}" data-status="remaining" title="Not Taken Yet">⏭</button>
            </div>
          `;

          // Highlight active button
          _updateRowHighlight(row, state.courseStatuses[course.code] || 'remaining');
          semDiv.appendChild(row);
        }

        yearDiv.appendChild(semDiv);
      }
      listWrap.appendChild(yearDiv);
    }
    wrap.appendChild(listWrap);

    // Confirm button
    const footer = document.createElement('div');
    footer.className = 'adv-cr-footer';
    footer.innerHTML = `
      <div class="adv-cr-summary" id="adv-cr-summary">Mark your course statuses above, then confirm.</div>
      <button class="adv-cr-confirm-btn" id="adv-cr-confirm" disabled>
        ⚡ Confirm & Continue
      </button>
    `;
    wrap.appendChild(footer);

    grid.appendChild(wrap);

    // ── Event delegation for status buttons
    wrap.addEventListener('click', (e) => {
      const btn = e.target.closest('.adv-cr-status-btn');
      if (btn) {
        const code   = btn.dataset.code;
        const status = btn.dataset.status;

        // Block: if trying to mark "passed" but course is prereq-locked, silently reject
        if (status === 'passed') {
          const locked = _computeLockedCourses();
          if (locked.has(code)) {
            // Flash the lock icon to alert the user
            const row = btn.closest('.adv-cr-course-row');
            const lockIcon = row?.querySelector('.adv-cr-lock-icon');
            if (lockIcon) {
              lockIcon.style.animation = 'none';
              lockIcon.offsetHeight;    // reflow
              lockIcon.style.animation = 'adv-lock-shake 0.4s ease';
            }
            return;
          }
        }

        state.courseStatuses[code] = status;
        // Cascade: if un-passing a course, force dependent courses off "passed"
        _enforcePrereqCascade();
        // Recompute locks and re-paint the whole review
        const lockedNow = _computeLockedCourses();
        wrap.querySelectorAll('.adv-cr-course-row').forEach(row => {
          _updateRowHighlight(row, state.courseStatuses[row.dataset.code] || 'remaining');
          _applyLockToRow(row, lockedNow);
        });
        _updateCourseReviewStats();
        return;
      }

      const qb = e.target.closest('[data-action]');
      if (qb) {
        const action = qb.dataset.action;
        if (action === 'all-passed') {
          // Mark all passed in prerequisite-safe topological order
          _markAllPassedSafe();
        } else if (action === 'clear-all') {
          for (const c of state.courses) state.courseStatuses[c.code] = 'remaining';
        }
        const lockedNow = _computeLockedCourses();
        wrap.querySelectorAll('.adv-cr-course-row').forEach(row => {
          _updateRowHighlight(row, state.courseStatuses[row.dataset.code] || 'remaining');
          _applyLockToRow(row, lockedNow);
        });
        _updateCourseReviewStats();
        return;
      }

      const confirmBtn = e.target.closest('#adv-cr-confirm');
      if (confirmBtn && !confirmBtn.disabled) {
        clearChoices();
        hideSpeechBubble();
        thunderFlash();
        showUserTag('Course review submitted');
        addUserMessageLog('Submitted course status review');
        setTimeout(() => processInput('__COURSE_REVIEW_DONE__', 'Course review done'), 400);
      }
    });

    // Apply initial lock state after DOM is ready
    const initialLocked = _computeLockedCourses();
    wrap.querySelectorAll('.adv-cr-course-row').forEach(row => {
      _updateRowHighlight(row, state.courseStatuses[row.dataset.code] || 'remaining');
      _applyLockToRow(row, initialLocked);
    });
    _updateCourseReviewStats();
  }

  /* ── PREREQUISITE LOCK ENGINE ──────────────────────────────────────
     _computeLockedCourses()
     Returns a Set of course codes that CANNOT be marked "passed"
     because at least one of their prerequisites is not currently "passed".
     Propagates transitively: if A is locked, any course requiring A is
     also locked even if it was manually set to "passed" before.
  ─────────────────────────────────────────────────────────────────── */
  function _computeLockedCourses() {
    const locked = new Set();

    // Build a fast lookup: course code → { year, semester } position
    const coursePos = {};
    for (const c of state.courses) {
      coursePos[c.code] = { year: c.year, semester: c.semester };
    }

    // Helper: returns true if position A comes strictly before position B
    // in the curriculum sequence (lower year, or same year lower semester).
    function comesBefore(a, b) {
      if (!a || !b) return false;
      if (a.year !== b.year) return a.year < b.year;
      return a.semester < b.semester;
    }

    // ── PASS 0: SEQUENCE-POSITION HARD LOCK ───────────────────────────
    // A course is unconditionally locked if ANY course that it directly
    // depends on (per prerequisites) appears EARLIER in the curriculum
    // sequence AND has not been passed. This catches gaps even when the
    // DB is missing prerequisite rows, because we also enforce:
    //
    //   SEMESTER-ORDER RULE: for every course C at position (year, sem),
    //   any other course D at an EARLIER position that is in the same
    //   prerequisite chain is considered a blocking dependency.
    //
    // Additionally, a course is locked if it sits in a semester that
    // logically cannot be reached yet: a semester-2 course at year Y
    // is locked when ALL semester-1 courses at year Y that are
    // prerequisites of it (directly or transitively) are not yet passed.
    // We implement this simply: if a course's curriculum position is
    // strictly later than another course's position AND the earlier
    // course is NOT passed AND the earlier course is a prereq of the
    // later course → lock the later course.
    //
    // The simplest correct implementation: build prereqMap, then for
    // each course check all its prerequisites (direct only here —
    // transitivity is handled in Pass 2).

    // Build prereq map: course_code → Set of prerequisite_codes
    const prereqMap = {};
    for (const p of state.prerequisites) {
      if (!prereqMap[p.course_code]) prereqMap[p.course_code] = new Set();
      prereqMap[p.course_code].add(p.prerequisite_code);
    }

    // ── PASS 1: DIRECT PREREQUISITE LOCK ──────────────────────────────
    // A course is locked if any of its direct prerequisites is not passed.
    for (const c of state.courses) {
      if (locked.has(c.code)) continue;
      const prereqs = prereqMap[c.code] || new Set();
      for (const prereqCode of prereqs) {
        if (state.courseStatuses[prereqCode] !== 'passed') {
          locked.add(c.code);
          break;
        }
      }
    }

    // ── PASS 2: SEQUENCE-ORDER LOCK (semester-ordering safety net) ──────
    // Enforces two hard rules independent of DB prerequisite completeness:
    //
    // RULE A — Future-year lock:
    //   Any course whose curriculum year exceeds the student's current year
    //   is unconditionally locked — the student cannot have passed it yet.
    //
    // RULE B — Fall-before-Spring lock (THE CRITICAL FIX):
    //   A Spring-semester course at year Y is locked whenever ANY Fall-semester
    //   course at the SAME year Y is either:
    //     (a) already locked by unmet prerequisites (locked.has), OR
    //     (b) simply not yet passed (status !== 'passed', e.g. 'remaining',
    //         'failed', or 'retaking').
    //
    //   WHY (b) is needed: Year 3 Fall courses whose Year-1/2 prerequisites
    //   are all satisfied are NOT in the locked set — they are freely available
    //   to mark. But Year 3 Spring must still be blocked until every Year 3
    //   Fall course is actually passed. Without checking status !== 'passed',
    //   Spring appears fully open even when Fall is untouched.
    //
    //   This rule is applied to EVERY year (not just state.year) so that a
    //   student correcting earlier years also gets correct Spring locking.
    if (state.year) {
      for (const c of state.courses) {
        if (locked.has(c.code)) continue;
        const cPos = coursePos[c.code];
        if (!cPos) continue;

        // RULE A: lock any course beyond the student's current year
        if (cPos.year > state.year) {
          locked.add(c.code);
          continue;
        }

        // RULE B: lock any Spring course when ANY same-year Fall course is
        // not yet passed (regardless of whether it is itself locked or not).
        if (cPos.semester === 2) {
          for (const other of state.courses) {
            if (other.code === c.code) continue;
            const oPos = coursePos[other.code];
            if (!oPos) continue;
            if (
              oPos.year    === cPos.year &&   // same year as this Spring course
              oPos.semester === 1 &&           // it is a Fall course
              (
                locked.has(other.code) ||                          // (a) prereq-locked
                state.courseStatuses[other.code] !== 'passed'      // (b) not yet passed
              )
            ) {
              locked.add(c.code);
              break;
            }
          }
        }
      }
    }

    // ── PASS 3: FULL TRANSITIVE PROPAGATION ───────────────────────────
    // Repeat until stable: if any prereq of C is locked, C is also locked.
    let changed = true;
    while (changed) {
      changed = false;
      for (const c of state.courses) {
        if (locked.has(c.code)) continue;
        const prereqs = prereqMap[c.code] || new Set();
        for (const prereqCode of prereqs) {
          if (locked.has(prereqCode)) {
            locked.add(c.code);
            changed = true;
            break;
          }
        }
        // Also propagate sequence-order: if any earlier-positioned course
        // is locked AND is a prereq (direct) of this course, lock this too.
        // (This is already covered above, but the transitive loop ensures
        //  it propagates through chains.)
      }
    }

    return locked;
  }

  /* ── _enforcePrereqCascade ─────────────────────────────────────────
     If any course is currently marked "passed" but its prerequisites
     are not all "passed", force it back to "remaining".
     Repeats until no more cascade changes occur.
  ─────────────────────────────────────────────────────────────────── */
  function _enforcePrereqCascade() {
    let changed = true;
    while (changed) {
      changed = false;
      const locked = _computeLockedCourses();
      for (const code of locked) {
        if (state.courseStatuses[code] === 'passed') {
          state.courseStatuses[code] = 'remaining';
          changed = true;
        }
      }
    }
  }

  /* ── _markAllPassedSafe ────────────────────────────────────────────
     Marks courses as "passed" in topological order so prerequisite
     rules are never violated. Courses with unresolvable prerequisite
     chains (e.g. data not in the catalog) are skipped.
  ─────────────────────────────────────────────────────────────────── */
  function _markAllPassedSafe() {
    // Build dependency map
    const prereqMap = {};
    for (const p of state.prerequisites) {
      if (!prereqMap[p.course_code]) prereqMap[p.course_code] = [];
      prereqMap[p.course_code].push(p.prerequisite_code);
    }
    // Reset all first
    for (const c of state.courses) state.courseStatuses[c.code] = 'remaining';
    // Repeatedly pass courses whose prerequisites are all already passed
    let progress = true;
    while (progress) {
      progress = false;
      for (const c of state.courses) {
        if (state.courseStatuses[c.code] === 'passed') continue;
        const prereqs = prereqMap[c.code] || [];
        if (prereqs.every(p => state.courseStatuses[p] === 'passed')) {
          state.courseStatuses[c.code] = 'passed';
          progress = true;
        }
      }
    }
  }

  /* ── _applyLockToRow ───────────────────────────────────────────────
     Shows/hides the lock icon and disables/enables the "passed" button
     for a single course row based on whether it's in the locked set.
  ─────────────────────────────────────────────────────────────────── */
  function _applyLockToRow(row, lockedSet) {
    const code     = row.dataset.code;
    const isLocked = lockedSet.has(code);
    const passBtn  = row.querySelector('.adv-cr-status-btn.passed');
    const lockIcon = row.querySelector('.adv-cr-lock-icon');

    if (passBtn) {
      passBtn.disabled = isLocked;
      passBtn.style.opacity = isLocked ? '0.25' : '';
      passBtn.style.cursor  = isLocked ? 'not-allowed' : '';
      passBtn.title = isLocked
        ? '🔒 Cannot mark as passed — a required prerequisite has not been passed yet'
        : 'Passed';
    }
    if (lockIcon) {
      lockIcon.style.display = isLocked ? 'inline' : 'none';
    }
    // Also visually dim the row if it's locked
    row.classList.toggle('adv-cr-prereq-locked', isLocked);
  }

  function _updateRowHighlight(row, status) {
    row.dataset.status = status;
    row.querySelectorAll('.adv-cr-status-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.status === status);
    });
  }

  function _updateCourseReviewStats() {
    const statsEl   = document.getElementById('adv-cr-stats');
    const summaryEl = document.getElementById('adv-cr-summary');
    const confirmEl = document.getElementById('adv-cr-confirm');

    // ── Credit-exact tallies ────────────────────────────────────────
    let passedCr = 0, failedCr = 0, retakingCr = 0, remainingCr = 0;
    let passedN  = 0, failedN  = 0, retakingN  = 0, remainingN  = 0;

    for (const c of state.courses) {
      const status = state.courseStatuses[c.code] || 'remaining';
      const cr = c.credits || 0;
      if (status === 'passed')    { passedCr    += cr; passedN++;    }
      else if (status === 'failed')   { failedCr    += cr; failedN++;    }
      else if (status === 'retaking') { retakingCr  += cr; retakingN++;  }
      else                             { remainingCr += cr; remainingN++; }
    }

    // "Still needed" = everything not passed (failed + retaking + not taken)
    const neededCr = failedCr + retakingCr + remainingCr;
    const neededN  = failedN  + retakingN  + remainingN;

    const totalProgramCredits = CATALOG[state.major]?.totalCredits || 108;
    const progressPct = totalProgramCredits > 0
      ? Math.round((passedCr / totalProgramCredits) * 100)
      : 0;

    // Minimum semesters (no summer shortcut — summer is optional, shown separately)
    const creditsPerSem = state.preferredCreditsPerSemester || 15;
    const minSems = neededCr > 0 ? Math.ceil(neededCr / creditsPerSem) : 0;

    // Summer throughput bonus
    let semLabel = '';
    if (minSems === 0) {
      semLabel = 'All courses complete!';
    } else if (state.summerAvailable) {
      // Summers can absorb ~6-9 extra credits per year
      const summerBonus = state.summerFrequency === 'every' ? 7.5 : 4;
      const effectiveCrPerYear = (creditsPerSem * 2) + summerBonus;
      const yearsWithSummer = neededCr / effectiveCrPerYear;
      const optSems = Math.ceil(yearsWithSummer * 2);
      semLabel = `${minSems} sems minimum · as few as ${optSems} with summers`;
    } else {
      semLabel = `${minSems} semesters minimum`;
    }

    // ── Prerequisite lock warnings ──────────────────────────────────
    // Build a set of passed codes, then check which remaining/retaking
    // courses have unmet prerequisites — report the count.
    const passedSet = new Set(
      state.courses.filter(c => state.courseStatuses[c.code] === 'passed').map(c => c.code)
    );
    let lockedCount = 0;
    for (const c of state.courses) {
      const status = state.courseStatuses[c.code] || 'remaining';
      if (status === 'passed') continue;
      const prereqs = state.prerequisites.filter(p => p.course_code === c.code);
      const unmet   = prereqs.filter(p => !passedSet.has(p.prerequisite_code));
      if (unmet.length > 0) lockedCount++;
    }

    // ── DOM updates ─────────────────────────────────────────────────
    if (statsEl) {
      let txt = `${passedN} passed (${passedCr} cr)`;
      if (failedN  > 0) txt += ` · ${failedN} failed (${failedCr} cr)`;
      if (retakingN > 0) txt += ` · ${retakingN} retaking (${retakingCr} cr)`;
      txt += ` · ${remainingN} not taken (${remainingCr} cr)`;
      statsEl.textContent = txt;
    }

    if (summaryEl) {
      let html = `<strong>${passedCr} cr earned</strong> · <strong>${neededCr} cr remaining</strong> (${neededN} courses)`;
      if (lockedCount > 0) {
        html += ` · <span style="color:#ff9040">⚠ ${lockedCount} locked by prerequisites</span>`;
      }
      summaryEl.innerHTML = html;
    }

    const fillEl = document.getElementById('adv-cr-progress-fill');
    const pctEl  = document.getElementById('adv-cr-progress-pct');
    const semEl  = document.getElementById('adv-cr-progress-sems');

    if (fillEl) fillEl.style.width = `${progressPct}%`;
    if (pctEl)  pctEl.textContent  = `${progressPct}% complete (${passedCr}/${totalProgramCredits} cr)`;
    if (semEl)  semEl.textContent  = semLabel;

    // Enable confirm once at least one course is explicitly marked
    const hasInteracted = passedN > 0 || failedN > 0 || retakingN > 0;
    if (confirmEl) confirmEl.disabled = !hasInteracted;
  }
  function orbExplode(orbEl) {
    if (!orbEl) return;
    const rect = orbEl.getBoundingClientRect();
    const robotWrap = document.querySelector('.adv-robot-wrap');
    if (!robotWrap) return;
    const robotRect = robotWrap.getBoundingClientRect();

    const targetX = robotRect.left + robotRect.width * 0.5;
    const targetY = robotRect.top  + robotRect.height * 0.55;

    const clone = orbEl.cloneNode(true);
    clone.style.cssText = `
      position: fixed;
      left: ${rect.left}px; top: ${rect.top}px;
      width: ${rect.width}px; height: ${rect.height}px;
      margin: 0; z-index: 9999; pointer-events: none;
      transition: all 0.45s cubic-bezier(0.55, 0, 1, 0.45);
      opacity: 1;
    `;
    document.body.appendChild(clone);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const dx = targetX - rect.left - rect.width / 2;
        const dy = targetY - rect.top  - rect.height / 2;
        clone.style.transform = `translate(${dx}px, ${dy}px) scale(0.1)`;
        clone.style.opacity   = '0';
        clone.style.filter    = 'brightness(3) blur(4px)';
      });
    });

    setTimeout(() => {
      thunderFlash();
      const chest = document.querySelector('.adv-robot-chest-glow');
      if (chest) {
        chest.style.transition = 'all 0.1s';
        chest.style.opacity = '1';
        chest.style.transform = 'scale(1.5)';
        setTimeout(() => {
          chest.style.transition = 'all 0.6s';
          chest.style.opacity = '0';
          chest.style.transform = 'scale(1)';
        }, 100);
      }
      if (clone.parentNode) clone.parentNode.removeChild(clone);
    }, 440);
  }

  /* ══════════════════════════════════════════════════════════════
     USER TAG
  ══════════════════════════════════════════════════════════════ */
  function showUserTag(text) {
    const stage = document.querySelector('.adv-robot-stage');
    if (!stage) return;
    const tag = document.createElement('div');
    tag.className = 'adv-user-tag';
    tag.textContent = text;
    stage.appendChild(tag);
    setTimeout(() => {
      if (tag.parentNode) tag.parentNode.removeChild(tag);
    }, 1600);
  }

  /* ══════════════════════════════════════════════════════════════
     CHAT LOG
  ══════════════════════════════════════════════════════════════ */
  function addBotMessageLog(text) {
    const wrap = msgsEl();
    if (!wrap) return;
    const div = document.createElement('div');
    div.className = 'adv-msg adv-msg-bot';
    const html = text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<code style="font-family:var(--adv-mono);font-size:11px;background:rgba(64,200,255,0.10);padding:1px 4px;border-radius:3px;color:var(--adv-electric);">$1</code>')
      .replace(/\n/g, '<br>');
    div.innerHTML = `<div class="adv-msg-avatar">🤖</div><div class="adv-msg-bubble">${html}</div>`;
    wrap.appendChild(div);
    wrap.scrollTop = wrap.scrollHeight;
  }

  function addUserMessageLog(text) {
    const wrap = msgsEl();
    if (!wrap) return;
    const div = document.createElement('div');
    div.className = 'adv-msg adv-msg-user';
    div.innerHTML = `<div class="adv-msg-avatar">👤</div><div class="adv-msg-bubble">${escHTML(text)}</div>`;
    wrap.appendChild(div);
    wrap.scrollTop = wrap.scrollHeight;
  }

  /* ══════════════════════════════════════════════════════════════
     ROBOT SPEAK SEQUENCE
  ══════════════════════════════════════════════════════════════ */
  function robotSpeak(text, choices, delay) {
    delay = delay || 500;

    setTimeout(() => { showThinking(); }, delay);

    setTimeout(() => {
      typewriterSpeak(text, () => {
        addBotMessageLog(text);
        if (choices && choices.length > 0) {
          renderChoices(choices);
        }
      });
    }, delay + 1000);
  }

  /* ══════════════════════════════════════════════════════════════
     USER PICKS A CHOICE
  ══════════════════════════════════════════════════════════════ */
  function pickChoice(ch, orbEl) {
    orbExplode(orbEl);
    clearChoices();
    hideSpeechBubble();
    showUserTag(ch.label);
    addUserMessageLog(ch.label);
    thunderFlash();
    setTimeout(() => processInput(ch.value, ch.label), 500);
  }

  /* ══════════════════════════════════════════════════════════════
     RESTART
  ══════════════════════════════════════════════════════════════ */
  function restart() {
    state = {
      step: 0,
      major: null,
      year: null,
      preferredCreditsPerSemester: 15,
      summerAvailable: false,
      completedCodes: [],
      failedCourses: [],
      retakingCourses: [],
      courseStatuses: {},
      conversationHistory: [],
      planGenerated: false,
      currentPlan: null,
      currentSessionId: null,
      currentPlanId: null,
      isTyping: false,
      transcriptOpen: false,
      questions: [],
      answers: [],
      _generatedQuestions: [],
      curriculumLoaded: false,
      courses: [],
      prerequisites: [],
      usingFallbackCatalog: false,
    };
    if (msgsEl()) msgsEl().innerHTML = '';
    clearChoices();
    hideSpeechBubble();
    if (typewriterTimer) { clearInterval(typewriterTimer); typewriterTimer = null; }

    const panel = document.querySelector('.adv-chat-panel');
    if (panel) panel.classList.remove('visible');

    setTimeout(() => greet(), 400);
  }

  /* ══════════════════════════════════════════════════════════════
     GREETING
  ══════════════════════════════════════════════════════════════ */
  function greet() {
    robotSpeak(
      "I am **THUNY**, the Academic Oracle of LIU.\n\nI shall forge your personalized study roadmap from the storms of knowledge.\n\n**Choose your engineering discipline:**",
      [
        { label: '💻 Computer Engineering', value: 'CENG' },
        { label: '⚡ Electrical Engineering', value: 'EENG' },
      ],
      600
    );
  }


  /* ══════════════════════════════════════════════════════════════
     LOAD CURRICULUM FROM SUPABASE — with hardcoded fallback
  ══════════════════════════════════════════════════════════════ */
  async function loadCurriculum(major) {
    console.log(`[THUNY] Loading curriculum for ${major}...`);

    if (!window.THUNY_SUPABASE_URL || !window.THUNY_SUPABASE_ANON_KEY) {
      console.warn('[THUNY] No Supabase config — using hardcoded CATALOG fallback');
      loadFromCatalog(major);
      return state.curriculumLoaded;
    }

    try {
      const base    = window.THUNY_SUPABASE_URL;
      const key     = window.THUNY_SUPABASE_ANON_KEY;
      const headers = {
        'apikey':        key,
        'Authorization': `Bearer ${key}`,
        'Content-Type':  'application/json',
      };

      const [coursesRes, prereqsRes] = await Promise.all([
        fetch(`${base}/rest/v1/advisor_courses?major=eq.${major}&order=year,semester&select=code,name,credits,year,semester,type,notes`, { headers }),
        fetch(`${base}/rest/v1/advisor_prerequisites?major=eq.${major}&select=course_code,prerequisite_code,is_corequisite`, { headers }),
      ]);

      const courses       = coursesRes.ok ? await coursesRes.json() : [];
      const prerequisites = prereqsRes.ok ? await prereqsRes.json() : [];

      console.log(`[THUNY] DB loaded: ${courses.length} courses, ${prerequisites.length} prerequisites`);

      if (!Array.isArray(courses) || courses.length === 0) {
        console.warn('[THUNY] DB returned 0 courses — using hardcoded CATALOG fallback');
        loadFromCatalog(major);
        return state.curriculumLoaded;
      }

      state.courses              = courses;
      state.prerequisites        = prerequisites;
      state.curriculumLoaded     = true;
      state.usingFallbackCatalog = false;
      console.log('[THUNY] Curriculum loaded successfully from database');
      return true;
    } catch (e) {
      console.error('[THUNY] Failed to load curriculum from DB:', e);
      console.warn('[THUNY] Using hardcoded CATALOG fallback');
      loadFromCatalog(major);
      return state.curriculumLoaded;
    }
  }

  /* ══════════════════════════════════════════════════════════════
     LOAD FROM HARDCODED CATALOG — Ultimate fallback
  ══════════════════════════════════════════════════════════════ */
  function loadFromCatalog(major) {
    const catalog = CATALOG[major];
    if (!catalog) {
      console.error(`[THUNY] No catalog found for major: ${major}`);
      state.courses = [];
      state.prerequisites = [];
      state.curriculumLoaded = false;
      return;
    }

    state.courses = catalog.courses.map(c => ({
      code: c.code,
      name: c.name,
      credits: c.credits,
      year: c.year,
      semester: c.semester,
      type: c.type,
      major: major,
    }));

    state.prerequisites = catalog.prerequisites.map(p => ({
      course_code: p.course_code,
      prerequisite_code: p.prerequisite_code,
      is_corequisite: false,
      major: major,
    }));

    state.curriculumLoaded = true;
    state.usingFallbackCatalog = true;
    console.log(`[THUNY] Loaded ${state.courses.length} courses and ${state.prerequisites.length} prerequisites from hardcoded CATALOG`);
  }

  /* ══════════════════════════════════════════════════════════════
     GENERATE AI QUESTIONS — Edge Function: generate_questions
  ══════════════════════════════════════════════════════════════ */
  async function generateAIQuestions() {
    console.log('[THUNY] Generating AI questions...');
    if (!window.THUNY_SUPABASE_URL || !window.THUNY_SUPABASE_ANON_KEY) {
      console.warn('[THUNY] No Supabase config — using fallback questions');
      return getFallbackQuestions();
    }

    try {
      const studentProfile = {
        major:                       state.major,
        currentYear:                 state.year,
        completedCourses:            state.completedCodes,
        failedCourses:               state.failedCourses,
        retakingCourses:             state.retakingCourses,
        completedCount:              state.completedCodes.length,
        totalCourses:                state.courses.length,
        preferredCreditsPerSemester: state.preferredCreditsPerSemester,
        summerAvailable:             state.summerAvailable,
        summerFrequency:             state.summerFrequency || 'never',
        // Already collected — AI must NOT re-ask these topics
        alreadyKnown: ['credits_per_semester', 'summer_availability'],
      };

      const res = await fetch(edgeUrl(), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': window.THUNY_SUPABASE_ANON_KEY,
          'Authorization': `Bearer ${window.THUNY_SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({
          action: 'generate_questions',
          studentProfile,
          localCurriculum: {
            courses: state.courses || [],
            prerequisites: state.prerequisites || [],
          },
        }),
      });

      const data = await res.json();
      console.log('[THUNY] generate_questions response:', data);

      if (data.questions && data.questions.length > 0) {
        state.currentSessionId    = data.sessionId || null;
        state._generatedQuestions = data.questions; // keep for plan generation context
        console.log(`[THUNY] Generated ${data.questions.length} AI questions`);
        return data.questions;
      }
      console.warn('[THUNY] Edge Function returned no questions — using fallback');
      return getFallbackQuestions();
    } catch (e) {
      console.error('[THUNY] generate_questions failed:', e);
      return getFallbackQuestions();
    }
  }

  function getFallbackQuestions() {
    console.log('[THUNY] Using fallback questions (2-question mode)');

    // Compute minimum semesters from current state for a more precise question
    const remainingCredits = state.courses
      .filter(c => !state.completedCodes.includes(c.code))
      .reduce((t, c) => t + (c.credits || 0), 0);
    const credPerSem  = state.preferredCreditsPerSemester || 15;
    const minSems     = remainingCredits > 0 ? Math.ceil(remainingCredits / credPerSem) : 1;

    return [
      {
        id: 'q_graduation_target',
        type: 'text_input',
        question: `Based on your ${remainingCredits} remaining credits at ${credPerSem} cr/semester, you need a minimum of ${minSems} regular semesters. What is your graduation target — a specific semester and year (e.g. "Spring 2027"), or "as soon as possible"?`,
        placeholder: 'e.g. Spring 2027, Fall 2026, or "as soon as possible"',
        reason: 'A concrete target date drives the entire pacing strategy of your roadmap.',
      },
      {
        id: 'q_special_constraints',
        type: 'text_input',
        question: 'Are there any hard constraints THUNY must schedule around? Examples: mandatory internship semester, study abroad, courses you must take next semester, reduced availability windows, or health limits. Write "None" if nothing applies.',
        placeholder: 'e.g. internship Fall 2026, must take CENG470 next semester — or None',
        reason: 'Hard constraints can block or restructure the entire roadmap and must be resolved first.',
      },
    ];
  }

  /* ══════════════════════════════════════════════════════════════
     ASK AI QUESTIONS — Interactive questionnaire flow
  ══════════════════════════════════════════════════════════════ */
  async function askNextQuestion() {
    console.log('[THUNY] askNextQuestion called, remaining questions:', state.questions.length);
    if (state.questions.length === 0) {
      console.log('[THUNY] All questions answered — generating plan');
      await generateAIPlan();
      return;
    }

    const q = state.questions[0];
    let choices = [];

    if (q.type === 'single_choice' || q.type === 'multi_choice') {
      choices = q.options.map((opt, idx) => ({
        label: opt,
        value: `__Q__${q.id}__${idx}`,
      }));
    } else if (q.type === 'text_input') {
      // Render a free-text input box instead of orbs
      renderTextInput(q);
      const reasonText = q.reason ? `\n\n> ${q.reason}` : '';
      robotSpeak(`**${q.question}**${reasonText}`, [], 400);
      return;
    } else if (q.type === 'number') {
      choices = [
        { label: '▲ Increase', value: `__Q__${q.id}__up` },
        { label: '▼ Decrease', value: `__Q__${q.id}__down` },
        { label: '✓ Confirm', value: `__Q__${q.id}__confirm` },
      ];
    } else {
      choices = [
        { label: '✓ Continue', value: `__Q__${q.id}__continue` },
      ];
    }

    const reasonText = q.reason ? `\n\n> ${q.reason}` : '';
    robotSpeak(
      `**${q.question}**${reasonText}`,
      choices,
      400
    );
  }


  /* ══════════════════════════════════════════════════════════════
     PROCESS INPUT — Main conversation router
  ══════════════════════════════════════════════════════════════ */
  async function processInput(value, label) {
    const upper = value.toUpperCase().trim();
    console.log(`[THUNY] processInput: value="${value}", label="${label}", step=${state.step}`);

    // ── Step 0: Major selection ───────────────────────────────
    if (state.step === 0) {
      if (upper === 'CENG' || upper === 'EENG') {
        state.major = upper;
        state.step  = 1;

        robotSpeak("Scanning the academic archives...", [], 300);
        const loaded = await loadCurriculum(upper);

        if (!loaded) {
          console.error(`[THUNY] CRITICAL: Could not load curriculum for ${upper} from any source!`);
          robotSpeak(
            "⚠️ The archives are completely dark. Even my fallback knowledge has failed.\n\nPlease check your internet connection and try again.",
            [
              { label: '🔄 Retry', value: upper },
            ]
          );
          return;
        }

        const majorName = upper === 'CENG' ? 'Computer Engineering' : 'Electrical Engineering';
        const source = state.usingFallbackCatalog ? ' (fallback mode)' : '';
        robotSpeak(
          `${upper === 'CENG' ? '💻' : '⚡'} **${majorName}** — the archives are open${source}.\n\nWhat **year** do you currently stand in?`,
          [
            { label: '🌱 1st Year', value: '1' },
            { label: '📚 2nd Year', value: '2' },
            { label: '🔧 3rd Year', value: '3' },
            { label: '🎓 4th Year', value: '4' },
          ]
        );
      }
      return;
    }

    // ── Step 1: Year selection ────────────────────────────────
    if (state.step === 1) {
      const yr = parseInt(upper.match(/\d/)?.[0]) || parseInt(upper);
      if (!yr || yr < 1 || yr > 4) {
        robotSpeak("The timeline is unclear. Select your current year from the orbs below:", [
          { label: '🌱 1st Year', value: '1' },
          { label: '📚 2nd Year', value: '2' },
          { label: '🔧 3rd Year', value: '3' },
          { label: '🎓 4th Year', value: '4' },
        ]);
        return;
      }
      state.year = yr;
      state.step = 15; // → Workload Setup (Stage 1.5)

      const yearLabel = ['', '1st', '2nd', '3rd', '4th'][yr];
      robotSpeak(
        `**${yearLabel} Year** — noted.\n\nBefore we review your courses, I need to calibrate your semester capacity.`,
        [],
        400
      );
      setTimeout(() => renderWorkloadSetup(), 2400);
      return;
    }

    // ── Step 1.5: Workload Setup confirmed ───────────────────
    if (state.step === 15) {
      if (upper === '__WORKLOAD_DONE__') {
        const totalCredits = CATALOG[state.major]?.totalCredits || 108;
        const yearLabel = ['', '1st', '2nd', '3rd', '4th'][state.year];

        if (state.year === 1) {
          // First year — no completed courses yet, go straight to AI questions
          state.completedCodes = [];
          state.step = 3;
          robotSpeak(
            `**${yearLabel} Year** — a fresh beginning in the storm.\n\nAll ${totalCredits} credits lie ahead. Up to **${state.preferredCreditsPerSemester} credits/semester**${state.summerAvailable ? ', summers included' : ''}. Let me forge your roadmap...`,
            [],
            500
          );
          state.questions = await generateAIQuestions();
          setTimeout(() => askNextQuestion(), 2500);
          return;
        }

        // For Years 2–4: launch course review pre-populated by year
        const prefilledYears = state.year > 1
          ? `Year 1${state.year > 2 ? ` through Year ${state.year - 1}` : ''}` 
          : '';
        robotSpeak(
          `**${state.preferredCreditsPerSemester} credits/semester**${state.summerAvailable ? ' · summers available' : ''} — locked in.\n\nI have pre-marked **${prefilledYears}** courses as Passed based on your year. Review every course and correct anything that doesn't match reality — especially failed or retaken courses. Courses locked by unmet prerequisites will be marked 🔒 and cannot be set to Passed until their prerequisite chain is satisfied.`,
          [],
          400
        );
        state.step = 2;
        setTimeout(() => renderCourseReview(), 2600);
        return;
      }
    }

    // ── Step 2: Course Review confirmed ──────────────────────
    if (state.step === 2) {
      if (upper === '__COURSE_REVIEW_DONE__') {
        // courseStatuses already populated by renderCourseReview confirm
        const passed   = Object.entries(state.courseStatuses).filter(([,v]) => v === 'passed').map(([k]) => k);
        const failed   = Object.entries(state.courseStatuses).filter(([,v]) => v === 'failed').map(([k]) => k);
        const retaking = Object.entries(state.courseStatuses).filter(([,v]) => v === 'retaking').map(([k]) => k);

        state.completedCodes  = passed;
        state.failedCourses   = failed;
        state.retakingCourses = retaking;

        console.log(`[THUNY] Course review done: ${passed.length} passed, ${failed.length} failed, ${retaking.length} retaking`);

        state.step = 3;

        // Credit-exact tallies
        const passedCredits   = state.courses.filter(c => passed.includes(c.code)).reduce((t, c) => t + (c.credits || 0), 0);
        const failedCredits   = state.courses.filter(c => failed.includes(c.code)).reduce((t, c) => t + (c.credits || 0), 0);
        const retakingCredits = state.courses.filter(c => retaking.includes(c.code)).reduce((t, c) => t + (c.credits || 0), 0);
        const remainingCourses = state.courses.filter(c => !passed.includes(c.code));
        const remainingCredits = remainingCourses.reduce((t, c) => t + (c.credits || 0), 0);
        const totalProgramCredits = CATALOG[state.major]?.totalCredits || 108;
        const progressPct = Math.round((passedCredits / totalProgramCredits) * 100);
        const credPerSem  = state.preferredCreditsPerSemester || 15;
        const minSems     = remainingCredits > 0 ? Math.ceil(remainingCredits / credPerSem) : 0;

        // Count prerequisite locks among remaining courses
        const passedSet = new Set(passed);
        let lockedCourses = 0;
        for (const c of remainingCourses) {
          const prereqs = state.prerequisites.filter(p => p.course_code === c.code);
          if (prereqs.some(p => !passedSet.has(p.prerequisite_code))) lockedCourses++;
        }

        let summary = `**${passed.length} courses passed** (${passedCredits} cr) · **${progressPct}% of program complete**\n`;
        summary += `**${remainingCourses.length} courses ahead** (${remainingCredits} cr) · minimum **${minSems} semesters** at ${credPerSem} cr/sem`;
        if (lockedCourses > 0) summary += `\n⛓ ${lockedCourses} courses locked by prerequisite chains`;
        if (failed.length   > 0) summary += `\n❌ ${failed.length} failed/withdrawn (${failedCredits} cr): ${failed.join(', ')}`;
        if (retaking.length > 0) summary += `\n🔄 ${retaking.length} retaking (${retakingCredits} cr): ${retaking.join(', ')}`;

        robotSpeak(
          `${summary}\n\nTwo final questions to calibrate your roadmap precisely.`,
          [],
          500
        );
        state.questions = await generateAIQuestions();
        setTimeout(() => askNextQuestion(), 3000);
        return;
      }
    }

    // ── Step 3: AI Questionnaire ────────────────────────────────
    if (state.step === 3) {
      if (upper.startsWith('__Q__')) {
        const parts = upper.split('__');
        const qId = parts[2];
        const answerIdx = parts[3];

        const q = state.questions.find(q => q.id === qId);
        if (!q) {
          console.warn(`[THUNY] Question ${qId} not found, skipping`);
          state.questions.shift();
          askNextQuestion();
          return;
        }

        let answerValue;
        if (q.type === 'single_choice' || q.type === 'multi_choice') {
          answerValue = q.options[parseInt(answerIdx)] || label;
        } else {
          answerValue = label;
        }

        state.answers.push({ questionId: qId, answer: answerValue });
        console.log(`[THUNY] Answer recorded: ${qId} = "${answerValue}"`);
        state.questions.shift();
        askNextQuestion();
        return;
      }

      if (upper === '__PLAN__') { openPlan(); return; }
      if (upper === '__RESTART__') { restart(); return; }

      if (state.planGenerated) {
        await aiChat(value);
        return;
      }
    }

    // ── Step 4+: Post-plan chat ───────────────────────────────
    if (state.step >= 4) {
      if (upper === '__PLAN__') { openPlan(); return; }
      if (upper === '__RESTART__') { restart(); return; }
      await aiChat(value);
    }
  }


  /* ══════════════════════════════════════════════════════════════
     GENERATE AI PLAN — Call Edge Function: generate_plan
     All student answers are forwarded verbatim to the AI on the
     server side. The AI interprets them in full context — we do
     NOT attempt to parse them locally, because the question IDs
     are AI-generated and may differ from session to session.
  ══════════════════════════════════════════════════════════════ */
  async function generateAIPlan() {
    console.log('[THUNY] generateAIPlan called');
    console.log(`[THUNY] State: major=${state.major}, year=${state.year}, completed=${state.completedCodes.length}, courses=${state.courses.length}, answers=${state.answers.length}`);

    robotSpeak(
      "Channeling the academic storms... Consulting the AI Oracle... Forging your personalized roadmap...",
      [],
      400
    );

    await pause(2000);

    const hasEdgeFunction = window.THUNY_SUPABASE_URL && window.THUNY_SUPABASE_ANON_KEY;

    if (!hasEdgeFunction) {
      console.warn('[THUNY] No Edge Function available — using basic plan from curriculum');
      const basicPlan = buildBasicPlanFromCurriculum();
      state.currentPlan = basicPlan;
      state.planGenerated = true;
      state.step = 4;
      presentPlan(basicPlan);
      return;
    }

    // ── Build student profile: workload/summer from state (collected upfront),
    //    graduation target from answers. Pass ALL raw answers to the server too.
    const graduationTarget = extractGraduationFromAnswers();
    const failedFromAnswers = extractFailedCoursesFromAnswers();

    // ── Credit-exact pre-computations sent to server for validation ─────────
    // Build a canonical credit map from the loaded curriculum so these totals
    // are never thrown off by stale or mutated state.courses entries.
    const curriculumCreditMap = {};
    for (const c of (state.courses || [])) {
      if (c.code) curriculumCreditMap[c.code] = c.credits || 0;
    }

    const passedSet    = new Set(state.completedCodes);
    const remainingCrs = state.courses
      .filter(c => !passedSet.has(c.code))
      .reduce((t, c) => t + (curriculumCreditMap[c.code] ?? c.credits ?? 0), 0);
    const earnedCrs = state.courses
      .filter(c => passedSet.has(c.code))
      .reduce((t, c) => t + (curriculumCreditMap[c.code] ?? c.credits ?? 0), 0);
    const minSems = remainingCrs > 0
      ? Math.ceil(remainingCrs / (state.preferredCreditsPerSemester || 15))
      : 0;

    const studentProfile = {
      major:                       state.major,
      currentYear:                 state.year,
      completedCourses:            state.completedCodes,
      failedCourses:               state.failedCourses,
      retakingCourses:             state.retakingCourses,
      preferredCreditsPerSemester: state.preferredCreditsPerSemester,
      summerAvailable:             state.summerAvailable,
      summerFrequency:             state.summerFrequency || 'never',
      graduationTarget:            graduationTarget,
      // Pre-computed credit math (helps server validate / AI plan)
      totalEarnedCredits:    earnedCrs,
      totalRemainingCredits: remainingCrs,
      minimumSemesters:      minSems,
    };

    console.log('[THUNY] studentProfile for AI plan:', studentProfile);
    console.log('[THUNY] Forwarding answers to Edge Function:', state.answers);

    // ── Retry loop: try up to 2 times before falling back ────────
    let lastError = null;
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        if (attempt === 2) {
          robotSpeak("Still forging... the storm is complex. One more moment...", [], 200);
          await pause(1500);
        }

        const res = await fetch(edgeUrl(), {
          method: 'POST',
          headers: {
            'Content-Type':  'application/json',
            'apikey':        window.THUNY_SUPABASE_ANON_KEY,
            'Authorization': `Bearer ${window.THUNY_SUPABASE_ANON_KEY}`,
          },
          body: JSON.stringify({
            action:          'generate_plan',
            sessionId:       state.currentSessionId,
            studentProfile:  studentProfile,
            // ── KEY: pass ALL answers verbatim so the AI on the server
            //    has the complete picture for every question it asked.
            answers:         state.answers,
            // Also keep the questions array so the server can reconstruct
            // "Q: ... A: ..." pairs for its prompt.
            questions:       state._generatedQuestions || [],
            localCurriculum: {
              courses:       state.courses      || [],
              prerequisites: state.prerequisites || [],
            },
          }),
        });

        if (!res.ok) {
          const errText = await res.text().catch(() => String(res.status));
          console.error(`[THUNY] Edge Function HTTP ${res.status}:`, errText);
          throw new Error(`HTTP ${res.status}`);
        }

        const data = await res.json();
        console.log('[THUNY] generate_plan response — plan:', !!data.plan, 'error:', data.error);

        if (data.plan) {
          console.log(`[THUNY] AI plan received! semesters=${data.plan.roadmap?.length ?? 0}, planId=${data.planId}`);
          state.currentPlan   = data.plan;
          state.currentPlanId = data.planId || null;
          state.planGenerated = true;
          state.step          = 4;
          presentPlan(data.plan);
          return; // success — exit retry loop
        }

        throw new Error(data.error || 'No plan returned by Edge Function');

      } catch (err) {
        lastError = err;
        console.error(`[THUNY] AI plan attempt ${attempt} failed:`, err.message);
      }
    }

    // ── Both attempts failed — fall back to basic local plan ─────
    console.warn('[THUNY] All AI plan attempts failed. Falling back to basic curriculum plan.');
    const basicPlan = buildBasicPlanFromCurriculum();
    state.currentPlan   = basicPlan;
    state.planGenerated = true;
    state.step          = 4;
    presentPlan(basicPlan, true);
  }


  /* ══════════════════════════════════════════════════════════════
     ANSWER EXTRACTORS
     These scan ALL answers for semantic signals rather than
     relying on fixed question IDs, because the AI generates
     its own IDs each session. Values are sent to the Edge
     Function as convenience hints — the AI makes the real call.
  ══════════════════════════════════════════════════════════════ */

  /** Best-guess preferred credits/semester from any answer that mentions a number. */
  function extractCreditsFromAnswers() {
    // Look for explicit credit mentions first (e.g. "15 credits", "18 cr")
    for (const a of state.answers) {
      const m = String(a.answer).match(/\b(9|10|11|12|13|14|15|16|17|18|19|20|21)\b/);
      if (m) return parseInt(m[1]);
    }
    // Fallback keywords
    for (const a of state.answers) {
      const lower = String(a.answer).toLowerCase();
      if (lower.includes('light') || lower.includes('easy') || lower.includes('fewer'))  return 12;
      if (lower.includes('heavy') || lower.includes('maximum') || lower.includes('full')) return 18;
      if (lower.includes('very heavy') || lower.includes('overload'))                     return 21;
    }
    return 15; // standard default
  }

  /** Returns true if ANY answer indicates willingness to take summer courses. */
  function extractSummerFromAnswers() {
    for (const a of state.answers) {
      const lower = String(a.answer).toLowerCase();
      if (lower.includes('yes') || lower.includes('summer') || lower.includes('available') ||
          lower.includes('willing') || lower.includes('open') || lower.includes('ok')) {
        // Exclude answers that explicitly say "no summer"
        if (!lower.includes('no summer') && !lower.includes('not willing') && !lower.includes('prefer not')) {
          return true;
        }
      }
    }
    return false;
  }

  /** Extracts a graduation target if the student mentioned one. */
  function extractGraduationFromAnswers() {
    for (const a of state.answers) {
      const lower = String(a.answer).toLowerCase();
      // "Spring 2026", "Fall 2027", etc.
      const dateMatch = String(a.answer).match(/\b(spring|fall|summer)\s+(20\d{2})\b/i);
      if (dateMatch) return `${dateMatch[1]} ${dateMatch[2]}`;
      if (lower.includes('asap') || lower.includes('as soon') || lower.includes('earliest')) return 'as soon as possible';
      if (lower.includes('extra semester') || lower.includes('no rush'))                     return 'flexible';
    }
    return 'as soon as possible';
  }

  /** Returns list of any course codes explicitly mentioned as failed/repeated. */
  function extractFailedCoursesFromAnswers() {
    const codes = [];
    for (const a of state.answers) {
      const lower = String(a.answer).toLowerCase();
      if (lower.includes('none') || lower.includes('no failed') || lower.includes('all passed')) continue;
      // Match course-code-like tokens (3-4 uppercase letters + 3-4 digits)
      const found = String(a.answer).match(/\b[A-Z]{2,4}\d{3,4}[A-Z]?\b/g);
      if (found) codes.push(...found);
    }
    return [...new Set(codes)];
  }

  /* ══════════════════════════════════════════════════════════════
     BUILD BASIC PLAN — Fallback when Edge Function unavailable
     Uses loaded curriculum (DB or CATALOG fallback)
  ══════════════════════════════════════════════════════════════ */
  function buildBasicPlanFromCurriculum() {
    console.log(`[THUNY] buildBasicPlanFromCurriculum: ${state.courses.length} courses available`);

    if (state.courses.length === 0) {
      console.error('[THUNY] CRITICAL: No courses available to build plan!');
      // Return a plan that shows the error instead of "All courses conquered!"
      return {
        roadmap: [],
        summary: {
          program: state.major === 'CENG' ? 'Computer Engineering' : 'Electrical Engineering',
          estimatedGraduation: 'Unable to calculate',
          totalRemainingCredits: 0,
          totalSemesters: 0,
          riskLevel: 'High',
          riskReason: 'No curriculum data available — check console for errors',
        },
        warnings: [{ type: 'graduation_risk', message: 'Curriculum data failed to load. Please refresh and try again.' }],
        recommendations: ['Ensure Supabase is configured or check your internet connection.'],
      };
    }

    // "done" = passed and NOT failed/retaking (mirrors server-side logic)
    const failedSet   = new Set(state.failedCourses   || []);
    const retakingSet = new Set(state.retakingCourses || []);
    const completed   = new Set(
      (state.completedCodes || []).filter(code => !failedSet.has(code) && !retakingSet.has(code))
    );
    const seenCodes = new Set(); // deduplication guard
    const remaining = [];

    // Build semMap with a stable numeric sort key so Year 2 always comes before Year 3
    const semMap = {};
    for (const c of state.courses) {
      if (completed.has(c.code)) continue;
      if (seenCodes.has(c.code)) continue; // skip duplicates
      seenCodes.add(c.code);
      const semNum = c.semester === 1 ? 'Fall' : c.semester === 2 ? 'Spring' : 'Summer';
      // Pad year so lexicographic sort == numeric sort (year always 1-digit here, but safe)
      const sortKey = `${String(c.year).padStart(2,'0')}_${c.semester}`;
      const key = `Year ${c.year} — ${semNum}`;
      if (!semMap[key]) semMap[key] = { sortKey, courses: [] };
      semMap[key].courses.push({
        code: c.code,
        name: c.name,
        credits: c.credits,
        type: c.type,
      });
    }

    // Sort entries by (year, semester number) — fixes Year 2 appearing after Year 3
    const sortedEntries = Object.entries(semMap).sort((a, b) =>
      a[1].sortKey.localeCompare(b[1].sortKey)
    );

    for (const [name, { courses }] of sortedEntries) {
      if (courses.length > 0) {
        remaining.push({ name, courses });
      }
    }

    const totalRemainingCredits = remaining.reduce((t, s) => t + s.courses.reduce((tc, c) => tc + (c.credits || 0), 0), 0);

    console.log(`[THUNY] Basic plan: ${remaining.length} semesters, ${totalRemainingCredits} credits remaining`);

    return {
      roadmap: remaining.map(r => ({
        year: parseInt(r.name.match(/Year (\d)/)?.[1]) || 1,
        semester: r.name.includes('Fall') ? 'Fall' : r.name.includes('Spring') ? 'Spring' : 'Summer',
        totalCredits: r.courses.reduce((t, c) => t + c.credits, 0),
        courses: r.courses,
      })),
      summary: {
        program: state.major === 'CENG' ? 'Computer Engineering' : 'Electrical Engineering',
        estimatedGraduation: 'TBD',
        totalRemainingCredits: totalRemainingCredits,
        totalSemesters: remaining.length,
        riskLevel: 'Medium',
        riskReason: 'Basic plan — AI refinement unavailable',
      },
      warnings: [],
      recommendations: ['Connect to the Edge Function for AI-optimized scheduling.'],
    };
  }

  /* ══════════════════════════════════════════════════════════════
     PRESENT PLAN — THUNY reveals the forged roadmap
  ══════════════════════════════════════════════════════════════ */
  function presentPlan(plan, isFallback = false) {
    console.log('[THUNY] presentPlan called, isFallback=', isFallback);

    const roadmap = plan.roadmap || plan.remaining || [];
    const summary = plan.summary || {};
    const remainingCount = roadmap.reduce((t, s) => t + (s.courses?.length || 0), 0);
    const remainingCredits = roadmap.reduce(
      (t, s) => t + (s.courses?.reduce((tc, c) => tc + (c.credits || 0), 0) || 0), 0
    );

    console.log(`[THUNY] Plan stats: ${remainingCount} courses, ${remainingCredits} credits, ${roadmap.length} semesters`);

    const riskEmoji = summary.riskLevel === 'High' ? '🔴' : summary.riskLevel === 'Medium' ? '🟡' : '🟢';
    const fallbackNote = isFallback ? '\n\n⚠️ *Operating in fallback mode — connect Edge Function for full AI optimization.*' : '';

    // Use the server-validated remaining credits (summary.totalRemainingCredits) as the
    // authoritative figure for the speech bubble.  Fall back to summing the raw roadmap
    // only when the server summary is unavailable (e.g. local fallback plan).
    const authorativeRemainingCredits = summary.totalRemainingCredits != null
      ? summary.totalRemainingCredits
      : roadmap.reduce(
          (t, s) => t + (s.courses?.reduce((tc, c) => tc + (c.credits || 0), 0) || 0), 0
        );

    hideSpeechBubble();

    // ⚡ Thunder sound — plays when the roadmap is forged
    playThunderSound();

    const robotSvg = document.querySelector('.adv-robot-svg');
    if (robotSvg) {
      robotSvg.classList.add('adv-robot-arms-raise');
      setTimeout(() => robotSvg.classList.remove('adv-robot-arms-raise'), 1800);
    }

    robotSpeak(
      `⚡ **Your study plan is forged!**${fallbackNote}\n\n` +
      `**${summary.program || state.major}**\n` +
      `Year ${state.year} · ${state.completedCodes.length} courses conquered · **${remainingCount} remaining** · ${authorativeRemainingCredits} credits ahead\n` +
      `Estimated Graduation: **${summary.estimatedGraduation || 'TBD'}**\n` +
      `Risk Level: ${riskEmoji} **${summary.riskLevel || 'Unknown'}**\n\n` +
      `The holographic scroll awaits your command.`,
      [
        { label: '❓ Check prerequisites',     value: 'What prerequisites do I need to check for next semester?' },
        { label: '⚡ Hardest courses ahead?', value: 'Which are the hardest courses remaining in my plan?' },
        { label: '🎯 Graduate on time?',      value: 'Give me tips to graduate on time in my major.' },
        { label: '📋 View My Roadmap',        value: '__PLAN__' },
      ],
      500
    );
  }


  /* ══════════════════════════════════════════════════════════════
     AI CHAT — Oracle's wisdom (powered by OpenAI via Edge Function)
  ══════════════════════════════════════════════════════════════ */
  async function aiChat(userText) {
    robotSpeak("Consulting the academic archives...", [], 300);

    const systemPrompt = buildSystemPrompt();
    state.conversationHistory.push({ role: 'user', content: userText });

    const postChoices = [
      { label: '❓ Another question', value: 'What else should I know about my academic plan?' },
      { label: '📋 View My Roadmap',  value: '__PLAN__' },
    ];

    try {
      let reply;

      if (window.THUNY_SUPABASE_URL && window.THUNY_SUPABASE_ANON_KEY) {
        const res = await fetch(`${window.THUNY_SUPABASE_URL}/functions/v1/ai-chat`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'apikey': window.THUNY_SUPABASE_ANON_KEY,
            'Authorization': `Bearer ${window.THUNY_SUPABASE_ANON_KEY}`,
          },
          body: JSON.stringify({
            messages: state.conversationHistory,
            systemOverride: systemPrompt,
            student_id: window.THUNY_STUDENT_ID || null,
          }),
        });
        const data = await res.json();
        reply = data?.reply || "The archives are silent. Try again.";
      } else {
        const res = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${window.OPENAI_API_KEY || ''}`,
          },
          body: JSON.stringify({
            model: 'gpt-4o-mini',
            max_tokens: 800,
            messages: [{ role: 'system', content: systemPrompt }, ...state.conversationHistory],
          }),
        });
        const data = await res.json();
        reply = data?.choices?.[0]?.message?.content || "The archives are silent. Try again.";
      }

      state.conversationHistory.push({ role: 'assistant', content: reply });
      hideSpeechBubble();
      robotSpeak(reply, postChoices, 500);

    } catch (err) {
      hideSpeechBubble();
      robotSpeak(
        "⚠️ The connection to the academic realm is unstable. But your roadmap is ready — summon it below.",
        [
          { label: '📋 View My Roadmap', value: '__PLAN__' },
        ],
        500
      );
    }
  }

  function buildSystemPrompt() {
    const plan = state.currentPlan;
    const summary = plan?.summary || {};
    const roadmap = plan?.roadmap || plan?.remaining || [];

    const remainingList = roadmap
      .flatMap(s => s.courses || [])
      .map(c => `${c.code || c.course_code}: ${c.name || c.title} (${c.credits || 0} cr)`)
      .join(', ');

    const completedList = state.completedCodes.join(', ') || 'None yet';

    return `You are THUNY, an AI academic advisor at Lebanese International University (LIU). You speak with authority and wisdom, like a digital oracle.

Student profile:
- Major: ${summary.program || state.major} (${state.major})
- Current Year: ${state.year}
- Completed Courses: ${completedList}
- Failed/Withdrawn: ${state.failedCourses.join(', ') || 'None'}
- Currently Retaking: ${state.retakingCourses.join(', ') || 'None'}
- Remaining Courses: ${remainingList || 'Not yet calculated'}
- Estimated Graduation: ${summary.estimatedGraduation || 'TBD'}
- Risk Level: ${summary.riskLevel || 'Unknown'}
- Total Credits Required: ${summary.totalRemainingCredits || 108}

Keep responses concise (3-5 sentences). Use **bold** for course codes and key terms. Be encouraging but direct.`;
  }

  /* ══════════════════════════════════════════════════════════════
     PLAN MODAL — Holographic Scroll Grand Reveal
  ══════════════════════════════════════════════════════════════ */
  function openPlan() {
    if (!state.currentPlan) return;
    renderPlan(state.currentPlan);
    const modal = $('adv-plan-modal');
    if (modal) modal.style.display = 'flex';

    // Replace "Download JSON" button with "Email My Plan" button (runs once)
    if (modal && !modal.dataset.emailBtnInjected) {
      modal.dataset.emailBtnInjected = '1';
      // Find by text content — works regardless of class names in the HTML
      const allBtns = modal.querySelectorAll('button');
      let jsonBtn = null;
      for (const btn of allBtns) {
        if (btn.textContent.toLowerCase().includes('json')) {
          jsonBtn = btn;
          break;
        }
      }
      if (jsonBtn) {
        const emailBtn = document.createElement('button');
        // Copy all classes/styles from the JSON button to stay visually consistent
        emailBtn.className   = jsonBtn.className;
        emailBtn.style.cssText = jsonBtn.style.cssText;
        emailBtn.innerHTML   = '📧 Email My Plan';
        emailBtn.onclick     = () => openEmailModal();
        jsonBtn.parentNode.replaceChild(emailBtn, jsonBtn);
      }
    }

    thunderFlash();
    setTimeout(() => thunderFlash(), 200);
  }

  function closePlan() {
    const modal = $('adv-plan-modal');
    if (modal) modal.style.display = 'none';
  }

  function renderPlan(plan) {
    const body = $('adv-plan-body');
    if (!body) return;

    // ── Build curriculum credit map: code → canonical credits from state.courses ──
    // This is the ground-truth from the DB / CATALOG — the AI may hallucinate
    // different credit values, so we always override with the real number.
    const curriculumCreditMap = {};
    for (const c of (state.courses || [])) {
      if (c.code) curriculumCreditMap[c.code] = c.credits || 0;
    }

    // ── Deduplicate + credit-normalise courses across all semesters ──────────
    const rawRoadmap = plan.roadmap || plan.remaining || [];
    const globalSeenCodes = new Set();
    const roadmap = rawRoadmap
      // Sort semesters by (year, semester) so Year 2 always precedes Year 3
      .slice().sort((a, b) => {
        const semOrder = { Fall: 1, Spring: 2, Summer: 3 };
        const ay = (a.year || 0) * 10 + (semOrder[a.semester] || 0);
        const by = (b.year || 0) * 10 + (semOrder[b.semester] || 0);
        return ay - by;
      })
      .map(sem => ({
        ...sem,
        courses: (sem.courses || [])
          .filter(c => {
            const code = c.code || c.course_code;
            if (!code || globalSeenCodes.has(code)) return false;
            globalSeenCodes.add(code);
            return true;
          })
          .map(c => {
            // Override AI-hallucinated credits with canonical curriculum value
            const code = c.code || c.course_code;
            const canonicalCredits = curriculumCreditMap[code];
            return (canonicalCredits != null && canonicalCredits !== c.credits)
              ? { ...c, credits: canonicalCredits }
              : c;
          }),
      }))
      .filter(sem => sem.courses.length > 0); // drop semesters emptied by dedup

    // ── Recompute the true rendered total after dedup + normalisation ─────────
    // This is what the student will actually see summed across all semesters.
    const planRenderedTotal = roadmap.reduce(
      (t, s) => t + s.courses.reduce((tc, c) => tc + (c.credits || 0), 0), 0
    );

    const summary = plan.summary || {};
    const warnings = plan.warnings || [];
    const recommendations = plan.recommendations || [];

    // Server-authoritative remaining credits (always correct)
    const serverTotal = summary.totalRemainingCredits;
    // Flag if rendered plan doesn't cover all remaining credits
    // (could mean AI omitted courses OR there was a credit-normalisation delta)
    const renderedMismatch = serverTotal != null
      ? Math.abs(planRenderedTotal - serverTotal) > 1
      : false;

    if (roadmap.length === 0) {
      body.innerHTML = `<div style="text-align:center;padding:50px;color:var(--adv-text-dim);font-size:16px;">
        🎉 All courses conquered! Visit the registrar for graduation clearance.
      </div>`;
      return;
    }

    let html = '';

    // AI Insights card
    // Use planRenderedTotal (deduped + credit-normalised) for the displayed number.
    // If that diverges from serverTotal (authoritative) show a precise warning.
    const creditDelta = serverTotal != null ? planRenderedTotal - serverTotal : 0;
    html += `
      <div class="adv-plan-ai-card">
        <div class="adv-plan-ai-header">⚡ THUNY AI INSIGHTS</div>
        <p class="adv-plan-ai-summary">
          <strong>${summary.program || state.major}</strong> — 
          Estimated graduation <strong>${summary.estimatedGraduation || 'TBD'}</strong>.
          ${summary.totalEarnedCredits != null ? `<strong>${summary.totalEarnedCredits} cr earned</strong> · ` : ''}
          <strong>${planRenderedTotal} cr remaining</strong>
          ${summary.minimumSemesters != null ? ` · <strong>min ${summary.minimumSemesters} semesters</strong> at ${summary.creditsPerSemester || state.preferredCreditsPerSemester} cr/sem` : ''}
        </p>
        ${renderedMismatch ? `
          <div style="color:#ff9040;font-size:11px;margin:6px 0;">
            ⚠️ Plan covers <strong>${planRenderedTotal} cr</strong> but your remaining curriculum has
            <strong>${serverTotal} cr</strong>
            (${creditDelta > 0 ? `+${creditDelta} cr overcounted` : `${Math.abs(creditDelta)} cr missing from plan`}).
            Some courses may have been omitted or credit values adjusted.
          </div>` : ''}
        ${summary.riskLevel ? `
          <div class="adv-plan-ai-priority">
            ${summary.riskLevel === 'High' ? '🔴' : summary.riskLevel === 'Medium' ? '🟡' : '🟢'}
            <strong>Risk Level:</strong> ${summary.riskLevel}
            ${summary.riskReason ? `— ${summary.riskReason}` : ''}
          </div>
        ` : ''}
        ${warnings.length > 0 ? `
          <div style="margin-top:12px;">
            <div style="font-family:var(--adv-display);font-size:10px;letter-spacing:0.2em;color:var(--adv-electric);margin-bottom:8px;">⚠️ WARNINGS</div>
            <ul class="adv-plan-ai-tips">
              ${warnings.map(w => `<li>${w.type === 'prerequisite_gap' ? '🔗' : w.type === 'heavy_load' ? '⚖️' : '⚠️'} ${w.message}</li>`).join('')}
            </ul>
          </div>
        ` : ''}
        ${recommendations.length > 0 ? `
          <div style="margin-top:12px;">
            <div style="font-family:var(--adv-display);font-size:10px;letter-spacing:0.2em;color:var(--adv-electric);margin-bottom:8px;">💡 RECOMMENDATIONS</div>
            <ul class="adv-plan-ai-tips">
              ${recommendations.map(r => `<li>💡 ${r}</li>`).join('')}
            </ul>
          </div>
        ` : ''}
      </div>
    `;

    // Semester panels
    roadmap.forEach((sem, idx) => {
      const courses = sem.courses || [];
      const semCredits = courses.reduce((t, c) => t + (c.credits || 0), 0);
      const semName = sem.semester
        ? `Year ${sem.year} — ${sem.semester} (${semCredits} credits)`
        : sem.name || `Semester ${idx + 1}`;

      html += `
        <div class="adv-plan-semester" style="animation-delay:${idx * 0.07}s">
          <div class="adv-plan-sem-header">
            <span>${semName}</span>
            <span class="adv-plan-sem-credits">${semCredits} credits</span>
          </div>
          <div class="adv-sem-courses">
            ${courses.map(c => `
              <div class="adv-plan-course-row">
                <span class="adv-plan-course-code">${c.code || c.course_code}</span>
                <span class="adv-plan-course-name">${c.name || c.title}</span>
                <span class="adv-plan-course-credits">${c.credits} cr</span>
              </div>
              ${c.reason ? `<div style="padding:0 18px 8px;font-size:11px;color:var(--adv-text-dim);font-style:italic;">→ ${c.reason}</div>` : ''}
            `).join('')}
          </div>
        </div>
      `;
    });

    body.innerHTML = html;
  }

  /* ══════════════════════════════════════════════════════════════
     TRANSCRIPT TOGGLE
  ══════════════════════════════════════════════════════════════ */
  function toggleTranscript() {
    state.transcriptOpen = !state.transcriptOpen;
    const panel = document.querySelector('.adv-chat-panel');
    if (panel) panel.classList.toggle('visible', state.transcriptOpen);
  }

  /* ── Utilities ───────────────────────────────────────────────── */
  function pause(ms) { return new Promise(resolve => setTimeout(resolve, ms)); }
  function escHTML(s) {
    return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  }

  /* ══════════════════════════════════════════════════════════════
     CONVERSATION TOGGLE
  ══════════════════════════════════════════════════════════════ */
  let convoActive = false;

  function updateToggleBtn() {
    const btn   = $('adv-convo-toggle');
    const label = $('adv-convo-label');
    if (!btn) return;
    if (convoActive) {
      btn.classList.add('is-active');
      if (label) label.textContent = 'STOP ORACLE';
    } else {
      btn.classList.remove('is-active');
      if (label) label.textContent = 'START ORACLE';
    }
  }

  function toggleConvo() {
    convoActive = !convoActive;
    updateToggleBtn();
    const idle = $('adv-idle-display');
    if (convoActive) {
      if (idle) idle.classList.add('hidden');
      restart();
    } else {
      if (typewriterTimer) { clearInterval(typewriterTimer); typewriterTimer = null; }
      hideSpeechBubble();
      clearChoices();
      state.isTyping = false;
      if (idle) idle.classList.remove('hidden');
    }
  }

  /* ══════════════════════════════════════════════════════════════
     INITIALISE
  ══════════════════════════════════════════════════════════════ */
  function init() {
    console.log('[THUNY] ADV.init() called');
    initParticles();
    initAmbientLightning();
    const robotSvg = document.querySelector('.adv-robot-svg');
    if (robotSvg) {
      robotSvg.classList.add('adv-robot-materializing');
      setTimeout(() => robotSvg.classList.remove('adv-robot-materializing'), 1400);
    }
    convoActive = false;
    updateToggleBtn();
    const idle = $('adv-idle-display');
    if (idle) idle.classList.remove('hidden');
    hideSpeechBubble();
    clearChoices();
  }

  /* ══════════════════════════════════════════════════════════════
     DOWNLOAD — PDF and JSON export via Edge Function
  ══════════════════════════════════════════════════════════════ */
  async function downloadPDF() {
    if (state.currentPlanId && window.THUNY_SUPABASE_URL) {
      try {
        const res = await fetch(edgeUrl(), {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'apikey': window.THUNY_SUPABASE_ANON_KEY,
            'Authorization': `Bearer ${window.THUNY_SUPABASE_ANON_KEY}`,
          },
          body: JSON.stringify({ action: 'export_plan', planId: state.currentPlanId, format: 'markdown' }),
        });
        const data = await res.json();
        if (data.data) {
          const blob = new Blob([data.data], { type: 'text/markdown' });
          _triggerDownload(blob, data.filename || `THUNY_Roadmap_${state.major}.md`);
          return;
        }
      } catch (e) {
        console.warn('[THUNY] Server export failed:', e);
      }
    }
    const markdown = _buildLocalMarkdown();
    const blob = new Blob([markdown], { type: 'text/markdown' });
    _triggerDownload(blob, `THUNY_Roadmap_${state.major}.md`);
  }

  function downloadJSON() {
    if (state.currentPlanId && window.THUNY_SUPABASE_URL) {
      try {
        fetch(edgeUrl(), {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'apikey': window.THUNY_SUPABASE_ANON_KEY,
            'Authorization': `Bearer ${window.THUNY_SUPABASE_ANON_KEY}`,
          },
          body: JSON.stringify({ action: 'export_plan', planId: state.currentPlanId, format: 'json' }),
        }).then(res => res.json()).then(data => {
          if (data.data) {
            const blob = new Blob([JSON.stringify(data.data, null, 2)], { type: 'application/json' });
            _triggerDownload(blob, data.filename || `THUNY_Roadmap_${state.major}.json`);
          }
        });
        return;
      } catch (e) {
        console.warn('[THUNY] Server JSON export failed:', e);
      }
    }
    const data = {
      major:            state.major,
      year:             state.year,
      completedCourses: state.completedCodes,
      plan:             state.currentPlan,
      generatedAt:      new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    _triggerDownload(blob, `THUNY_Roadmap_${state.major}.json`);
  }

  function _buildLocalMarkdown() {
    const plan = state.currentPlan;
    const summary = plan?.summary || {};
    const rawRoadmap = plan?.roadmap || plan?.remaining || [];

    // Build curriculum credit map so we can normalise AI-hallucinated credit values
    const curriculumCreditMap = {};
    for (const c of (state.courses || [])) {
      if (c.code) curriculumCreditMap[c.code] = c.credits || 0;
    }

    // Deduplicate, sort, and normalise credits — same pipeline as renderPlan
    const seenCodes = new Set();
    const semOrder = { Fall: 1, Spring: 2, Summer: 3 };
    const roadmap = rawRoadmap
      .slice().sort((a, b) => {
        const ay = (a.year || 0) * 10 + (semOrder[a.semester] || 0);
        const by = (b.year || 0) * 10 + (semOrder[b.semester] || 0);
        return ay - by;
      })
      .map(sem => ({
        ...sem,
        courses: (sem.courses || [])
          .filter(c => {
            const code = c.code || c.course_code;
            if (!code || seenCodes.has(code)) return false;
            seenCodes.add(code);
            return true;
          })
          .map(c => {
            const code = c.code || c.course_code;
            const canonical = curriculumCreditMap[code];
            return canonical != null && canonical !== c.credits
              ? { ...c, credits: canonical }
              : c;
          }),
      }))
      .filter(sem => sem.courses.length > 0);
    const lines = [
      `# 🎓 THUNY Study Roadmap — ${summary.program || state.major}`,
      `Generated: ${new Date().toLocaleDateString()}`,
      '',
      `**Major:** ${summary.program || state.major}`,
      `**Current Year:** ${state.year}`,
      `**Completed Courses:** ${state.completedCodes.join(', ') || 'None'}`,
      `**Estimated Graduation:** ${summary.estimatedGraduation || 'TBD'}`,
      `**Risk Level:** ${summary.riskLevel || 'Unknown'}`,
      '',
      '---',
      '',
    ];
    for (const sem of roadmap) {
      const credits = (sem.courses || []).reduce((t, c) => t + (c.credits || 0), 0);
      const semName = sem.semester
        ? `Year ${sem.year} — ${sem.semester} (${credits} credits)`
        : sem.name || 'Semester';
      lines.push(`## ${semName}`);
      for (const c of (sem.courses || [])) {
        lines.push(`- **${c.code || c.course_code}** ${c.name || c.title} — ${c.credits} cr`);
        if (c.reason) lines.push(`  > ${c.reason}`);
      }
      lines.push('');
    }
    return lines.join('\n');
  }

  function _triggerDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a   = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  /* ══════════════════════════════════════════════════════════════
     EMAIL PLAN — Send roadmap to student's LIU email
  ══════════════════════════════════════════════════════════════ */
  function openEmailModal() {
    // Remove any existing modal
    const existing = document.getElementById('adv-email-modal');
    if (existing) existing.remove();

    const overlay = document.createElement('div');
    overlay.id = 'adv-email-modal';
    overlay.className = 'adv-email-modal-overlay';
    overlay.innerHTML = `
      <div class="adv-email-modal-box">
        <div class="adv-email-modal-header">
          <span class="adv-email-modal-icon">📧</span>
          <span class="adv-email-modal-title">SEND PLAN TO YOUR LIU EMAIL</span>
          <button class="adv-email-modal-close" id="adv-email-close-btn" title="Close">✕</button>
        </div>
        <div class="adv-email-modal-body">
          <p class="adv-email-modal-desc">
            Enter your student ID to receive your roadmap at your official LIU email address.
          </p>
          <div class="adv-email-id-row">
            <div class="adv-email-input-wrap">
              <input
                type="text"
                id="adv-email-id-input"
                class="adv-email-id-input"
                placeholder="e.g. 71234567"
                maxlength="20"
                autocomplete="off"
                spellcheck="false"
              />
            </div>
            <div class="adv-email-preview" id="adv-email-preview">
              <span class="adv-email-preview-addr" id="adv-email-preview-addr">——</span>
              <span class="adv-email-preview-domain">@students.liu.edu.lb</span>
            </div>
          </div>
          <div class="adv-email-status" id="adv-email-status"></div>
        </div>
        <div class="adv-email-modal-footer">
          <button class="adv-email-cancel-btn" id="adv-email-cancel-btn">Cancel</button>
          <button class="adv-email-send-btn" id="adv-email-send-btn" disabled>
            <span id="adv-email-send-label">⚡ Send Roadmap</span>
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);
    thunderFlash();

    // Animate in
    requestAnimationFrame(() => overlay.classList.add('visible'));

    const input     = document.getElementById('adv-email-id-input');
    const preview   = document.getElementById('adv-email-preview-addr');
    const sendBtn   = document.getElementById('adv-email-send-btn');
    const statusEl  = document.getElementById('adv-email-status');

    function closeModal() {
      overlay.classList.remove('visible');
      setTimeout(() => { if (overlay.parentNode) overlay.parentNode.removeChild(overlay); }, 320);
    }

    document.getElementById('adv-email-close-btn').addEventListener('click', closeModal);
    document.getElementById('adv-email-cancel-btn').addEventListener('click', closeModal);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });

    input.addEventListener('input', () => {
      const id = input.value.trim();
      const valid = id.length >= 5 && /^[a-zA-Z0-9._-]+$/.test(id);
      preview.textContent = id || '——';
      sendBtn.disabled = !valid;
      statusEl.textContent = '';
      statusEl.className = 'adv-email-status';
    });

    input.focus();

    sendBtn.addEventListener('click', async () => {
      const studentId = input.value.trim();
      if (!studentId) return;
      const email = `${studentId}@students.liu.edu.lb`;

      sendBtn.disabled = true;
      document.getElementById('adv-email-send-label').textContent = '⏳ Sending…';
      statusEl.textContent = '';
      statusEl.className = 'adv-email-status';

      try {
        const markdown = _buildLocalMarkdown();
        const plan     = state.currentPlan;
        const summary  = plan?.summary || {};

        await _sendViaEmailJS(email, studentId, markdown, summary);
        _emailSuccess(statusEl, sendBtn, email);

      } catch (err) {
        console.warn('[THUNY] EmailJS send error:', err);
        statusEl.textContent = '❌ Failed to send. Please try again or check your Student ID.';
        statusEl.className = 'adv-email-status adv-email-status-err';
        document.getElementById('adv-email-send-label').textContent = '⚡ Send Roadmap';
        sendBtn.disabled = false;
      }
    });
  }

  function _emailSuccess(statusEl, sendBtn, email) {
    statusEl.textContent = `✅ Roadmap sent to ${email}`;
    statusEl.className = 'adv-email-status adv-email-status-ok';
    document.getElementById('adv-email-send-label').textContent = '✅ Sent!';
    thunderFlash();
    setTimeout(() => {
      const modal = document.getElementById('adv-email-modal');
      if (modal) {
        modal.classList.remove('visible');
        setTimeout(() => { if (modal.parentNode) modal.parentNode.removeChild(modal); }, 320);
      }
    }, 2200);
  }

  async function _sendViaEmailJS(email, studentId, markdown, summary) {
    // ── EmailJS Configuration ──────────────────────────────────────
    // Replace these three values with your own from emailjs.com
    const EMAILJS_SERVICE_ID  = 'service_wdscz52';   // e.g. 'service_abc123'
    const EMAILJS_TEMPLATE_ID = 'template_huce1vu';  // e.g. 'template_xyz789'
    const EMAILJS_PUBLIC_KEY  = 'FAF0KDXuuGjjB06YH';   // e.g. 'AbCdEfGhIjKlMnOpQ'
    // ───────────────────────────────────────────────────────────────

    if (!window.emailjs) {
      throw new Error('EmailJS SDK not loaded. Make sure the <script> tag is in index.html.');
    }

    const templateParams = {
      to_email:       email,
      student_id:     studentId,
      major:          summary.program || state.major || 'N/A',
      year:           state.year || 'N/A',
      graduation:     summary.estimatedGraduation || 'TBD',
      credits_earned: summary.creditsEarned || 'N/A',
      credits_left:   summary.creditsLeft || 'N/A',
      plan_text:      markdown.slice(0, 4000),
    };

    const response = await window.emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      templateParams,
      EMAILJS_PUBLIC_KEY
    );

    if (response.status !== 200) {
      throw new Error(`EmailJS returned status ${response.status}`);
    }
  }

  /* ── Public API ──────────────────────────────────────────────── */
  return { init, restart, openPlan, closePlan, toggleTranscript, toggleConvo, downloadPDF, downloadJSON, openEmailModal };

})();


/* ══════════════════════════════════════════════════════════════════
   HOOK navigateTo — THUNDER intro then navigate
   ══════════════════════════════════════════════════════════════════ */
(function patchNavigateTo() {
  const _orig = window.navigateTo;

  function activateAdvisorPage() {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const pg = document.getElementById('page-advisor');
    if (pg) {
      pg.classList.add('active');
      pg.style.display = 'flex';
    }
  }

  window.navigateTo = function(pageId) {
    if (pageId === 'advisor') {
      THUNDER.play(() => {
        activateAdvisorPage();
        _orig && _orig('advisor');
        setTimeout(() => ADV.init(), 150);
      });
    } else {
      _orig && _orig(pageId);
    }
  };
})();
