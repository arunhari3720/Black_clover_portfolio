import { useTheme } from "../context/themecontext";

export default function ThemeSwitcher() {
  const {
    theme,
    changeTheme,
  } = useTheme();

  const handleThemeChange = () => {
    const nextTheme =
      theme === "asta"
        ? "yuno"
        : "asta";

    changeTheme(nextTheme);
  };

  return (
    <button
      onClick={handleThemeChange}
      className="
        fixed
        right-6
        top-6
        z-50
        rounded-full
        border
        border-white/20
        bg-black/60
        px-5
        py-3
        text-white
        backdrop-blur-md
        transition-all
        duration-300
        hover:scale-105
      "
    >
      {theme === "asta"
        ? "🌿 Yuno"
        : "⚔️ Asta"}
    </button>
  );
}