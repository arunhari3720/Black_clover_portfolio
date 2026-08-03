const timeline = [
  "Started Learning HTML",
  "Mastered React",
  "Built CRM Dashboard",
  "Built MERN Applications",
];

export default function Timeline() {
  return (
    <section
      className="
      min-h-screen
      px-6
      py-20
      "
    >
      <h2
        className="
        text-center
        text-5xl
        text-red-500
        font-bold
        mb-20
        "
      >
        Magic Knight Journey
      </h2>

      <div
        className="
        mx-auto
        max-w-3xl
        "
      >
        {timeline.map((item, index) => (
          <div
            key={index}
            className="
            relative
            pl-10
            mb-16
            "
          >
            <div
              className="
              absolute
              left-0
              top-2
              h-4
              w-4
              rounded-full
              bg-red-500
              "
            />

            <h3 className="text-xl">
              {item}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
}