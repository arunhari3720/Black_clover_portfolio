import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaArrowDown } from "react-icons/fa";
import Fairy from "../../fairy/fairy";
import Grimoire from "../effects/Grimoire";
import useTyping from "../../hooks/usetyping";
import { useTheme } from "../../context/themecontext";

// ─── Yuno Particles Canvas ────────────────────────────────────────────────────
function YunoParticles() {
  const canvasRef = useRef(null);
  const animRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const makeParticle = () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height + canvas.height * 0.3,
      size: Math.random() * 7 + 3,
      speedY: Math.random() * 0.8 + 0.4,
      speedX: Math.random() * 0.4 - 0.2,
      opacity: Math.random() * 0.5 + 0.3,
      color: Math.random() > 0.5 ? "52,211,153" : "134,239,172",
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: Math.random() * 0.025 + 0.01,
    });

    const particles = Array.from({ length: 45 }, makeParticle);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p, i) => {
        p.wobble += p.wobbleSpeed;
        p.x += Math.sin(p.wobble) * 0.6 + p.speedX;
        p.y -= p.speedY;

        const alpha = p.opacity * Math.min((p.y / canvas.height) * 2, 1);
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
        g.addColorStop(0, `rgba(${p.color},${alpha})`);
        g.addColorStop(1, `rgba(${p.color},0)`);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = g;
        ctx.fill();

        if (p.y < -p.size * 2) {
          particles[i] = { ...makeParticle(), y: canvas.height + 10 };
        }
      });
      animRef.current = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 z-[2] pointer-events-none"
    />
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
export default function Hero() {
  const text = useTyping();
  const { theme, currentTheme } = useTheme();
  const isAsta = theme === "asta";
  const isYuno = theme === "yuno";

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden px-4 pt-32 sm:px-6"
    >
      {/* ── Base background ── */}
      <div
        className="absolute inset-0 z-0 transition-all duration-700"
        style={{ background: currentTheme.background }}
      />

      {/* ── Yuno-only: radial mint gradient overlay ── */}
      {isYuno && (
        <div
          className="absolute inset-0 z-[1] pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 60% at 50% 55%, #dcfce7 0%, #bbf7d0 40%, #86efac 75%, #4ade80 100%)",
            opacity: 0.55,
          }}
        />
      )}

      {/* ── Yuno-only: rising particles ── */}
      {isYuno && <YunoParticles />}

      {/* ── Shared: center glow blob ── */}
      <div
        className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[160px] md:h-[700px] md:w-[700px] md:blur-[220px] z-[3]"
        style={{ background: currentTheme.primary, opacity: 0.15 }}
      />

      {/* ── Shared: spinning rings ── */}
      <div
        className={`absolute left-1/2 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full border animate-spin md:h-[650px] md:w-[650px] z-[3] ${currentTheme.ringBorder}`}
        style={{ animationDuration: "30s" }}
      />
      <div
        className={`absolute left-1/2 top-1/2 h-[250px] w-[250px] -translate-x-1/2 -translate-y-1/2 rounded-full border animate-spin md:h-[500px] md:w-[500px] z-[3] ${currentTheme.ringBorder}`}
        style={{ animationDuration: "20s", animationDirection: "reverse" }}
      />

      {/* ── Shared: random dot sparkles ── */}
      {Array.from({ length: 20 }).map((_, i) => (
        <span
          key={i}
          className="absolute h-1 w-1 rounded-full animate-pulse z-[3]"
          style={{
            background: currentTheme.primary,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
        />
      ))}

      {/* ── Fairy / Grimoire (mobile) ── */}
      <div className="mb-8 flex justify-center lg:hidden z-10 relative">
        {isAsta ? <Grimoire /> : <Fairy />}
      </div>

      {/* ── Fairy / Grimoire (desktop) ── */}
      <div className="absolute right-[8%] top-1/2 hidden -translate-y-1/2 lg:block z-10">
        {isAsta ? <Grimoire /> : <Fairy />}
      </div>

      {/* ── Main content ── */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
        className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center"
      >
        <p
          className="mb-6 text-xs uppercase tracking-[8px] sm:text-sm"
          style={{ color: currentTheme.primary }}
        >
          {currentTheme.subtitle}
        </p>

        <motion.h1
          animate={{
            textShadow: [
              `0 0 20px ${currentTheme.primary}`,
              `0 0 80px ${currentTheme.primary}`,
              `0 0 20px ${currentTheme.primary}`,
            ],
          }}
          transition={{ repeat: Infinity, duration: 3 }}
          className="text-5xl font-black tracking-[0.08em] sm:text-6xl md:text-8xl lg:text-9xl"
          style={{ color: currentTheme.primary }}
        >
          HARRY
        </motion.h1>

        <div className="mt-6 space-y-2">
          {["Frontend Developer", "React Developer", "MERN Stack Developer"].map(
            (role) => (
              <p
                key={role}
                className="text-base sm:text-lg"
                style={{ color: currentTheme.text }}
              >
                {role}
              </p>
            )
          )}
        </div>

        <div
          className="mt-8 min-h-[60px] text-xl font-bold sm:text-2xl"
          style={{ color: currentTheme.primary }}
        >
          {text}
        </div>

        <div className="mt-8 flex w-full max-w-md flex-col gap-4 sm:flex-row">
          <button
            className="flex-1 rounded-xl border px-8 py-4 transition-all hover:text-white"
            style={{ borderColor: currentTheme.primary, color: currentTheme.primary }}
          >
            Enter Kingdom
          </button>
          <button
            className="flex-1 rounded-xl border px-8 py-4 transition-all"
            style={{ borderColor: currentTheme.primary, color: currentTheme.primary }}
          >
            View Projects
          </button>
        </div>

        <div className="mt-10 flex gap-5">
          {[
            { href: "#", icon: <FaGithub size={20} /> },
            { href: "#", icon: <FaLinkedin size={20} /> },
          ].map(({ href, icon }, i) => (
            <a
              key={i}
              href={href}
              className="rounded-full border p-4 transition hover:scale-110"
              style={{ borderColor: currentTheme.primary, color: currentTheme.primary }}
            >
              {icon}
            </a>
          ))}
        </div>
      </motion.div>

      {/* ── Scroll arrow ── */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <FaArrowDown
          className="animate-bounce text-3xl"
          style={{ color: currentTheme.primary }}
        />
      </div>
    </section>
  );
}