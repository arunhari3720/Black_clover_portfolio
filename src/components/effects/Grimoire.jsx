import { motion } from "framer-motion";

export default function Grimoire() {
  return (
    <motion.div
      animate={{
        y: [0, -20, 0],
        rotate: [-3, 3, -3],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
      }}
      className="
      absolute
      right-[8%]
      top-1/2
      hidden
      lg:block
      "
    >
      <div
        className="
        h-72
        w-52
        rounded-md
        border-2
        border-red-500
        bg-gradient-to-b
        from-black
        to-red-950/20
        shadow-[0_0_40px_rgba(220,38,38,.6)]
        "
      >
        <div className="flex h-full items-center justify-center">
          <span className="text-7xl text-red-500/40">
            ✦
          </span>
        </div>
      </div>
    </motion.div>
  );
}