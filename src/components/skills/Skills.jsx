const skills = [
  "React",
  "JavaScript",
  "Node.js",
  "Express",
  "MongoDB",
  "Firebase",
  "Tailwind",
  "Git",
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="
      min-h-screen
      px-6
      py-20
      "
    >
      <h2 className="mb-16 text-center text-5xl font-bold text-red-500">
        Magic Powers
      </h2>

      <div
        className="
           group
              rounded-2xl
              border
              border-red-600/20
              bg-black/40
              p-8
              text-center
              transition-all
              duration-300
              hover:-translate-y-3
              hover:border-red-500
              hover:shadow-[0_0_40px_rgba(220,38,38,0.7)]
                          "
      >
        {skills.map((skill) => (
          <div
            key={skill}
            className="
                      group
                      rounded-3xl
                      border
                      border-red-600/20
                      bg-black/40
                      p-10
                      transition-all  
                      duration-300
                      hover:-translate-y-4
                      hover:border-red-500
                      hover:shadow-[0_0_50px_rgba(220,38,38,0.8)]
                      "
          >
            <h3
              className="
                      text-xl
                      font-bold
                      transition
                      group-hover:text-red-500
  "
            >
              {skill}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
}
