import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../context/themecontext";

// ─── Data ─────────────────────────────────────────────────────────────────────

const profileData = {
  asta: [
    { label: "Name",       value: "Harry"                    },
    { label: "Squad",      value: "Black Bulls"              },
    { label: "Rank",       value: "Frontend Captain"         },
    { label: "Magic Type", value: "Anti-Magic Development"   },
    { label: "Specialty",  value: "React + MERN Stack"       },
    { label: "Experience", value: "2+ Years"                 },
    { label: "Projects",   value: "20+ Deployed"             },
    { label: "Status",     value: "Available for Work ✦"     },
  ],
  yuno: [
    { label: "Name",       value: "Harry"                    },
    { label: "Squad",      value: "Golden Dawn"              },
    { label: "Rank",       value: "Wind Architect"           },
    { label: "Magic Type", value: "Wind Development"         },
    { label: "Specialty",  value: "React + MERN Stack"       },
    { label: "Experience", value: "2+ Years"                 },
    { label: "Projects",   value: "20+ Deployed"             },
    { label: "Status",     value: "Available for Work ✦"     },
  ],
};

const techStats = [
  { label: "React",      value: 92, icon: "⚛️"  },
  { label: "Node.js",    value: 80, icon: "🟩"  },
  { label: "MongoDB",    value: 75, icon: "🍃"  },
  { label: "Tailwind",   value: 95, icon: "🎨"  },
  { label: "JavaScript", value: 90, icon: "🟨"  },
  { label: "Git",        value: 85, icon: "🌿"  },
];

