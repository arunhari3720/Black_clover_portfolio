import { motion } from "framer-motion";

export default function LoadingScreen() {
  return (
    <div
      className="
      fixed
      inset-0
      z-[9999]
      flex
      items-center
      justify-center
      bg-black
      "
    >
      <div className="text-center">

        <motion.div
          animate={{
            rotateY: [0, 180, 360],
          }}
          transition={{
            repeat: Infinity,
            duration: 3,
          }}
          className="
          mx-auto
          h-40
          w-28
          rounded-md
          border-2
          border-red-600
          bg-black
          shadow-[0_0_40px_red]
          "
        />

        <h2
          className="
          mt-10
          text-red-500
          text-xl
          "
        >
          Initializing Anti-Magic System...
        </h2>

      </div>
    </div>
  );
}