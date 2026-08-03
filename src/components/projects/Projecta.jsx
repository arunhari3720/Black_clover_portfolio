import { useRef } from "react";
import { motion } from "framer-motion";
import { FaBolt, FaLeaf, FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import { useTheme } from "../../context/themecontext";

// ─── Data ─────────────────────────────────────────────────────────────────────

const projects = [
  {
    title: "CRM Dashboard",
    rank: "S Rank",
    rankColor: "legendary",
    rune: "✦",
    tech: ["React", "Node.js", "MongoDB"],
    desc: "Enterprise-grade CRM dashboard with analytics, attendance tracking, and full reporting suite.",
    github: "#",
    live: "#",
  },
  {
    title: "Attendance System",
    rank: "A Rank",
    rankColor: "rare",
    rune: "◈",
    tech: ["React", "Express", "MongoDB"],
    desc: "Attendance tracking system with work sessions, shift management, and exportable reports.",
    github: "#",
    live: "#",
  },
  {
    title: "E-Commerce Platform",
    rank: "S Rank",
    rankColor: "legendary",
    rune: "⟁",
    tech: ["MERN", "Firebase", "Tailwind"],
    desc: "Full-stack shopping platform with authentication, cart system, and admin dashboard.",
    github: "#",
    live: "#",
  },
  {
    title: "Birthday Animation",
    rank: "Magic Project",
    rankColor: "magic",
    rune: "✿",
    tech: ["GSAP", "Framer Motion"],
    desc: "Interactive birthday experience with dynamic music sync and layered particle animations.",
    github: "#",
    live: "#",
  },
];

const rankStyle = (rankColor, primary) => {
  const map = {
    legendary: { bg: `${primary}20`, border: primary,    text: primary    },
    rare:      { bg: "#3b82f620",    border: "#3b82f6",  text: "#3b82f6"  },
    magic:     { bg: "#a855f720",    border: "#a855f7",  text: "#a855f7"  },
  };
  return map[rankColor] ?? map.legendary;
};

// ─── Card ─────────────────────────────────────────────────────────────────────

function ProjectCard({ project, primary, isAsta, cardBg, textColor }) {
  const cardRef = useRef(null);
  const rs = rankStyle(project.rankColor, primary);
  const Icon = isAsta ? FaBolt : FaLeaf;

  // Mobile: tap toggles the "touched" class since hover doesn't fire
  const handleTouch = () => {
    cardRef.current?.classList.toggle("touched");
  };

  return (
    <>
      {/* Inject slide CSS once via a style tag — Tailwind can't do arbitrary translate on group-hover */}
      <style>{`
        .card-wrap .front  { transform: translateX(0%);    transition: transform 0.55s cubic-bezier(0.77,0,0.175,1); }
        .card-wrap .back   { transform: translateX(100%);  transition: transform 0.55s cubic-bezier(0.77,0,0.175,1); }
        .card-wrap:hover .front,
        .card-wrap.touched .front  { transform: translateX(-100%); }
        .card-wrap:hover .back,
        .card-wrap.touched .back   { transform: translateX(0%);    }
        .card-wrap:hover,
        .card-wrap.touched {
          border-color: var(--card-primary) !important;
          box-shadow: 0 0 50px color-mix(in srgb, var(--card-primary) 35%, transparent) !important;
          transform: translateY(-6px);
        }
        .card-wrap .hint { transition: opacity 0.3s; }
        .card-wrap:hover .hint,
        .card-wrap.touched .hint { opacity: 0 !important; }
        .card-wrap .aura { opacity: 0; transition: opacity 0.5s; }
        .card-wrap:hover .aura,
        .card-wrap.touched .aura { opacity: 1; }
      `}</style>

      <div
        ref={cardRef}
        className="card-wrap relative h-[380px] sm:h-[400px] overflow-hidden rounded-3xl border select-none"
        style={{
          "--card-primary": primary,
          borderColor: `${primary}25`,
          background: cardBg,
          transition: "all 0.4s ease",
          cursor: "pointer",
        }}
        onTouchEnd={handleTouch}
      >
        {/* Radial aura on hover */}
        <div
          className="aura absolute inset-0 pointer-events-none rounded-3xl"
          style={{ background: `radial-gradient(circle at center, ${primary}18, transparent 70%)` }}
        />

        {/* Pulsing icon */}
        <motion.div
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute top-5 right-5 z-10 text-2xl"
          style={{ color: primary }}
        >
          <Icon />
        </motion.div>

        {/* Hover hint */}
        <div
          className="hint absolute bottom-4 right-4 z-10 text-[10px] uppercase tracking-widest font-semibold"
          style={{ color: primary, opacity: 0.4 }}
        >
          hover to reveal →
        </div>

        {/* ── FRONT ── */}
        <div className="front absolute inset-0 p-7 sm:p-8 flex flex-col">
          <span
            className="w-fit rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-widest"
            style={{ borderColor: rs.border, background: rs.bg, color: rs.text }}
          >
            {project.rank}
          </span>

          <h3
            className="mt-6 text-3xl font-black leading-tight sm:text-4xl"
            style={{ color: primary }}
          >
            {project.title}
          </h3>

          <div
            className="mt-auto self-center text-[90px] sm:text-[110px] font-black leading-none select-none"
            style={{ color: `${primary}18` }}
          >
            {project.rune}
          </div>
        </div>

        {/* ── BACK ── */}
        <div className="back absolute inset-0 p-7 sm:p-8 flex flex-col">
          <span
            className="w-fit rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-widest"
            style={{ borderColor: rs.border, background: rs.bg, color: rs.text }}
          >
            {project.rank}
          </span>

          <h4
            className="mt-4 text-xs uppercase tracking-[5px] font-semibold opacity-60"
            style={{ color: primary }}
          >
            {isAsta ? "Magic Description" : "Wind Scroll"}
          </h4>

          <p
            className="mt-3 text-sm leading-relaxed sm:text-base"
            style={{ color: textColor, opacity: 0.85 }}
          >
            {project.desc}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-full border px-3 py-1 text-xs font-semibold"
                style={{ borderColor: `${primary}40`, color: primary, background: `${primary}10` }}
              >
                {t}
              </span>
            ))}
          </div>

          <div className="mt-auto flex gap-3 pt-4">
            <a
              href={project.github}
              className="flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold transition-all duration-200"
              style={{ borderColor: `${primary}50`, color: primary, background: `${primary}10` }}
              onMouseEnter={(e) => { e.currentTarget.style.background = `${primary}25`; e.currentTarget.style.borderColor = primary; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = `${primary}10`; e.currentTarget.style.borderColor = `${primary}50`; }}
            >
              <FaGithub size={13} /> Code
            </a>
            <a
              href={project.live}
              className="flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold transition-all duration-200"
              style={{ borderColor: primary, color: "#fff", background: primary }}
              onMouseEnter={(e) => { e.currentTarget.style.opacity = "0.85"; }}
              onMouseLeave={(e) => { e.currentTarget.style.opacity = "1"; }}
            >
              <FaExternalLinkAlt size={11} />
              {isAsta ? "Open Grimoire" : "Open Scroll"}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────────

