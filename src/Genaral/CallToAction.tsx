import { MessagesSquare, PhoneCall } from "lucide-react";
import { motion } from "motion/react";
import { phone_number, whatsapp_number } from "./secrete";

const CallToAction = () => {
  return (
    <div className="w-full fixed bottom-6 left-0 flex gap-3 px-4 z-50 lg:hidden">
      <WhatsappBtn />
      <CallBtn />
    </div>
  );
};

export default CallToAction;

const WhatsappBtn = () => {
  return (
    <motion.a
      href={`https://wa.me/${whatsapp_number}?text=Hello%20Astro%20Honest%20Center`}
      target="_blank"
      rel="noopener noreferrer"
      className="flex-1 flex items-center justify-center gap-2
        border border-emerald-600/60 bg-stone-950/90 backdrop-blur-md
        text-emerald-400 font-serif font-semibold text-xs tracking-widest uppercase
        rounded-2xl shadow-xl shadow-black/40 px-5 py-3
        relative overflow-hidden
        hover:bg-emerald-900/30 transition-colors duration-300"
      animate={{ y: [0, -4, 0] }}
      transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
    >
      {/* Subtle emerald glow */}
      <span className="absolute inset-0 rounded-2xl bg-emerald-500/5 blur-lg"></span>
      <MessagesSquare className="w-4 h-4 relative z-10" />
      <span className="relative z-10">WhatsApp</span>
    </motion.a>
  );
};

const CallBtn = () => {
  return (
    <motion.a
      href={`tel:${phone_number}`}
      target="_blank"
      rel="noopener noreferrer"
      className="flex-1 flex items-center justify-center gap-2
        bg-emerald-700 hover:bg-emerald-600
        text-stone-100 font-serif font-semibold text-xs tracking-widest uppercase
        rounded-2xl shadow-xl shadow-emerald-900/50 px-5 py-3
        relative overflow-hidden transition-colors duration-300"
      animate={{ y: [0, -4, 0] }}
      transition={{
        repeat: Infinity,
        duration: 2,
        ease: "easeInOut",
        delay: 0.3,
      }}
    >
      {/* Subtle inner glow */}
      <span className="absolute inset-0 rounded-2xl bg-emerald-400/10 blur-md"></span>
      <PhoneCall className="w-4 h-4 relative z-10" />
      <span className="relative z-10">Call Now</span>
    </motion.a>
  );
};
