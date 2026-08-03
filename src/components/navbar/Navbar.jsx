import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { useTheme } from "../../context/themecontext";

const navlinks = ["about", "skills", "projects", "contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { currentTheme } = useTheme();

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <>
      <nav className="fixed top-4 left-1/2 z-50 w-[95%] max-w-7xl -translate-x-1/2">
        <div
          className="flex items-center rounded-full px-6 py-4 backdrop-blur-xl border transition-all duration-700"
          style={{
            background: currentTheme.navBg,
            borderColor: currentTheme.navBorder,
            boxShadow: `0 0 25px ${currentTheme.glow}33`,
          }}
        >
          {/* Logo */}
          <h1
            className="mr-auto text-2xl font-black tracking-wider transition-colors duration-700"
            style={{ color: currentTheme.primary }}
          >
            {currentTheme.logoIcon} Arun
          </h1>

          {/* Desktop Menu */}
          <div className="hidden items-center gap-8 md:flex">
            {navlinks.map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="capitalize text-sm font-medium tracking-wide transition-all duration-300 hover:scale-105"
                style={{ color: currentTheme.navText }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = currentTheme.primary)
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = currentTheme.navText)
                }
              >
                {item}
              </button>
            ))}

            {/* Desktop CTA */}
            <button
              onClick={() => scrollToSection("contact")}
              className="rounded-full px-5 py-2 text-sm font-semibold border transition-all duration-300 hover:scale-105"
              style={{
                borderColor: currentTheme.primary,
                color: currentTheme.primary,
                background: `${currentTheme.primary}15`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = currentTheme.primary;
                e.currentTarget.style.color = currentTheme.navCtaTextHover;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = `${currentTheme.primary}15`;
                e.currentTarget.style.color = currentTheme.primary;
              }}
            >
              {currentTheme.icon} Hire Me
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden transition-colors duration-300"
            style={{ color: currentTheme.primary }}
          >
            {open ? <FaTimes size={22} /> : <FaBars size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={`
          fixed top-0 right-0 z-40 h-screen w-[260px]
          backdrop-blur-xl border-l
          transition-transform duration-300
          ${open ? "translate-x-0" : "translate-x-full"}
        `}
        style={{
          background: currentTheme.drawerBg,
          borderColor: currentTheme.navBorder,
        }}
      >
        {/* Drawer glow accent */}
        <div
          className="absolute top-0 right-0 w-full h-1 rounded-none"
          style={{ background: currentTheme.primary, opacity: 0.7 }}
        />

        {/* Drawer header */}
        <div
          className="mt-6 px-8 pb-6 border-b"
          style={{ borderColor: currentTheme.navBorder }}
        >
          <p
            className="text-xs uppercase tracking-[4px] font-semibold"
            style={{ color: currentTheme.primary }}
          >
            {currentTheme.subtitle}
          </p>
        </div>

        {/* Drawer links */}
        <div className="mt-8 flex flex-col gap-2 px-6">
          {navlinks.map((item, i) => (
            <button
              key={item}
              onClick={() => scrollToSection(item)}
              className="
                group flex items-center gap-3
                rounded-xl px-4 py-3
                text-left text-base capitalize font-medium
                transition-all duration-200
              "
              style={{ color: currentTheme.navText }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = `${currentTheme.primary}18`;
                e.currentTarget.style.color = currentTheme.primary;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = currentTheme.navText;
              }}
            >
              <span
                className="text-xs font-mono opacity-40"
                style={{ color: currentTheme.primary }}
              >
                0{i + 1}
              </span>
              {item}
            </button>
          ))}
        </div>

        {/* Drawer bottom CTA */}
        <div className="absolute bottom-10 left-0 right-0 px-6">
          <button
            onClick={() => scrollToSection("contact")}
            className="w-full rounded-xl py-3 text-sm font-semibold border transition-all duration-300"
            style={{
              borderColor: currentTheme.primary,
              color: currentTheme.primary,
              background: `${currentTheme.primary}15`,
            }}
          >
            {currentTheme.icon} Let's Connect
          </button>
        </div>
      </div>

      {/* Mobile backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-30 md:hidden"
          style={{ background: "rgba(0,0,0,0.5)" }}
          onClick={() => setOpen(false)}
        />
      )}
    </>
  );
}