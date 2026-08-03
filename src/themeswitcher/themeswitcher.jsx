import { motion } from "framer-motion";
import { useTheme } from "../context/themecontext";

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  return (
    <div
      className="
      fixed
      bottom-6
      right-6
      z-[9999]
      "
    >
      <div
        className="
        flex
        overflow-hidden
        rounded-full
        border
        border-white/10
        bg-black/80
        backdrop-blur-xl
        shadow-[0_0_30px_rgba(0,0,0,.4)]
        "
      >
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => setTheme("asta")}
          className={`
          relative
          px-5
          py-3
          text-sm
          font-semibold
          transition-all

          ${theme === "asta" ? "bg-red-600 text-white" : "text-gray-400"}
          `}
        >
          ⚡ Asta
        </motion.button>

        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => setTheme("yuno")}
          className={`
          relative
          px-5
          py-3
          text-sm
          font-semibold
          transition-all

          ${
            theme === "yuno"
              ? "bg-gradient-to-b from-sky-300 to-green-600 text-white shadow-[0_0_20px_rgba(74,222,128,0.5)] animate-pulse"
              : "text-gray-400"
          }
          `}
        >
          🍃 Yuno
        </motion.button>
      </div>
    </div>
  );
}
