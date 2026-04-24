"use client";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Quote } from "lucide-react";
import { person_name } from "./secrete";

const testimonials = [
  {
    name: "Arjun Verma",
    location: "Mumbai",
    image: "https://astrologerdeepaksharma.in/images/client-2.png",
    text: `${person_name} provided helpful consultation during an important phase of my business. The discussion gave me clarity and confidence to move forward.`,
  },
  {
    name: "Mala Kapoor",
    location: "Goa",
    image: "https://astrologerdeepaksharma.in/images/client-1.png",
    text: `I appreciate the professional approach and supportive guidance offered by ${person_name}. The session helped me reflect and think more clearly.`,
  },
  {
    name: "Pratha Kumari",
    location: "Delhi",
    image: "https://astrologerdeepaksharma.in/images/client-2.png",
    text: `The consultation experience was respectful and confidential. I found the discussion constructive and valuable for my personal decisions.`,
  },
];

export default function Testimonials() {
  const [emblaRef] = useEmblaCarousel(
    { loop: true, align: "start", dragFree: true },
    [Autoplay({ delay: 3500 })],
  );

  return (
    <section className="relative bg-gradient-to-br from-stone-950 via-neutral-900 to-stone-950 py-20 px-6 overflow-hidden border-t border-emerald-800/30">
      {/* Subtle texture */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-5"></div>

      {/* Background glows */}
      <div className="absolute top-10 left-10 w-64 h-64 bg-emerald-900/15 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-stone-800/20 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto text-center">
        {/* Eyebrow */}
        <p className="text-emerald-400 font-serif text-xs tracking-[0.3em] uppercase mb-3">
          Client Experiences
        </p>

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-stone-100 tracking-widest uppercase">
          What Our Clients Say
        </h2>

        {/* Divider */}
        <div className="w-16 h-[1px] bg-emerald-500 mx-auto my-5"></div>

        <p className="text-stone-400 font-light tracking-wide text-base max-w-2xl mx-auto">
          Experiences shared by individuals who attended consultation sessions
          with{" "}
          <span className="text-emerald-400 font-medium">{person_name}</span>.
        </p>

        {/* Carousel */}
        <div className="mt-16 overflow-hidden relative" ref={emblaRef}>
          <div className="flex gap-6">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="flex-[0_0_100%] sm:flex-[0_0_50%] md:flex-[0_0_33%]"
              >
                <div
                  className="relative group bg-stone-900 border border-emerald-800/30
                  rounded-2xl shadow-lg shadow-black/30 p-8
                  hover:border-emerald-600/50 hover:shadow-emerald-900/20
                  transition-all duration-500 h-full flex flex-col items-center"
                >
                  {/* Avatar */}
                  <div
                    className="relative w-20 h-20 mb-5 rounded-full overflow-hidden
                    border-2 border-emerald-600/50 shadow-md shadow-emerald-900/30"
                  >
                    <img
                      src={t.image}
                      alt={t.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>

                  {/* Name & Location */}
                  <h3 className="font-serif font-bold text-stone-100 tracking-widest uppercase text-base">
                    {t.name}
                  </h3>
                  <span className="text-xs text-emerald-500 tracking-widest uppercase font-light mt-1">
                    {t.location}
                  </span>

                  {/* Hairline divider */}
                  <div className="w-8 h-[1px] bg-emerald-700/50 my-4"></div>

                  {/* Testimonial text */}
                  <p className="text-stone-400 font-light tracking-wide leading-relaxed text-sm text-center italic">
                    "{t.text}"
                  </p>

                  {/* Quote icon */}
                  <Quote
                    className="absolute top-5 right-5 w-6 h-6 text-emerald-800/60
                    group-hover:text-emerald-600/60 transition-colors duration-300"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Compliance Note */}
        <p className="mt-10 text-xs text-stone-600 font-light tracking-wide max-w-3xl mx-auto">
          Testimonials reflect individual experiences. Outcomes may vary based
          on personal circumstances.
        </p>
      </div>
    </section>
  );
}
