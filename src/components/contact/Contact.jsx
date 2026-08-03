import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(form);

    alert("Magic Transmission Sent ⚡");
  };

  return (
    <section
      id="contact"
      className="min-h-screen flex items-center justify-center px-6"
    >
      <div className="w-full max-w-3xl rounded-3xl border border-red-600/20 bg-black/40 p-10 backdrop-blur-xl">

        <h2 className="mb-10 text-center text-5xl font-bold text-red-500">
          Magic Communication Portal
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
            className="w-full rounded-xl border border-red-600/30 bg-black p-4 outline-none"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="w-full rounded-xl border border-red-600/30 bg-black p-4 outline-none"
          />

          <textarea
            rows="6"
            name="message"
            placeholder="Message"
            value={form.message}
            onChange={handleChange}
            className="w-full rounded-xl border border-red-600/30 bg-black p-4 outline-none"
          />

          <button
            type="submit"
            className="
            w-full
            rounded-xl
            border
            border-red-600
            py-4
            font-bold
            transition
            hover:bg-red-600
            hover:shadow-[0_0_40px_red]
            "
          >
            Send Magic Transmission
          </button>
        </form>
      </div>
    </section>
  );
}