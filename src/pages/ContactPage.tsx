import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail, MapPin, MessageSquare, Phone, Send } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { contact, profile } from "../data/portfolio";
import { socials } from "../data/socials";

const field =
  "w-full mt-2 px-4 py-3 rounded-xl text-base md:text-sm bg-page border border-card-line text-ink placeholder:text-muted focus:outline-none focus:border-brand-ink focus:ring-2 focus:ring-brand/40";

const info = [
  { icon: Mail, text: contact.email, href: `mailto:${contact.email}` },
  { icon: Phone, text: contact.phone, href: `tel:${contact.phone.replaceAll(" ", "")}` },
  { icon: MapPin, text: contact.location },
];

function ContactPage() {
  const [openedIn, setOpenedIn] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // The site has no server, so the message opens ready to send in WhatsApp
    // or the visitor's email app. The clicked button decides which.
    const { submitter } = event.nativeEvent as SubmitEvent;
    const form = new FormData(event.currentTarget);
    const value = (name: string) => String(form.get(name)).trim();
    const text = `${value("message")}\n\n${value("name")}\n${value("email")}`;

    if (submitter?.getAttribute("value") === "email") {
      const subject = value("subject") || `Portfolio message from ${value("name")}`;
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
      setOpenedIn("your email app");
      return;
    }

    const withSubject = value("subject") ? `*${value("subject")}*\n\n${text}` : text;
    window.open(
      `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(withSubject)}`,
      "_blank",
      "noopener,noreferrer"
    );
    setOpenedIn("WhatsApp");
  };

  return (
    <div className="max-w-5xl mx-auto px-4 pt-16 pb-24">
      <PageHeader icon={MessageSquare} label="Let's talk" title={<>Get in <span className="gradient-text">Touch</span></>}>
        I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
      </PageHeader>

      <div className="grid lg:grid-cols-5 gap-6">
        <motion.form
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          onSubmit={handleSubmit}
          className="card lg:col-span-3 p-6 md:p-8 space-y-5 text-sm font-semibold text-body"
        >
          <h2 className="text-xl font-black text-ink">Send a Message</h2>

          <div className="grid md:grid-cols-2 gap-5">
            <label className="block">
              Your name
              <input name="name" autoComplete="name" required className={field} />
            </label>
            <label className="block">
              Your email
              <input type="email" name="email" autoComplete="email" required className={field} />
            </label>
          </div>
          <label className="block">
            Subject (optional)
            <input name="subject" className={field} />
          </label>
          <label className="block">
            Message
            <textarea name="message" required rows={6} placeholder="Tell me about your project or idea" className={`${field} resize-y`} />
          </label>

          <div className="grid sm:grid-cols-2 gap-3">
            <button
              type="submit"
              value="whatsapp"
              className="shimmer flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-white bg-brand shadow-[0_0_24px_rgba(59,103,144,0.4)]"
            >
              <Send size={16} /> Send on WhatsApp
            </button>
            <button
              type="submit"
              value="email"
              className="flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold border border-card-line text-body hover:border-brand-ink hover:text-ink transition-colors"
            >
              <Mail size={16} /> Send by Email
            </button>
          </div>

          <p role="status" className="min-h-5 font-medium text-green-700 dark:text-green-400">
            {openedIn && `Your message is ready in ${openedIn}. Press send there to finish.`}
          </p>
        </motion.form>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 space-y-6"
        >
          <div className="card p-6">
            <h2 className="font-black mb-4 text-ink">Let's Connect</h2>
            <ul className="space-y-2.5">
              {socials.map(({ name, handle, href, icon: Icon, color }) => (
                <li key={name}>
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 p-2.5 rounded-2xl border border-card-line hover:border-brand-ink transition-colors"
                  >
                    <span className="w-9 h-9 shrink-0 rounded-xl flex items-center justify-center" style={{ background: `${color}22`, color }}>
                      <Icon size={18} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-bold text-ink">{name}</span>
                      <span className="block text-xs truncate text-muted">{handle}</span>
                    </span>
                    <ArrowUpRight size={15} className="text-muted group-hover:text-brand-ink" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="card p-6">
            <h2 className="font-black mb-4 text-ink">Quick Info</h2>
            <ul className="space-y-3 text-sm text-body">
              {info.map(({ icon: Icon, text, href }) => (
                <li key={text} className="flex items-center gap-3">
                  <Icon size={15} className="shrink-0 text-brand-ink" />
                  {href ? <a href={href} className="break-all hover:text-ink hover:underline">{text}</a> : text}
                </li>
              ))}
              <li className="flex items-center gap-3 font-bold text-green-700 dark:text-green-400">
                <span className="w-2 h-2 mx-1 rounded-full bg-green-500 animate-pulse" /> {profile.status}
              </li>
            </ul>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default ContactPage;
