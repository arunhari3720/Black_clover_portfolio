import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../context/themecontext";

// ─── Data ─────────────────────────────────────────────────────────────────────

const skills = [
  { name: "React",       level: 92, icon: "⚛️",  tag: "Frontend"  },
  { name: "JavaScript",  level: 90, icon: "🟨",  tag: "Language"  },
  { name: "Node.js",     level: 80, icon: "🟩",  tag: "Backend"   },
  { name: "MongoDB",     level: 75, icon: "🍃",  tag: "Database"  },
  { name: "Express",     level: 78, icon: "🚂",  tag: "Backend"   },
  { name: "Tailwind",    level: 95, icon: "🎨",  tag: "Styling"   },
  { name: "Firebase",    level: 70, icon: "🔥",  tag: "Cloud"     },
  { name: "Git",         level: 85, icon: "🌿",  tag: "DevOps"    },
];

const orbitPositions = [
  { top: "0%",   left: "50%",  tx: "-50%", ty: "0%"    },
  { top: "15%",  left: "93%",  tx: "-50%", ty: "0%"    },
  { top: "50%",  left: "100%", tx: "-100%",ty: "-50%"  },
  { top: "85%",  left: "93%",  tx: "-50%", ty: "-100%" },
  { top: "100%", left: "50%",  tx: "-50%", ty: "-100%" },
  { top: "85%",  left: "7%",   tx: "-50%", ty: "-100%" },
  { top: "50%",  left: "0%",   tx: "0%",   ty: "-50%"  },
  { top: "15%",  left: "7%",   tx: "-50%", ty: "0%"    },
];

const stats = [
  { label: "Years of XP",  value: "2+",  astaLabel: "Grimoire Rank",   yunoLabel: "Wind Rank"    },
  { label: "Projects",     value: "20+", astaLabel: "Spells Cast",     yunoLabel: "Missions Done" },
  { label: "Technologies", value: "8+",  astaLabel: "Magic Types",     yunoLabel: "Mana Forms"   },
  { label: "Commits",      value: "500+",astaLabel: "Battle Records",  yunoLabel: "Wind Records"  },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function SkillBar({ skill, primary, bg, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      className="group"
    >
      <div className="mb-1 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-base">{skill.icon}</span>
          <span className="text-sm font-semibold" style={{ color: primary }}>
            {skill.name}
          </span>
          <span
            className="rounded-full px-2 py-0.5 text-[10px] font-medium"
            style={{ background: `${primary}18`, color: primary }}
          >
            {skill.tag}
          </span>
        </div>
        <span className="text-xs font-mono" style={{ color: primary }}>
          {skill.level}%
        </span>
      </div>
      <div
        className="h-1.5 w-full overflow-hidden rounded-full"
        style={{ background: `${primary}20` }}
      >
        <motion.div
          className="h-full rounded-full"
          style={{ background: primary }}
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{ delay: delay + 0.2, duration: 0.9, ease: "easeOut" }}
        />
      </div>
    </motion.div>
  );
}