export default function Projects() {
  const { theme, currentTheme } = useTheme();
  const isAsta = theme === "asta";
  const primary = currentTheme.primary;
  const textColor = currentTheme.text;
  const cardBg = isAsta ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.85)";

  return (
    <section
      id="projects"
      className="relative min-h-screen overflow-hidden px-4 py-24 sm:px-6"
      style={{ background: currentTheme.background }}
    >
      {/* Background glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: isAsta
            ? `radial-gradient(ellipse 70% 50% at 50% 40%, ${primary}07 0%, transparent 70%)`
            : `radial-gradient(ellipse 70% 50% at 50% 40%, #dcfce770 0%, transparent 70%)`,
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p
            className="mb-3 text-xs uppercase tracking-[6px] font-medium"
            style={{ color: primary, opacity: 0.7 }}
          >
            {isAsta ? "Ancient Records · Black Bulls" : "Sacred Scrolls · Golden Dawn"}
          </p>
          <h2
            className="text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl"
            style={{ color: primary }}
          >
            {isAsta ? "GRIMOIRE PAGES" : "WIND SCROLLS"}
          </h2>
          <p
            className="mx-auto mt-4 max-w-md text-sm leading-relaxed"
            style={{ color: textColor, opacity: 0.6 }}
          >
            {isAsta
              ? "Ancient records of magical projects — hover a card to reveal the spell."
              : "Sacred wind scrolls of completed missions — hover a card to unfurl."}
          </p>
          <div className="mx-auto mt-5 h-px w-20" style={{ background: `${primary}50` }} />
        </motion.div>

        {/* Rank legend */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 flex flex-wrap justify-center gap-3"
        >
          {[
            { label: "S Rank — Legendary", color: primary    },
            { label: "A Rank — Rare",      color: "#3b82f6"  },
            { label: "Magic Project",       color: "#a855f7"  },
          ].map((r) => (
            <span
              key={r.label}
              className="rounded-full border px-3 py-1 text-[11px] font-semibold"
              style={{ borderColor: `${r.color}40`, color: r.color, background: `${r.color}10` }}
            >
              {r.label}
            </span>
          ))}
        </motion.div>

        {/* Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
            >
              <ProjectCard
                project={project}
                primary={primary}
                isAsta={isAsta}
                cardBg={cardBg}
                textColor={textColor}
              />
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-16 text-center"
        >
          <a
            href="#"
            className="inline-flex items-center gap-3 rounded-2xl border px-8 py-4 text-sm font-bold transition-all duration-300"
            style={{ borderColor: primary, color: primary, background: `${primary}10` }}
            onMouseEnter={(e) => { e.currentTarget.style.background = primary; e.currentTarget.style.color = "#fff"; e.currentTarget.style.boxShadow = `0 0 30px ${primary}40`; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = `${primary}10`; e.currentTarget.style.color = primary; e.currentTarget.style.boxShadow = "none"; }}
          >
            {isAsta ? "⚡ View All Grimoire Pages" : "🍃 View All Wind Scrolls"}
            <FaExternalLinkAlt size={12} />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
