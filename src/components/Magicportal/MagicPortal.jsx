import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";
import { useTheme } from "../../context/themecontext";

export default function MagicPortal() {
  const { currentTheme, theme } = useTheme();

  const isAsta = theme === "asta";

  return (
    <section
      id="contact"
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
      {/* Aura */}

      <div
        className="
        absolute
        left-1/2
        top-1/2
        h-[500px]
        w-[500px]
        -translate-x-1/2
        -translate-y-1/2
        rounded-full
        blur-[160px]
        "
        style={{
          background: currentTheme.primary,
          opacity: 0.12,
        }}
      />

      <div className="mx-auto max-w-6xl">
        <motion.h2
          initial={{
            opacity: 0,
            y: 50,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.8,
          }}
          className="
          mb-6
          text-center
          text-5xl
          font-black
          "
          style={{
            color: currentTheme.primary,
          }}
        >
          MAGIC PORTAL
        </motion.h2>

        <motion.p
          initial={{
            opacity: 0,
          }}
          whileInView={{
            opacity: 1,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            delay: 0.2,
          }}
          className="
          mx-auto
          mb-16
          max-w-2xl
          text-center
          text-lg
          "
          style={{
            color: currentTheme.text,
          }}
        >
          Let's build something legendary together.
        </motion.p>

        <motion.div
          initial={{
            opacity: 0,
            y: 60,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.8,
          }}
          className="
          mx-auto
          max-w-4xl
          rounded-[32px]
          border
          p-8
          backdrop-blur-xl
          md:p-12
          "
          style={{
            borderColor: currentTheme.primary,
            background: isAsta
              ? "rgba(255,255,255,.03)"
              : "rgba(255,255,255,.85)",
            boxShadow: `0 0 50px ${currentTheme.glow}`,
          }}
        >
          <form
            className="
            flex
            flex-col
            gap-6
            "
          >
            <input
              type="text"
              placeholder="Enter Your Name"
              className="
              rounded-2xl
              border
              bg-transparent
              px-6
              py-4
              outline-none
              transition-all
              "
              style={{
                borderColor: currentTheme.primary,
                color: currentTheme.text,
              }}
            />

            <input
              type="email"
              placeholder="Enter Your Email"
              className="
              rounded-2xl
              border
              bg-transparent
              px-6
              py-4
              outline-none
              transition-all
              "
              style={{
                borderColor: currentTheme.primary,
                color: currentTheme.text,
              }}
            />

            <textarea
              rows={6}
              placeholder="Write Your Message..."
              className="
              resize-none
              rounded-2xl
              border
              bg-transparent
              px-6
              py-4
              outline-none
              transition-all
              "
              style={{
                borderColor: currentTheme.primary,
                color: currentTheme.text,
              }}
            />

            <motion.button
              whileHover={{
                scale: 1.03,
              }}
              whileTap={{
                scale: 0.95,
              }}
              type="submit"
              className="
              rounded-2xl
              px-8
              py-4
              text-lg
              font-bold
              text-white
              "
              style={{
                background: currentTheme.primary,
                boxShadow: `0 0 30px ${currentTheme.glow}`,
              }}
            >
              Send Magic Transmission
            </motion.button>
          </form>

          {/* Social Links */}

          <div
            className="
            mt-10
            grid
            gap-5
            md:grid-cols-3
            "
          >
            <motion.a
              whileHover={{
                scale: 1.05,
              }}
              href="#"
              className="
              flex
              items-center
              justify-center
              gap-3
              rounded-2xl
              border
              p-5
              "
              style={{
                borderColor: currentTheme.primary,
                color: currentTheme.primary,
              }}
            >
              <FaGithub />
              Github
            </motion.a>

            <motion.a
              whileHover={{
                scale: 1.05,
              }}
              href="#"
              className="
              flex
              items-center
              justify-center
              gap-3
              rounded-2xl
              border
              p-5
              "
              style={{
                borderColor: currentTheme.primary,
                color: currentTheme.primary,
              }}
            >
              <FaLinkedin />
              LinkedIn
            </motion.a>

            <motion.a
              whileHover={{
                scale: 1.05,
              }}
              href="mailto:yourmail@gmail.com"
              className="
              flex
              items-center
              justify-center
              gap-3
              rounded-2xl
              border
              p-5
              "
              style={{
                borderColor: currentTheme.primary,
                color: currentTheme.primary,
              }}
            >
              <FaEnvelope />
              Email
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}