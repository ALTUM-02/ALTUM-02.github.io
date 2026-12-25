import { FaGithub, FaLinkedin, FaEnvelope, FaWhatsapp } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { contact } from "../data/portfolio";

const socials = [
  { name: "GitHub", href: "https://github.com/ALTUM-02", icon: FaGithub },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/martingeorge", icon: FaLinkedin },
  { name: "Instagram", href: "https://instagram.com/martin_jesus02", icon: FaInstagram },
  { name: "WhatsApp", href: "https://wa.link/9h51ym", icon: FaWhatsapp },
  { name: "Email", href: `mailto:${contact.email}`, icon: FaEnvelope },
];

function Socials() {
  return (
    <div className="flex flex-wrap justify-center gap-4 mt-10">
      {socials.map(({ name, href, icon: Icon }) => (
        <a
          key={name}
          href={href}
          aria-label={name}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel="noopener noreferrer"
          className="p-4 rounded-xl border border-slate-700 hover:border-sky-400 hover:text-sky-400 transition"
        >
          <Icon />
        </a>
      ))}
    </div>
  );
}

export default Socials;
