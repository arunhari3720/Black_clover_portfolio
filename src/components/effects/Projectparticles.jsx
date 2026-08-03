import { FaBolt, FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { useTheme } from "../../context/themecontext";

const projects = [
  {
    title: "CRM Dashboard",
    rank: "S Rank",
    tech: ["React", "Node.js", "MongoDB"],
    desc: "Enterprise-grade CRM dashboard with analytics, attendance, permissions and reporting modules.",
    github: "#",
    live: "#",
  },
  {
    title: "Attendance Management",
    rank: "A Rank",
    tech: ["React", "Express", "MongoDB"],
    desc: "Attendance tracking system with work sessions, reports and employee monitoring.",
    github: "#",
    live: "#",
  },
  {
    title: "E-Commerce Platform",
    rank: "S Rank",
    tech: ["MERN", "Firebase"],
    desc: "Full-featured shopping experience with authentication, cart management and admin dashboard.",
    github: "#",
    live: "#",
  },
  {
    title: "Birthday Animation",
    rank: "Magic Project",
    tech: ["React", "GSAP", "Framer Motion"],
    desc: "Interactive birthday animation project with candles, music, confetti and cinematic effects.",
    github: "#",
    live: "#",
  },
];

export default function Projects() {
  const { currentTheme, theme } = useTheme();

  const isAsta = theme === "asta";

  const handleMouseMove = (e) => {
    const card = e.currentTarget;

    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateY =
      ((x - rect.width / 2) / rect.width) * 20;

    const rotateX =
      -((y - rect.height / 2) / rect.height) * 20;

    card.style.transform = `
      perspective(1200px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      translateY(-10px)
    `;
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.transform =
      "perspective(1200px) rotateX(0deg) rotateY(0deg)";
  };

  return (
    <section
      id="projects"
      className="
      relative
      min-h-screen
      overflow-hidden
      px-6
      py-24
      "
      style={{
        background: currentTheme.background,
      }}
    >
      {/* Background Aura */}

      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at center, ${currentTheme.primary}20, transparent 70%)`,
        }}
      />

      {/* Heading */}

      <div className="relative z-10 mb-20 text-center">
        <h2
          className="
          text-5xl
          font-black
          md:text-6xl
          "
          style={{
            color: currentTheme.primary,
          }}
        >
          {isAsta
            ? "Grimoire Archives"
            : "Spirit Archives"}
        </h2>

        <p
          className="mt-4"
          style={{
            color: currentTheme.text,
          }}
        >
          {isAsta
            ? "Ancient records of magical creations."
            : "Sacred records of spirit creations."}
        </p>
      </div>

      {/* Cards */}

      <div
        className="
        relative
        z-10
        mx-auto
        grid
        max-w-7xl
        gap-10
        md:grid-cols-2
        "
      >
        {projects.map((project) => (
          <div
            key={project.title}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="
            group
            relative
            h-[420px]
            overflow-hidden
            rounded-3xl
            border
            backdrop-blur-xl
            transition-all
            duration-300
            "
            style={{
              borderColor: currentTheme.primary,
              background: isAsta
                ? "rgba(0,0,0,.7)"
                : "rgba(255,255,255,.85)",
              boxShadow: `0 0 30px ${currentTheme.glow}`,
            }}
          >
            {/* Aura */}

            <div
              className="
              absolute
              inset-0
              opacity-0
              transition
              duration-500
              group-hover:opacity-100
              "
              style={{
                background: `radial-gradient(circle at center, ${currentTheme.primary}33, transparent 70%)`,
              }}
            />

            {/* Magic Circle */}

            <div
              className="
              absolute
              left-1/2
              top-1/2
              h-64
              w-64
              -translate-x-1/2
              -translate-y-1/2
              rounded-full
              border
              "
              style={{
                borderColor: currentTheme.primary,
                opacity: 0.15,
              }}
            />

            {/* Energy Icon */}

            <FaBolt
              className="
              absolute
              right-5
              top-5
              animate-pulse
              text-3xl
              "
              style={{
                color: currentTheme.primary,
              }}
            />

            {/* Rune */}

            <div
              className="
              absolute
              right-8
              top-20
              text-7xl
              "
              style={{
                color: currentTheme.primary,
                opacity: 0.1,
              }}
            >
              ✦
            </div>

            {/* Content */}

            <div className="relative z-10 flex h-full flex-col p-8">
              <span
                className="
                w-fit
                rounded-full
                border
                px-3
                py-1
                text-xs
                "
                style={{
                  borderColor: currentTheme.primary,
                  color: currentTheme.primary,
                }}
              >
                {project.rank}
              </span>

              <h3
                className="
                mt-6
                text-4xl
                font-black
                "
                style={{
                  color: currentTheme.primary,
                }}
              >
                {project.title}
              </h3>

              <p
                className="mt-6 leading-relaxed"
                style={{
                  color: currentTheme.text,
                }}
              >
                {project.desc}
              </p>

              <div className="mt-8 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="
                    rounded-full
                    border
                    px-3
                    py-1
                    text-sm
                    "
                    style={{
                      borderColor:
                        currentTheme.primary,

                      color:
                        currentTheme.primary,

                      background: isAsta
                        ? "rgba(127,29,29,.2)"
                        : "rgba(34,197,94,.08)",
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex gap-4 pt-8">
                <a
                  href={project.github}
                  className="
                  flex
                  items-center
                  gap-2
                  rounded-xl
                  border
                  px-4
                  py-3
                  transition
                  hover:scale-105
                  "
                  style={{
                    borderColor:
                      currentTheme.primary,

                    color:
                      currentTheme.primary,
                  }}
                >
                  <FaGithub />
                  Code
                </a>

                <a
                  href={project.live}
                  className="
                  flex
                  items-center
                  gap-2
                  rounded-xl
                  border
                  px-4
                  py-3
                  transition
                  hover:scale-105
                  "
                  style={{
                    borderColor:
                      currentTheme.primary,

                    color:
                      currentTheme.primary,
                  }}
                >
                  <FaExternalLinkAlt />
                  Live
                </a>
              </div>
            </div>

            {/* Energy Line */}

            <div
              className="
              absolute
              left-0
              top-0
              h-full
              w-[2px]
              opacity-0
              transition
              duration-500
              group-hover:opacity-100
              "
              style={{
                background: currentTheme.primary,
              }}
            />
          </div>
        ))}
      </div>
    </section>
  );
}