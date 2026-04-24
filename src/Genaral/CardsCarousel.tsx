"use client";
import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import { Phone, MessageCircle } from "lucide-react";
import { phone_number, whatsapp_number } from "./secrete";

const cards = [
  {
    title: "Relationship Consultation",
    desc: "Professional guidance to help you navigate relationship challenges with clarity, understanding, and practical advice for better communication.",
    img: "https://i.pinimg.com/736x/9e/62/89/9e6289902fb93c22b7245c4a72ab355d.jpg",
  },
  {
    title: "Personal Guidance Session",
    desc: "Confidential one-on-one consultation focused on life decisions, career direction, and personal growth through structured advisory support.",
    img: "https://i.pinimg.com/736x/d1/7b/6e/d17b6e6bbe4cb76812aea53029b0182d.jpg",
  },
  {
    title: "Business Consultation",
    desc: "Advisory sessions designed to discuss planning, decision-making strategies, and structured approaches to professional development.",
    img: "https://i.pinimg.com/736x/84/dd/e6/84dde6e4a1641f19a2f53577ec4b9f4c.jpg",
  },
  {
    title: "Marriage Consultation",
    desc: "Supportive consultation focused on communication, understanding perspectives, and improving relationship harmony.",
    img: "https://i.pinimg.com/736x/9e/62/89/9e6289902fb93c22b7245c4a72ab355d.jpg",
  },
  {
    title: "Career Guidance",
    desc: "Structured advisory sessions to help you evaluate opportunities, clarify goals, and make informed career decisions.",
    img: "https://i.pinimg.com/736x/d1/7b/6e/d17b6e6bbe4cb76812aea53029b0182d.jpg",
  },
  {
    title: "Life Advisory Services",
    desc: "Confidential consultation sessions offering practical guidance to support thoughtful decision-making and long-term planning.",
    img: "https://i.pinimg.com/736x/84/dd/e6/84dde6e4a1641f19a2f53577ec4b9f4c.jpg",
  },
];

const CardCarousel = () => {
  const [emblaRef] = useEmblaCarousel(
    { loop: true, align: "start", skipSnaps: false },
    [Autoplay({ delay: 4000, stopOnInteraction: false })],
  );

  return (
    <section className="relative w-full max-w-7xl mx-auto py-16 px-4 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 w-32 h-32 bg-emerald-900/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-16 right-16 w-40 h-40 bg-stone-700/20 rounded-full blur-3xl"></div>
      </div>

      {/* Embla Carousel */}
      <div className="relative" ref={emblaRef}>
        <div className="flex gap-6">
          {cards.map((card, i) => (
            <div
              key={i}
              className="flex-[0_0_100%] sm:flex-[0_0_50%] md:flex-[0_0_33%]"
            >
              <div
                className="relative group bg-stone-900 border border-emerald-800/30
                rounded-2xl shadow-xl shadow-black/30 p-8 flex flex-col items-center text-center
                hover:border-emerald-600/50 hover:shadow-emerald-900/20
                transition-all duration-500"
              >
                {/* Card Image */}
                <div
                  className="absolute -top-10 w-24 h-24 rounded-full
                  border-2 border-emerald-600/50 shadow-lg shadow-emerald-900/30
                  overflow-hidden z-20"
                >
                  <img
                    src={card.img}
                    alt={card.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                {/* Decorative hairline under image */}
                <div className="mt-16 w-8 h-[1px] bg-emerald-500/60 mb-4 z-30"></div>

                {/* Text */}
                <div className="z-30">
                  <h3 className="text-lg font-serif font-bold text-stone-100 mb-3 tracking-widest uppercase">
                    {card.title}
                  </h3>
                  <p className="text-stone-400 text-sm leading-relaxed font-light tracking-wide">
                    {card.desc}
                  </p>
                </div>

                {/* Buttons */}
                <div className="mt-6 flex gap-3 z-30">
                  <a
                    href={`tel:${phone_number}`}
                    className="flex items-center gap-2 bg-emerald-700 hover:bg-emerald-600
                    text-stone-100 px-5 py-2 rounded-full
                    font-serif text-xs tracking-widest uppercase
                    shadow-md shadow-emerald-900/40 transition-colors duration-300"
                  >
                    <Phone size={14} /> Contact
                  </a>
                  <a
                    href={`https://wa.me/${whatsapp_number}?text=Hello,%20I%20would%20like%20to%20know%20more%20about%20your%20consultation%20services.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 border border-emerald-700/50
                    text-emerald-400 px-5 py-2 rounded-full
                    font-serif text-xs tracking-widest uppercase
                    hover:bg-emerald-900/20 transition-colors duration-300"
                  >
                    <MessageCircle size={14} /> WhatsApp
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CardCarousel;