function StatCard({ stat, primary, cardBg, isAsta, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="rounded-2xl border p-5 text-center transition-all duration-300"
      style={{
        borderColor: `${primary}40`,
        background: cardBg,
        boxShadow: `0 0 0 0 ${primary}`,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = `0 0 20px ${primary}25`;
        e.currentTarget.style.borderColor = primary;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = `0 0 0 0 ${primary}`;
        e.currentTarget.style.borderColor = `${primary}40`;
      }}
    >
      <p
        className="text-3xl font-black tracking-tight"
        style={{ color: primary }}
      >
        {stat.value}
      </p>
      <p className="mt-1 text-xs font-medium uppercase tracking-widest opacity-60"
        style={{ color: primary }}>
        {isAsta ? stat.astaLabel : stat.yunoLabel}
      </p>
    </motion.div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function MagicCore() {
  const { currentTheme, theme } = useTheme();
  const isAsta = theme === "asta";
  const primary = currentTheme.primary;

  const [activeSkill, setActiveSkill] = useState(null);
  const [activeTab, setActiveTab] = useState("orbit"); // "orbit" | "bars"

  const cardBg = isAsta ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.85)";
  const sectionBg = currentTheme.background;
  const textColor = currentTheme.text;

  return (
    <section
      id="skills"
      className="relative min-h-screen overflow-hidden px-4 py-24 sm:px-6"
      style={{ background: sectionBg }}
    >
      {/* ── Background glow ── */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: isAsta
            ? `radial-gradient(ellipse 60% 50% at 50% 50%, ${primary}08 0%, transparent 70%)`
            : `radial-gradient(ellipse 60% 50% at 50% 50%, #dcfce780 0%, transparent 70%)`,
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* ── Section header ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 text-center"
        >
          <p
            className="mb-3 text-xs uppercase tracking-[6px] font-medium"
            style={{ color: primary }}
          >
            {isAsta ? "Anti-Magic Arsenal" : "Wind Magic Arsenal"}
          </p>
          <h2
            className="text-4xl font-black tracking-tight sm:text-5xl"
            style={{ color: primary }}
          >
            MAGIC CORE
          </h2>
          <p
            className="mx-auto mt-4 max-w-md text-sm leading-relaxed opacity-70"
            style={{ color: textColor }}
          >
            {isAsta
              ? "Every spell in the arsenal, forged through relentless training."
              : "Mastery of the wind, refined through discipline and focus."}
          </p>
        </motion.div>

        {/* ── View toggle ── */}
        <div className="mb-12 flex justify-center">
          <div
            className="flex rounded-full border p-1"
            style={{ borderColor: `${primary}30`, background: cardBg }}
          >
            {["orbit", "bars"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className="rounded-full px-5 py-2 text-sm font-semibold capitalize transition-all duration-300"
                style={{
                  background: activeTab === tab ? primary : "transparent",
                  color: activeTab === tab
                    ? (isAsta ? "#fff" : "#fff")
                    : primary,
                }}
              >
                {tab === "orbit" ? "✦ Orbit View" : "▤ Power Levels"}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">

          {/* ══ ORBIT VIEW ══════════════════════════════════════════════════ */}
          {activeTab === "orbit" && (
            <motion.div
              key="orbit"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35 }}
            >
              {/* Orbit ring + nodes */}
              <div className="relative mx-auto flex h-[340px] w-[340px] items-center justify-center sm:h-[500px] sm:w-[500px]">

                {/* Outer ring */}
                <div
                  className="absolute h-[300px] w-[300px] rounded-full border sm:h-[460px] sm:w-[460px]"
                  style={{ borderColor: `${primary}18` }}
                />
                {/* Inner ring */}
                <div
                  className="absolute h-[200px] w-[200px] rounded-full border sm:h-[300px] sm:w-[300px]"
                  style={{ borderColor: `${primary}10` }}
                />

                {/* Center aura */}
                <div
                  className="absolute h-[160px] w-[160px] rounded-full blur-[60px] sm:h-[220px] sm:w-[220px]"
                  style={{ background: primary, opacity: 0.15 }}
                />

                {/* Skill nodes */}
                {skills.map((skill, i) => {
                  const pos = orbitPositions[i];
                  return (
                    <motion.button
                      key={skill.name}
                      animate={{ y: [0, -8, 0] }}
                      transition={{
                        duration: 3 + i * 0.25,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      onClick={() =>
                        setActiveSkill(activeSkill === skill.name ? null : skill.name)
                      }
                      className="absolute rounded-xl border px-3 py-2 text-xs font-bold backdrop-blur-xl transition-all duration-200 sm:px-4 sm:py-2.5 sm:text-sm"
                      style={{
                        top: pos.top,
                        left: pos.left,
                        transform: `translate(${pos.tx}, ${pos.ty})`,
                        borderColor: activeSkill === skill.name ? primary : `${primary}50`,
                        color: primary,
                        background:
                          activeSkill === skill.name
                            ? `${primary}25`
                            : isAsta
                            ? "rgba(255,255,255,0.04)"
                            : "rgba(255,255,255,0.85)",
                        boxShadow:
                          activeSkill === skill.name
                            ? `0 0 18px ${primary}40`
                            : "none",
                        scale: activeSkill === skill.name ? 1.1 : 1,
                      }}
                    >
                      <span className="mr-1">{skill.icon}</span>
                      {skill.name}
                    </motion.button>
                  );
                })}

                {/* Core circle */}
                <motion.div
                  animate={{ scale: [1, 1.06, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="relative z-10 flex h-[110px] w-[110px] flex-col items-center justify-center rounded-full border-2 sm:h-[150px] sm:w-[150px]"
                  style={{
                    borderColor: primary,
                    boxShadow: `0 0 50px ${primary}40, inset 0 0 30px ${primary}10`,
                    background: isAsta
                      ? "rgba(5,5,5,0.9)"
                      : "rgba(255,255,255,0.95)",
                  }}
                >
                  <span
                    className="text-4xl font-black sm:text-5xl"
                    style={{ color: primary }}
                  >
                    H
                  </span>
                  <span
                    className="mt-0.5 text-[10px] font-semibold uppercase tracking-widest sm:text-xs"
                    style={{ color: primary, opacity: 0.7 }}
                  >
                    Harry
                  </span>
                </motion.div>
              </div>

              {/* Skill detail popup */}
              <AnimatePresence>
                {activeSkill && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="mx-auto mt-6 max-w-xs rounded-2xl border p-5 text-center"
                    style={{
                      borderColor: primary,
                      background: cardBg,
                      boxShadow: `0 0 24px ${primary}25`,
                    }}
                  >
                    {(() => {
                      const s = skills.find((sk) => sk.name === activeSkill);
                      return (
                        <>
                          <p className="text-2xl">{s.icon}</p>
                          <p className="mt-1 text-lg font-black" style={{ color: primary }}>
                            {s.name}
                          </p>
                          <p
                            className="mb-3 text-xs uppercase tracking-widest opacity-60"
                            style={{ color: primary }}
                          >
                            {s.tag}
                          </p>
                          <div
                            className="h-1.5 w-full overflow-hidden rounded-full"
                            style={{ background: `${primary}20` }}
                          >
                            <motion.div
                              className="h-full rounded-full"
                              style={{ background: primary }}
                              initial={{ width: 0 }}
                              animate={{ width: `${s.level}%` }}
                              transition={{ duration: 0.8, ease: "easeOut" }}
                            />
                          </div>
                          <p className="mt-1 text-right text-xs font-mono" style={{ color: primary }}>
                            {s.level}%
                          </p>
                        </>
                      );
                    })()}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {/* ══ BARS VIEW ═══════════════════════════════════════════════════ */}
          {activeTab === "bars" && (
            <motion.div
              key="bars"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.35 }}
              className="mx-auto max-w-2xl rounded-3xl border p-6 sm:p-8"
              style={{
                borderColor: `${primary}30`,
                background: cardBg,
              }}
            >
              <p
                className="mb-6 text-xs uppercase tracking-[5px] font-semibold"
                style={{ color: primary }}
              >
                {isAsta ? "⚡ Power Readings" : "🍃 Mana Readings"}
              </p>
              <div className="flex flex-col gap-5">
                {skills.map((skill, i) => (
                  <SkillBar
                    key={skill.name}
                    skill={skill}
                    primary={primary}
                    bg={cardBg}
                    delay={i * 0.07}
                  />
                ))}
              </div>
            </motion.div>
          )}

        </AnimatePresence>

        {/* ── Stats grid ── */}
        <div className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((stat, i) => (
            <StatCard
              key={stat.label}
              stat={stat}
              primary={primary}
              cardBg={cardBg}
              isAsta={isAsta}
              index={i}
            />
          ))}
        </div>

        {/* ── Profile card ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mx-auto mt-10 max-w-4xl rounded-3xl border p-6 sm:p-8"
          style={{
            borderColor: `${primary}30`,
            background: cardBg,
          }}
        >
          {/* Card header */}
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p
                className="text-xs uppercase tracking-[5px] font-semibold opacity-60"
                style={{ color: primary }}
              >
                {isAsta ? "Black Bulls" : "Golden Dawn"}
              </p>
              <h3
                className="mt-1 text-2xl font-black"
                style={{ color: primary }}
              >
                {isAsta ? "Grimoire Profile" : "Wind Spirit Profile"}
              </h3>
            </div>
            {/* Rank badge */}
            <div
              className="flex h-14 w-14 items-center justify-center rounded-2xl border text-2xl"
              style={{
                borderColor: primary,
                background: `${primary}15`,
                boxShadow: `0 0 20px ${primary}25`,
              }}
            >
              {isAsta ? "⚡" : "🍃"}
            </div>
          </div>

          {/* Divider */}
          <div className="mb-6 h-px w-full" style={{ background: `${primary}20` }} />

          {/* Info grid */}
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { label: "Name",       value: "Harry"        },
              { label: "Role",       value: "MERN Developer" },
              { label: "Experience", value: "2+ Years"     },
              { label: "Specialty",  value: "React + Node" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border p-4 transition-all duration-200"
                style={{ borderColor: `${primary}25`, background: `${primary}08` }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = primary;
                  e.currentTarget.style.background = `${primary}15`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = `${primary}25`;
                  e.currentTarget.style.background = `${primary}08`;
                }}
              >
                <p
                  className="text-[10px] uppercase tracking-widest font-semibold opacity-60"
                  style={{ color: primary }}
                >
                  {item.label}
                </p>
                <p
                  className="mt-1 text-base font-bold"
                  style={{ color: textColor }}
                >
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}