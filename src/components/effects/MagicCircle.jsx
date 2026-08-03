export default function MagicCircle() {
  return (
    <div
      className="
      absolute
      inset-0
      flex
      items-center
      justify-center
      pointer-events-none
      "
    >
      <div
        className="
        magic-circle
        h-72
        w-72
        rounded-full
        border
        border-red-500/20
        "
      />

      <div
        className="
        magic-circle-reverse
        absolute
        h-52
        w-52
        rounded-full
        border
        border-red-500/10
        "
      />
    </div>
  );
}