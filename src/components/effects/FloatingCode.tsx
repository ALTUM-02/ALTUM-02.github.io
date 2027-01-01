import { motion } from "framer-motion";

const snippets = [
  { lang: "py", color: "#4b8bbe", code: 'path("api/projects/", ProjectList.as_view())', left: "4%", top: "18%" },
  { lang: "tsx", color: "#61dafb", code: "const [query, setQuery] = useState(\"\")", left: "70%", top: "26%" },
  { lang: "py", color: "#4b8bbe", code: "class Order(models.Model): ...", left: "12%", top: "62%" },
  { lang: "ts", color: "#5b9bd5", code: "type Project = { title: string }", left: "76%", top: "70%" },
  { lang: "sh", color: "#22c55e", code: "python manage.py migrate", left: "42%", top: "84%" },
  { lang: "tsx", color: "#61dafb", code: "<motion.div whileInView={{ opacity: 1 }}>", left: "40%", top: "12%" },
];

function FloatingCode() {
  return (
    <div className="hidden md:block">
      {snippets.map(({ lang, color, code, left, top }, index) => (
        <motion.div
          key={code}
          className="absolute rounded-lg px-3 py-1.5 font-mono text-[10px] whitespace-pre panel"
          style={{ left, top, color }}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.4, 0.4, 0], y: [20, 0, -15, -35] }}
          transition={{ duration: 10, delay: index * 3, repeat: Infinity, repeatDelay: 8, times: [0, 0.15, 0.75, 1] }}
        >
          <span className="block text-[8px] font-bold uppercase tracking-widest opacity-60">.{lang}</span>
          {code}
        </motion.div>
      ))}
    </div>
  );
}

export default FloatingCode;
