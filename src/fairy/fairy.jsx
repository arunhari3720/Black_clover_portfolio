import { motion } from "framer-motion";

export default function Fairy() {
  return (
    <motion.div
      animate={{
        y: [0, -25, 0],
        x: [0, 15, 0],
        scale: [1, 1.1, 1],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
      }}
      className="
      relative
      flex
      items-center
      justify-center
      "
    >
      {/* Outer Aura */}
      <div
        className="
        absolute
        h-40
        w-40
        rounded-full
        bg-green-400/20
        blur-3xl
        "
      />

      {/* Wings */}
      <div
        className="
        absolute
        -left-8
        top-8
        h-12
        w-8
        rounded-full
        bg-green-300
        opacity-70
        rotate-[-30deg]
        "
      />

      <div
        className="
        absolute
        -right-8
        top-8
        h-12
        w-8
        rounded-full
        bg-green-300
        opacity-70
        rotate-[30deg]
        "
      />

      {/* Fairy Core */}
      <div
        className="
        flex
        h-20
        w-20
        items-center
        justify-center
        rounded-full
        bg-green-500
        shadow-[0_0_60px_rgba(34,197,94,.9)]
        "
      >
        <span className="text-3xl">
          🧚
        </span>
      </div>

      {/* Floating Particles */}
      <motion.div
        animate={{
          y: [0, -20, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
        className="
        absolute
        -top-6
        text-green-500
        "
      >
        ✦
      </motion.div>

      <motion.div
        animate={{
          y: [0, -15, 0],
        }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
        }}
        className="
        absolute
        -bottom-6
        text-green-500
        "
      >
        ✦
      </motion.div>
    </motion.div>
  );
}