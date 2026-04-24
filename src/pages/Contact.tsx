import { Mail, Phone } from "lucide-react";
import Form from "../Genaral/Form";
import {
  phone_number,
  whatsapp_number,
  company_name,
} from "../Genaral/secrete";

export default function Contact() {
  return (
    <div className="relative bg-gradient-to-br from-stone-950 via-neutral-900 to-stone-950 min-h-screen py-24 px-6 overflow-hidden">
      {/* Background glows */}
      <div className="absolute top-[-100px] left-[-80px] w-[300px] h-[300px] bg-emerald-900/15 blur-[100px] rounded-full z-0" />
      <div className="absolute bottom-[-100px] right-[-80px] w-[400px] h-[400px] bg-stone-800/20 blur-[120px] rounded-full z-0" />

      {/* Heading */}
      <div className="text-center max-w-3xl mx-auto mb-20 relative z-10">
        <p className="text-emerald-400 font-serif text-xs tracking-[0.3em] uppercase mb-3">
          Get In Touch
        </p>
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-stone-100 tracking-widest uppercase">
          Contact {company_name}
        </h2>
        <div className="w-16 h-[1px] bg-emerald-500 mx-auto my-5"></div>
        <p className="text-stone-400 font-light tracking-wide text-base leading-relaxed">
          Reach out via WhatsApp or Phone, or fill out the form below to book a
          professional consultation session.
        </p>
      </div>

      {/* Grid: Contact Info & Form */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 relative z-10">
        {/* Contact Info Panel */}
        <div className="bg-stone-900 border border-emerald-800/30 rounded-2xl shadow-xl shadow-black/30 p-10">
          {/* Top accent */}
          <div className="w-8 h-[2px] bg-emerald-500 mb-6"></div>

          <h3 className="font-serif font-bold text-stone-100 tracking-widest uppercase text-xl mb-6">
            Get in Touch
          </h3>

          <p className="text-stone-400 font-light tracking-wide text-base leading-relaxed mb-6">
            Consultation sessions are available for discussions related to
            relationships, career planning, family matters, and personal
            decision-making.
          </p>

          <div className="w-full h-[1px] bg-emerald-800/30 mb-6"></div>

          <p className="text-sm leading-relaxed text-stone-400 font-light tracking-wide">
            No 34, 7th Cross, Vijay Nagar, 98/3 DC Road,
            <br />
            Kutti Yappa Garden, Bilekahalli,
            <br />
            Bengaluru (Urban) – 560076, Karnataka
            <br />
            <span className="text-emerald-400 font-medium mt-2 inline-block">
              Phone: {phone_number}
            </span>
          </p>

          <div className="w-full h-[1px] bg-emerald-800/30 my-6"></div>

          <div className="space-y-4 text-sm">
            <p className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-emerald-900/50 border border-emerald-700/50 flex items-center justify-center flex-shrink-0">
                <Mail className="w-4 h-4 text-emerald-400" />
              </span>
              <span className="text-stone-400 font-light tracking-wide">
                <span className="text-stone-200 font-medium">WhatsApp: </span>
                {whatsapp_number}
              </span>
            </p>

            <p className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-emerald-900/50 border border-emerald-700/50 flex items-center justify-center flex-shrink-0">
                <Phone className="w-4 h-4 text-emerald-400" />
              </span>
              <span className="text-stone-400 font-light tracking-wide">
                <span className="text-stone-200 font-medium">Phone: </span>
                {phone_number}
              </span>
            </p>
          </div>

          {/* Bottom tagline */}
          <p className="mt-8 text-emerald-500 font-serif tracking-widest text-xs uppercase border-t border-emerald-800/30 pt-5">
            Confidential · Professional · Client-Focused
          </p>
        </div>

        {/* Form Panel */}
        <div className="bg-stone-900 border border-emerald-800/30 rounded-2xl shadow-xl shadow-black/30 p-10">
          <div className="w-8 h-[2px] bg-emerald-500 mb-6"></div>
          <h3 className="font-serif font-bold text-stone-100 tracking-widest uppercase text-xl text-center mb-6">
            Book a Consultation
          </h3>
          <div className="w-full h-[1px] bg-emerald-800/30 mb-8"></div>
          <Form />
        </div>
      </div>

      {/* Consultation Approach Section */}
      <div className="mt-24 max-w-4xl mx-auto relative z-10">
        <div className="bg-stone-900 border border-emerald-800/30 rounded-2xl shadow-xl shadow-black/30 p-10 text-center">
          <div className="w-8 h-[2px] bg-emerald-500 mx-auto mb-6"></div>

          <p className="text-emerald-400 font-serif text-xs tracking-[0.3em] uppercase mb-3">
            How We Work
          </p>
          <h3 className="text-3xl md:text-4xl font-serif font-bold text-stone-100 tracking-widest uppercase">
            Our Consultation Approach
          </h3>
          <div className="w-12 h-[1px] bg-emerald-700/50 mx-auto my-5"></div>
          <p className="text-stone-400 font-light tracking-wide text-base leading-relaxed">
            We provide structured discussion-based sessions focused on clarity,
            reflection, and informed decision-making. All sessions are conducted
            with professionalism and confidentiality.
          </p>
          <p className="mt-8 text-emerald-500 font-serif tracking-widest text-xs uppercase border-t border-emerald-800/30 pt-5">
            Confidential · Professional · Client-Focused
          </p>
        </div>
      </div>
    </div>
  );
}
