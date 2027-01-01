import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Send, X } from "lucide-react";
import { answer, suggestions, type Reply } from "../data/assistant";
import { profile } from "../data/portfolio";

type Message = Reply & { from: "visitor" | "site" };

const greeting: Message = {
  from: "site",
  text: `Hi! Ask about ${profile.firstName}'s projects, skills or contact details. These are ready-made answers, not a live chat.`,
};

// The chat button in the corner.
function Assistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([greeting]);
  const [question, setQuestion] = useState("");
  const list = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight });
  }, [messages, open]);

  const close = () => {
    setOpen(false);
    toggle.current?.focus();
  };

  const ask = (text: string) => {
    setMessages((current) => [...current, { from: "visitor", text }, { from: "site", ...answer(text) }]);
    setQuestion("");
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (question.trim()) ask(question.trim());
  };

  return (
    <>
      <button
        ref={toggle}
        type="button"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close questions" : `Ask about ${profile.firstName}`}
        aria-expanded={open}
        className="fixed bottom-10 right-4 sm:right-6 z-50 p-4 rounded-full text-white bg-linear-to-br from-brand to-[#b54c00] shadow-xl shadow-brand/40 hover:scale-110 transition-transform"
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label={`Questions about ${profile.firstName}`}
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.9 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onKeyDown={(event) => event.key === "Escape" && close()}
            className="fixed bottom-28 inset-x-4 sm:left-auto sm:right-6 sm:w-96 h-[min(500px,calc(100svh-12rem))] z-50 flex flex-col overflow-hidden rounded-2xl bg-page border border-card-line shadow-2xl"
          >
            <h2 className="px-4 py-3.5 font-bold text-white bg-linear-to-r from-brand to-[#b54c00]">
              Ask about {profile.firstName}
            </h2>

            <div ref={list} role="log" className="flex-1 overflow-y-auto p-4 space-y-3 text-sm">
              {messages.map(({ from, text, link }, index) => (
                <div
                  key={index}
                  className={`w-fit max-w-[85%] p-3 rounded-2xl whitespace-pre-line break-words ${
                    from === "visitor" ? "ml-auto rounded-br-none bg-brand text-white" : "rounded-bl-none bg-chip text-body"
                  }`}
                >
                  {text}
                  {link && (
                    <Link to={link.to} onClick={() => setOpen(false)} className="block mt-2 font-bold text-brand-ink hover:underline">
                      {link.label} →
                    </Link>
                  )}
                </div>
              ))}

              {messages.length === 1 && (
                <div className="flex flex-wrap gap-2">
                  {suggestions.map((text) => (
                    <button
                      key={text}
                      type="button"
                      onClick={() => ask(text)}
                      className="px-3 py-1.5 rounded-full text-xs font-semibold border border-brand/40 text-brand-ink hover:bg-brand/15 transition-colors"
                    >
                      {text}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <form onSubmit={onSubmit} className="flex gap-2 p-3 border-t border-card-line">
              <input
                autoFocus
                value={question}
                onChange={(event) => setQuestion(event.target.value)}
                aria-label="Your question"
                placeholder="Type a question"
                className="flex-1 min-w-0 px-4 py-2 rounded-xl text-base sm:text-sm bg-chip text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand"
              />
              <button type="submit" aria-label="Send" disabled={!question.trim()} className="p-2.5 rounded-xl text-white bg-brand disabled:opacity-40">
                <Send size={18} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Assistant;
