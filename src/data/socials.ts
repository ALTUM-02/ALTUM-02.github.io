import { FaEnvelope, FaGithub, FaInstagram, FaLinkedin, FaWhatsapp } from "react-icons/fa6";
import { contact, profile } from "./portfolio";

export const socials = [
  { name: "GitHub", handle: profile.github, href: `https://github.com/${profile.github}`, icon: FaGithub, color: "#8b949e" },
  { name: "LinkedIn", handle: "martingeorge", href: "https://www.linkedin.com/in/martingeorge", icon: FaLinkedin, color: "#2f8fd8" },
  { name: "Instagram", handle: "martin_jesus02", href: "https://instagram.com/martin_jesus02", icon: FaInstagram, color: "#e1306c" },
  { name: "WhatsApp", handle: contact.phone, href: "https://wa.link/9h51ym", icon: FaWhatsapp, color: "#22b858" },
  { name: "Email", handle: contact.email, href: `mailto:${contact.email}`, icon: FaEnvelope, color: "#ea5a4b" },
];