const timeline = [
  { year: "2022", event: "Started coding journey", icon: "🌱" },
  { year: "2023", event: "Built first MERN project", icon: "⚡" },
  { year: "2024", event: "Freelance React developer", icon: "🚀" },
  { year: "2025", event: "20+ projects shipped", icon: "🏆" },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function AvatarBlock({ primary, isAsta }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="flex flex-col items-center gap-8"
    >
      {/* Avatar */}
      <div
        className="relative flex items-center justify-center"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Outer pulse ring */}
        <motion.div
          animate={{ scale: hovered ? [1, 1.12, 1] : 1, opacity: hovered ? [0.3, 0.6, 0.3] : 0.15 }}
          transition={{ duration: 1.5, repeat: hovered ? Infinity : 0 }}
          className="absolute h-72 w-72 rounded-full sm:h-80 sm:w-80"
          style={{ background: primary, filter: "blur(50px)" }}
        />

        {/* Spinning deco ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="absolute h-[260px] w-[260px] rounded-full border border-dashed sm:h-[300px] sm:w-[300px]"
          style={{ borderColor: `${primary}40` }}
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          className="absolute h-[220px] w-[220px] rounded-full border sm:h-[260px] sm:w-[260px]"
          style={{ borderColor: `${primary}20` }}
        />

        {/* Avatar circle */}
        <motion.div
          whileHover={{ scale: 1.04 }}
          transition={{ type: "spring", stiffness: 300 }}
          className="relative flex h-52 w-52 flex-col items-center justify-center rounded-full border-4 sm:h-64 sm:w-64"
          style={{
            borderColor: primary,
            background: isAsta ? "rgba(5,5,5,0.9)" : "rgba(255,255,255,0.95)",
            boxShadow: hovered
              ? `0 0 60px ${primary}50, inset 0 0 40px ${primary}15`
              : `0 0 30px ${primary}25`,
            transition: "box-shadow 0.4s ease",
          }}
        >
          <span className="text-7xl font-black sm:text-8xl" style={{ color: primary }}>
            H
          </span>
          <span
            className="mt-1 text-xs font-semibold uppercase tracking-[4px]"
            style={{ color: primary, opacity: 0.6 }}
          >
            Harry
          </span>
        </motion.div>

        {/* Floating badge */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          className="absolute -right-2 -top-2 rounded-full border px-3 py-1 text-xs font-bold sm:-right-4 sm:-top-4"
          style={{
            borderColor: primary,
            color: primary,
            background: isAsta ? "rgba(5,5,5,0.95)" : "rgba(255,255,255,0.95)",
            boxShadow: `0 0 14px ${primary}40`,
          }}
        >
          {isAsta ? "⚡ Captain" : "🍃 Architect"}
        </motion.div>
      </div>

      {/* Timeline */}
      <div className="w-full max-w-xs">
        <p
          className="mb-4 text-center text-[10px] uppercase tracking-[5px] font-semibold"
          style={{ color: primary, opacity: 0.7 }}
        >
          Journey
        </p>
        <div className="flex flex-col gap-3">
          {timeline.map((item, i) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 + 0.3 }}
              className="flex items-center gap-3"
            >
              <span className="text-base">{item.icon}</span>
              <div
                className="h-px flex-1"
                style={{ background: `${primary}30` }}
              />
              <div className="text-right">
                <span
                  className="block text-[10px] font-mono font-bold"
                  style={{ color: primary }}
                >
                  {item.year}
                </span>
                <span
                  className="block text-xs opacity-70"
                  style={{ color: isAsta ? "#fff" : "#374151" }}
                >
                  {item.event}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function ProfileCard({ theme, primary, isAsta, cardBg, textColor }) {
  const [activeTab, setActiveTab] = useState("profile");
  const rows = profileData[theme];

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      {/* Tab switcher */}
      <div
        className="mb-4 flex rounded-full border p-1 w-fit mx-auto"
        style={{ borderColor: `${primary}30`, background: cardBg }}
      >
        {["profile", "arsenal"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className="rounded-full px-5 py-2 text-xs font-bold uppercase tracking-widest transition-all duration-300"
            style={{
              background: activeTab === tab ? primary : "transparent",
              color: activeTab === tab ? "#fff" : primary,
            }}
          >
            {tab === "profile"
              ? (isAsta ? "⚡ Profile" : "🍃 Profile")
              : (isAsta ? "⚔️ Arsenal" : "🌪️ Arsenal")}
          </button>
        ))}
      </div>

      <div
        className="rounded-3xl border p-6 backdrop-blur-xl sm:p-8"
        style={{
          borderColor: `${primary}40`,
          background: cardBg,
          boxShadow: `0 0 40px ${primary}10`,
        }}
      >
        <AnimatePresence mode="wait">

          {/* ── Profile tab ── */}
          {activeTab === "profile" && (
            <motion.div
              key="profile"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              {/* Header */}
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p
                    className="text-[10px] uppercase tracking-[5px] opacity-60"
                    style={{ color: primary }}
                  >
                    {isAsta ? "Black Bulls" : "Golden Dawn"}
                  </p>
                  <h3 className="mt-1 text-xl font-black sm:text-2xl" style={{ color: primary }}>
                    {isAsta ? "Grimoire Card" : "Wind Spirit Card"}
                  </h3>
                </div>
                <motion.div
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="flex h-12 w-12 items-center justify-center rounded-2xl border text-2xl"
                  style={{
                    borderColor: primary,
                    background: `${primary}15`,
                    boxShadow: `0 0 16px ${primary}30`,
                  }}
                >
                  {isAsta ? "⚡" : "🍃"}
                </motion.div>
              </div>

              {/* Divider */}
              <div className="mb-6 h-px" style={{ background: `${primary}20` }} />

              {/* Rows */}
              <div className="flex flex-col gap-3">
                {rows.map((row, i) => (
                  <motion.div
                    key={row.label}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="flex items-center justify-between rounded-xl border px-4 py-3 transition-all duration-200"
                    style={{
                      borderColor: `${primary}20`,
                      background: `${primary}06`,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = primary;
                      e.currentTarget.style.background = `${primary}14`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = `${primary}20`;
                      e.currentTarget.style.background = `${primary}06`;
                    }}
                  >
                    <span
                      className="text-xs font-bold uppercase tracking-widest"
                      style={{ color: primary, opacity: 0.7 }}
                    >
                      {row.label}
                    </span>
                    <span
                      className="text-sm font-semibold"
                      style={{ color: textColor }}
                    >
                      {row.value}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* ── Arsenal tab ── */}
          {activeTab === "arsenal" && (
            <motion.div
              key="arsenal"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <p
                className="mb-6 text-[10px] uppercase tracking-[5px] font-semibold opacity-70"
                style={{ color: primary }}
              >
                {isAsta ? "⚡ Anti-Magic Power Readings" : "🌪️ Wind Mana Readings"}
              </p>
              <div className="flex flex-col gap-5">
                {techStats.map((s, i) => (
                  <motion.div
                    key={s.label}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                  >
                    <div className="mb-1.5 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-sm">{s.icon}</span>
                        <span className="text-sm font-bold" style={{ color: primary }}>
                          {s.label}
                        </span>
                      </div>
                      <span className="font-mono text-xs" style={{ color: primary }}>
                        {s.value}%
                      </span>
                    </div>
                    <div
                      className="h-2 w-full overflow-hidden rounded-full"
                      style={{ background: `${primary}20` }}
                    >
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: primary }}
                        initial={{ width: 0 }}
                        animate={{ width: `${s.value}%` }}
                        transition={{ delay: i * 0.08 + 0.2, duration: 1, ease: "easeOut" }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Mini stats */}
              <div className="mt-8 grid grid-cols-3 gap-3">
                {[
                  { label: "React",   value: "92%" },
                  { label: "Node",    value: "80%" },
                  { label: "MongoDB", value: "75%" },
                ].map((s, i) => (
                  <motion.div
                    key={s.label}
                    whileHover={{ scale: 1.06, y: -2 }}
                    className="rounded-2xl border p-3 text-center"
                    style={{
                      borderColor: `${primary}40`,
                      background: `${primary}08`,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = primary;
                      e.currentTarget.style.boxShadow = `0 0 16px ${primary}30`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = `${primary}40`;
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  >
                    <p className="text-lg font-black" style={{ color: primary }}>{s.value}</p>
                    <p className="text-xs opacity-70" style={{ color: textColor }}>{s.label}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </motion.div>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────────

export default function About() {
  const { theme, currentTheme } = useTheme();
  const isAsta = theme === "asta";
  const primary = currentTheme.primary;
  const textColor = currentTheme.text;
  const cardBg = isAsta ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.85)";

  return (
    <section
      id="about"
      className="relative min-h-screen overflow-hidden px-4 py-24 sm:px-6"
      style={{ background: currentTheme.background }}
    >
      {/* Background glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: isAsta
            ? `radial-gradient(ellipse 70% 50% at 30% 50%, ${primary}07 0%, transparent 70%)`
            : `radial-gradient(ellipse 70% 50% at 30% 50%, #dcfce770 0%, transparent 70%)`,
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Section header */}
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
            {isAsta ? "Black Bulls · Magic Knight" : "Golden Dawn · Wind User"}
          </p>
          <h2
            className="text-4xl font-black tracking-tight sm:text-5xl"
            style={{ color: primary }}
          >
            {isAsta ? "BLACK BULLS PROFILE" : "GOLDEN DAWN PROFILE"}
          </h2>
          <div
            className="mx-auto mt-4 h-px w-24"
            style={{ background: `${primary}50` }}
          />
        </motion.div>

        {/* Grid */}
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <AvatarBlock primary={primary} isAsta={isAsta} />
          <ProfileCard
            theme={theme}
            primary={primary}
            isAsta={isAsta}
            cardBg={cardBg}
            textColor={textColor}
          />
        </div>

        {/* Bottom quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mx-auto mt-16 max-w-xl text-center"
        >
          <div
            className="rounded-2xl border px-6 py-5"
            style={{
              borderColor: `${primary}25`,
              background: cardBg,
            }}
          >
            <p
              className="text-sm font-semibold italic leading-relaxed sm:text-base"
              style={{ color: primary }}
            >
              {isAsta
                ? '"I will never stop moving forward — thats my magic."'
                : '"Surpass your limits. Right here, right now"'}
            </p>
            <p
              className="mt-2 text-xs uppercase tracking-widest opacity-50"
              style={{ color: primary }}
            >
              {isAsta ? "— Asta, Black Bulls" : "— Yuno, Golden Dawn"}
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}