export default function Footer() {
  return (
    <footer
      className="
      relative
      border-t
      border-red-600/20
      py-12
      text-center
      "
    >
      <div
        className="
        absolute
        inset-0
        bg-gradient-to-t
        from-red-950/20
        to-transparent
        "
      />

      <div className="relative z-10">

        <h2 className="text-3xl font-bold text-red-500">
          BLACK BULLS KINGDOM
        </h2>

        <p className="mt-4 text-gray-400">
          Surpass Your Limits. Right Here. Right Now.
        </p>

        <p className="mt-6 text-sm text-gray-500">
          © 2026 Harry Portfolio
        </p>

      </div>
    </footer>
  );
}