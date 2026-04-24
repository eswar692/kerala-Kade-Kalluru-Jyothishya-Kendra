import { Phone, MessageCircle } from "lucide-react";
import { phone_number, whatsapp_number } from "../Genaral/secrete";

const services = [
  {
    name: "Relationship Consultation",
    desc: "Professional discussion sessions focused on improving communication and understanding in personal relationships.",
    img: "https://i.pinimg.com/1200x/3f/f5/89/3ff5895bca8970847577656ffe788eff.jpg",
  },
  {
    name: "Marriage Consultation",
    desc: "Confidential advisory sessions designed to support couples in constructive dialogue and mutual understanding.",
    img: "https://i.pinimg.com/736x/fa/ee/46/faee46287149c9a2470c20d26318fee1.jpg",
  },
  {
    name: "Legal Consultation Support",
    desc: "Guidance-oriented sessions to discuss planning, documentation awareness, and structured decision-making.",
    img: "https://i.pinimg.com/1200x/fb/4e/36/fb4e36b171a92fb4d391f3bc6a90e8a5.jpg",
  },
  {
    name: "Financial Advisory Discussion",
    desc: "Consultation sessions focused on clarity in financial planning and thoughtful evaluation of options.",
    img: "https://i.pinimg.com/736x/53/3a/25/533a25d0fd940cc5fc8b5fdaf457b14a.jpg",
  },
  {
    name: "Education Guidance",
    desc: "Structured sessions for discussing academic direction, focus strategies, and personal development goals.",
    img: "https://i.pinimg.com/736x/7f/8a/60/7f8a6099a523cc79342eaee0a29e92f8.jpg",
  },
  {
    name: "Career Consultation",
    desc: "Advisory discussions to help evaluate opportunities and support informed professional decisions.",
    img: "https://i.pinimg.com/736x/2d/21/ff/2d21ff0997bd7bdfb46491c3d13798c3.jpg",
  },
  {
    name: "Personal Advisory Session",
    desc: "Confidential consultation focused on reflection, planning, and responsible decision-making.",
    img: "https://i.pinimg.com/1200x/40/6d/94/406d941b9978384bd9008b1f81c613a3.jpg",
  },
];

export default function Services() {
  return (
    <div className="relative bg-gradient-to-br from-stone-950 via-neutral-900 to-stone-950 py-24 px-6 overflow-hidden">
      {/* Background glows */}
      <div className="absolute top-10 -left-16 w-72 h-72 bg-emerald-900/15 rounded-full blur-[100px] z-0"></div>
      <div className="absolute bottom-20 right-0 w-96 h-96 bg-stone-800/20 rounded-full blur-[120px] z-0"></div>

      {/* Heading */}
      <div className="text-center max-w-3xl mx-auto mb-20 relative z-10">
        {/* Eyebrow */}
        <p className="text-emerald-400 font-serif text-xs tracking-[0.3em] uppercase mb-3">
          What We Offer
        </p>

        <h2 className="text-4xl md:text-5xl font-serif font-bold text-stone-100 tracking-widest uppercase">
          Our Consultation Services
        </h2>

        {/* Divider */}
        <div className="w-16 h-[1px] bg-emerald-500 mx-auto my-5"></div>

        <p className="text-stone-400 font-light tracking-wide text-base md:text-lg leading-relaxed">
          Professional consultation sessions designed to provide clarity,
          structured discussion, and thoughtful guidance.
        </p>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
        {services.map((service, idx) => (
          <div
            key={idx}
            className="group relative bg-stone-900 border border-emerald-800/30
            rounded-2xl shadow-lg shadow-black/30 overflow-hidden
            hover:border-emerald-600/50 hover:shadow-emerald-900/20
            transition-all duration-300"
          >
            {/* Image */}
            <div className="relative h-60 overflow-hidden">
              <img
                src={service.img}
                alt={service.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/20 to-transparent"></div>
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col">
              {/* Top accent */}
              <div className="w-6 h-[1px] bg-emerald-500 mb-4"></div>

              <h3 className="font-serif font-bold text-stone-100 tracking-widest uppercase text-base mb-3">
                {service.name}
              </h3>
              <p className="text-stone-400 font-light tracking-wide text-sm leading-relaxed flex-grow">
                {service.desc}
              </p>

              {/* Divider */}
              <div className="w-full h-[1px] bg-emerald-800/30 my-5"></div>

              {/* Buttons */}
              <div className="flex gap-3">
                <a href={`tel:${phone_number}`} className="flex-1">
                  <button
                    className="w-full flex items-center justify-center gap-2
                    bg-emerald-700 hover:bg-emerald-600
                    text-stone-100 font-serif text-xs tracking-widest uppercase
                    px-4 py-2.5 rounded-full shadow-md shadow-emerald-900/30
                    transition-colors duration-300"
                  >
                    <Phone size={14} /> Contact
                  </button>
                </a>

                <a
                  href={`https://wa.me/${whatsapp_number}?text=Hello,%20I%20would%20like%20to%20book%20a%20consultation%20session.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1"
                >
                  <button
                    className="w-full flex items-center justify-center gap-2
                    border border-emerald-700/50 text-emerald-400
                    font-serif text-xs tracking-widest uppercase
                    px-4 py-2.5 rounded-full
                    hover:bg-emerald-900/20 transition-colors duration-300"
                  >
                    <MessageCircle size={14} /> WhatsApp
                  </button>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
