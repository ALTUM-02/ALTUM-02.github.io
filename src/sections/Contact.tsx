import { useState, type FormEvent } from "react";
import Socials from "../components/Socials";
import { contact } from "../data/portfolio";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [openedIn, setOpenedIn] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // The site has no server, so the message opens ready to send in WhatsApp
    // or the visitor's email app. The clicked button decides which.
    const { submitter } = event.nativeEvent as SubmitEvent;
    const text = `${message.trim()}\n\n${name.trim()}\n${email}`;

    if (submitter?.getAttribute("value") === "email") {
      const subject = encodeURIComponent(`Portfolio message from ${name.trim()}`);
      window.location.href = `mailto:${contact.email}?subject=${subject}&body=${encodeURIComponent(text)}`;
      setOpenedIn("your email app");
      return;
    }

    window.open(
      `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
    setOpenedIn("WhatsApp");
  };

  return (
    <section id="contact" className="min-h-screen bg-[#0f172a] text-white flex items-center justify-center px-6 py-12">
      <div className="max-w-5xl w-full grid md:grid-cols-2 gap-10">

        {/* LEFT SIDE - INFO */}
        <div>
          <h2 className="text-4xl font-bold mb-4">
            Get in <span className="bg-linear-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Touch</span>
          </h2>

          <p className="text-gray-400 mb-6 leading-relaxed">
            I’m always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
            Feel free to reach out anytime.
          </p>

          <div className="space-y-3 text-gray-300">
            <p>📧 Email: {contact.email}</p>
            <p>📞 Phone: {contact.phone}</p>
            <p>📍 Location: {contact.location}</p>
          </div>

          {/* SOCIAL LINKS */}
          <div className="mt-6 flex gap-4">
            <Socials />
          </div>
        </div>

        {/* RIGHT SIDE - FORM */}
        <form
          className="bg-[#1e293b] p-6 rounded-2xl shadow-lg space-y-4"
          onSubmit={handleSubmit}
        >
          <input
            type="text"
            name="name"
            aria-label="Your name"
            autoComplete="name"
            required
            placeholder="Your Name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="w-full p-3 rounded-lg bg-[#0f172a] border border-gray-600 focus:outline-none focus:border-blue-400"
          />

          <input
            type="email"
            name="email"
            aria-label="Your email"
            autoComplete="email"
            required
            placeholder="Your Email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="w-full p-3 rounded-lg bg-[#0f172a] border border-gray-600 focus:outline-none focus:border-blue-400"
          />

          <textarea
            rows={5}
            name="message"
            aria-label="Your message"
            required
            placeholder="Your Message"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            className="w-full p-3 rounded-lg bg-[#0f172a] border border-gray-600 focus:outline-none focus:border-blue-400"
          ></textarea>

          <button
            type="submit"
            value="whatsapp"
            className="w-full py-3 rounded-lg bg-linear-to-r from-blue-500 to-purple-600 hover:opacity-90 transition font-semibold text-white"
          >
            Send Message
          </button>

          <button
            type="submit"
            value="email"
            className="w-full py-3 rounded-lg border border-gray-600 hover:border-blue-400 hover:text-blue-400 transition font-semibold"
          >
            Send by Email Instead
          </button>

          <p role="status" className="text-sm text-green-300">
            {openedIn && `Your message is ready in ${openedIn}. Press send there to finish.`}
          </p>
        </form>

      </div>
    </section>
  );
};

export default Contact;