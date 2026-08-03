import { motion } from "framer-motion";

const stats = [
  {
    title: "Projects",
    value: 20,
  },
  {
    title: "Technologies",
    value: 15,
  },
  {
    title: "Problems Solved",
    value: 500,
  },
  {
    title: "Clients",
    value: 10,
  },
];

export default function Achievements() {
  return (
    <section
      className="
      min-h-screen
      flex
      items-center
      justify-center
      px-6
      "
    >
      <div
        className="
        grid
        md:grid-cols-4
        gap-8
        "
      >
        {stats.map((item) => (
          <motion.div
            whileHover={{
              scale: 1.1,
            }}
            key={item.title}
            className="
            p-8
            rounded-3xl
            border
            border-red-600/20
            bg-black/40
            text-center
            "
          >
            <h1 className="text-5xl text-red-500 font-bold">
              {item.value}+
            </h1>

            <p className="mt-4">
              {item.title}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}