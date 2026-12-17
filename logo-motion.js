// Geometry is sampled directly from the app's unmodified OnboardingTileMotion.kt.
export async function initializeLogo(reduced) {
  const host = document.querySelector(".brand-assembly");
  const canvas = document.querySelector("#logo-assembly");
  const ctx = canvas.getContext("2d");
  if (!ctx || reduced.matches) return;
  const load = (src) =>
    new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = reject;
      image.src = src;
    });
  const [motion, logo] = await Promise.all([
    fetch("assets/logo-motion.json").then((r) => {
      if (!r.ok) throw Error("Motion data unavailable");
      return r.json();
    }),
    load("assets/rem-logo.png"),
  ]);
  let started = false,
    finished = false,
    raf = 0;
  const finish = () => {
    finished = true;
    cancelAnimationFrame(raf);
    host.classList.remove("is-playing");
    host.dataset.motion = "complete";
    ctx.clearRect(0, 0, 600, 600);
  };
  reduced.addEventListener("change", () => {
    if (reduced.matches) finish();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && started) finish();
  });
  const satellites = [
    [-2.58, 31, -18, false],
    [-1.91, 11, 17, true],
    [-0.81, 45, 22, true],
    [0.08, 15, -16, true],
    [0.79, 26, 12, false],
    [1.48, 12, -14, false],
    [2.23, 39, 22, true],
    [2.95, 14, 14, false],
  ];
  function frame(elapsed) {
    ctx.clearRect(0, 0, 600, 600);
    const dissolve = Math.max(0, Math.min(1, (elapsed - 3200) / 260));
    ctx.save();
    ctx.globalAlpha = 0.26 + dissolve * 0.7;
    ctx.strokeStyle = "#ff6a1a";
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.ellipse(300, 301, 240, 219, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    satellites.forEach(([angle, side, rotation, orange]) => {
      const a = angle + (Math.min(elapsed, 3200) / 3200) * 0.1;
      ctx.save();
      ctx.translate(300 + Math.cos(a) * 240, 301 + Math.sin(a) * 219);
      ctx.rotate((rotation * Math.PI) / 180);
      const gradient = ctx.createLinearGradient(0, 0, side, side);
      gradient.addColorStop(0, orange ? "#ffb155" : "#d3d0cd");
      gradient.addColorStop(0.5, orange ? "#ff6a1a" : "#96918c");
      gradient.addColorStop(1, orange ? "#e94c00" : "#716b66");
      ctx.globalAlpha = orange ? 0.6 + dissolve * 0.4 : 0.65 + dissolve * 0.2;
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.roundRect(-side / 2, -side / 2, side, side, side * 0.16);
      ctx.fill();
      ctx.restore();
    });
    if (elapsed < 3460) {
      const position = Math.max(0, Math.min(100, elapsed / 32)),
        low = Math.floor(position),
        high = Math.min(100, low + 1),
        t = position - low;
      for (let index = 0; index < 100; index++) {
        const a = motion.frames[low][index],
          b = motion.frames[high][index],
          v = a.map((n, i) => n + (b[i] - n) * t);
        const [x, y, scale, angle, rebuild] = v,
          side = 60 * scale;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate((angle * Math.PI) / 180);
        ctx.globalAlpha = (1 - rebuild) * (1 - dissolve);
        ctx.fillStyle = index % 4 === 0 ? "#ff6a1a" : "#ccc";
        ctx.beginPath();
        ctx.roundRect(-side / 2, -side / 2, side, side, 3);
        ctx.fill();
        ctx.globalAlpha = rebuild * (1 - dissolve);
        ctx.drawImage(
          logo,
          (index % 10) * logo.width / 10,
          Math.floor(index / 10) * logo.height / 10,
          logo.width / 10,
          logo.height / 10,
          -side / 2,
          -side / 2,
          side,
          side,
        );
        ctx.restore();
      }
    }
    if (dissolve > 0) {
      ctx.save();
      ctx.globalAlpha = dissolve;
      ctx.drawImage(logo, 0, 0, 600, 600);
      ctx.restore();
    }
  }
  const observer = new IntersectionObserver(
    (entries) => {
      if (started || !entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      if (reduced.matches || finished) return;
      started = true;
      host.classList.add("is-playing");
      host.dataset.motion = "playing";
      const start = performance.now();
      function tick(now) {
        if (finished) return;
        const elapsed = now - start;
        if (elapsed >= 3460) {
          finish();
          return;
        }
        frame(elapsed);
        raf = requestAnimationFrame(tick);
      }
      raf = requestAnimationFrame(tick);
    },
    { threshold: 0.3 },
  );
  observer.observe(host);
}
