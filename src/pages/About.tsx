import { person_name, company_name } from "../Genaral/secrete";

export default function About() {
  return (
    <section className="relative bg-gradient-to-b from-stone-950 via-neutral-900 to-stone-950 py-24 px-6 overflow-hidden">
      {/* Background glows */}
      <div className="absolute top-10 left-10 w-64 h-64 bg-emerald-900/15 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-stone-800/20 rounded-full blur-3xl"></div>

      <div className="relative max-w-4xl mx-auto">
        {/* Eyebrow */}
        <p className="text-center text-emerald-400 font-serif text-xs tracking-[0.3em] uppercase mb-3">
          Who We Are
        </p>

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-center text-stone-100 tracking-widest uppercase">
          About Us
        </h2>

        {/* Divider */}
        <div className="w-16 h-[1px] bg-emerald-500 mx-auto my-6"></div>

        {/* Card */}
        <div className="bg-stone-900 border border-emerald-800/30 rounded-2xl shadow-xl shadow-black/30 p-10 md:p-14">
          {/* Top accent line */}
          <div className="w-8 h-[2px] bg-emerald-500 mb-8"></div>

          <p className="text-stone-400 text-base md:text-lg leading-relaxed font-light tracking-wide">
            <span className="text-emerald-400 font-medium">{person_name}</span>{" "}
            is a professional consultant associated with{" "}
            <span className="text-stone-200 font-medium">{company_name}</span>.
            With years of experience in advisory and discussion-based sessions,
            he provides structured consultation focused on clarity, reflection,
            and informed decision-making.
          </p>

          {/* Inner divider */}
          <div className="w-full h-[1px] bg-emerald-800/30 my-8"></div>

          <p className="text-stone-400 text-base md:text-lg leading-relaxed font-light tracking-wide">
            Services are designed to offer thoughtful perspectives on personal,
            relationship, career, and family matters through confidential
            discussions. Sessions may be conducted in person or through remote
            consultation channels.
          </p>

          {/* Inner divider */}
          <div className="w-full h-[1px] bg-emerald-800/30 my-8"></div>

          <p className="text-stone-400 text-base md:text-lg leading-relaxed font-light tracking-wide">
            Known for a professional and client-focused approach,{" "}
            <span className="text-emerald-400 font-medium">{person_name}</span>{" "}
            emphasizes respectful communication and practical guidance tailored
            to each individual's circumstances.
          </p>

          {/* Inner divider */}
          <div className="w-full h-[1px] bg-emerald-800/30 my-8"></div>

          <p className="text-stone-400 text-base md:text-lg leading-relaxed font-light tracking-wide">
            Our goal is to provide supportive consultation in a responsible and
            professional environment.
          </p>

          {/* Bottom tagline */}
          <p className="mt-10 text-emerald-500 font-serif tracking-widest text-sm uppercase border-t border-emerald-800/30 pt-6">
            Confidential · Professional · Client-Focused
          </p>
        </div>
      </div>
    </section>
  );
}
