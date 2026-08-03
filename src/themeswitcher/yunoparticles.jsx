import { useEffect, useRef } from "react";

// ─── Yuno Magic Particles Background ───────────────────────────────────────
// Drop this component inside your Yuno-themed layout as a background layer.
// Usage: <YunoParticlesBackground />
// It positions itself fixed behind all content automatically.

const PARTICLE_COUNT = 40;

function randomBetween(a, b) {
  return a + Math.random() * (b - a);
}

function createParticle(canvas) {
  const size = randomBetween(3, 10);
  return {
    x: randomBetween(0, canvas.width),
    y: randomBetween(canvas.height * 0.4, canvas.height + 20),
    size,
    speedY: randomBetween(0.4, 1.2),
    speedX: randomBetween(-0.3, 0.3),
    opacity: randomBetween(0.4, 0.9),
    // alternates between emerald & lime tones
    color: Math.random() > 0.5
      ? `rgba(52, 211, 153,`   // emerald-400
      : `rgba(134, 239, 172,`, // green-300
    wobble: randomBetween(0, Math.PI * 2),
    wobbleSpeed: randomBetween(0.01, 0.03),
  };
}

export default function YunoParticlesBackground() {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const particlesRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    resize();
    window.addEventListener("resize", resize);

    // seed particles
    particlesRef.current = Array.from(
      { length: PARTICLE_COUNT },
      () => createParticle(canvas)
    );

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current.forEach((p, i) => {
        // gentle horizontal wobble
        p.wobble += p.wobbleSpeed;
        p.x += Math.sin(p.wobble) * 0.5 + p.speedX;
        p.y -= p.speedY;

        // fade out near top
        const fadeFactor = p.y / canvas.height;
        const alpha = p.opacity * Math.min(fadeFactor * 2, 1);

        // draw soft glowing circle
        const grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
        grd.addColorStop(0, `${p.color}${alpha})`);
        grd.addColorStop(1, `${p.color}0)`);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = grd;
        ctx.fill();

        // respawn at bottom once it exits the top
        if (p.y < -p.size * 2) {
          particlesRef.current[i] = {
            ...createParticle(canvas),
            y: canvas.height + p.size,
          };
        }
      });

      animRef.current = requestAnimationFrame(draw);
    }

    draw();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <>
      {/* ── Base gradient layer ── */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          // radial glow in the center, soft mint field around it
          background: `
            radial-gradient(
              ellipse 70% 60% at 50% 55%,
              #dcfce7 0%,
              #bbf7d0 35%,
              #86efac 70%,
              #4ade80 100%
            )
          `,
        }}
      />

      {/* ── Soft inner spotlight (mimics Yuno's green aura) ── */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 1,
          background: `
            radial-gradient(
              ellipse 50% 50% at 50% 50%,
              rgba(220, 252, 231, 0.7) 0%,
              transparent 70%
            )
          `,
          pointerEvents: "none",
        }}
      />

      {/* ── Particle canvas ── */}
      <canvas
        ref={canvasRef}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 2,
          pointerEvents: "none",
        }}
      />
    </>
  );
}