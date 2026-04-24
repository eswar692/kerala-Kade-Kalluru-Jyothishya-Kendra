import { phone_number, whatsapp_number, company_name } from "./secrete";
import { Phone, MessageCircle } from "lucide-react";

const ImageView = () => {
  return (
    <div className="relative w-full h-[450px] overflow-hidden mb-2">
      {/* Image Background */}
      <img
        src="https://i.pinimg.com/736x/b6/60/33/b66033ad954c9e1efbe66fe079e4ab75.jpg"
        alt="Guidance and Consultation Banner"
        className="w-full h-full object-cover scale-105 hover:scale-100 transition-transform duration-[2000ms]"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-stone-950/70"></div>

      {/* Subtle emerald glow bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-emerald-950/40 to-transparent"></div>

      {/* Decorative top border line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/60 to-transparent"></div>

      {/* Text & Buttons Overlay */}
      <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-6 z-10">
        {/* Eyebrow label */}
        <p className="text-emerald-400 font-serif text-xs md:text-sm tracking-[0.3em] uppercase mb-3">
          Trusted Guidance Services
        </p>

        <h1 className="text-3xl md:text-5xl font-serif font-bold text-stone-100 drop-shadow-lg tracking-widest uppercase">
          {company_name}
        </h1>

        {/* Divider */}
        <div className="w-12 h-[1px] bg-emerald-500 my-5"></div>

        <p className="text-stone-300 text-sm md:text-base font-light tracking-wide leading-relaxed max-w-xs md:max-w-lg">
          Professional personal consultation and supportive guidance services
          designed to help you make informed decisions with clarity and
          confidence.
        </p>

        <div className="mt-8 flex gap-4">
          {/* Call Button */}
          <a
            href={`tel:${phone_number}`}
            className="flex items-center gap-2 bg-emerald-700 hover:bg-emerald-600
            text-stone-100 px-6 py-3 rounded-full font-serif font-semibold
            text-sm tracking-widest uppercase shadow-lg shadow-emerald-900/50
            transition-colors duration-300"
          >
            <Phone size={16} />
            Contact Us
          </a>

          {/* WhatsApp Button */}
          <a
            href={`https://wa.me/${whatsapp_number}?text=Hello,%20I%20would%20like%20to%20know%20more%20about%20your%20consultation%20services.`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 border border-emerald-600/60
            text-emerald-400 px-6 py-3 rounded-full font-serif font-semibold
            text-sm tracking-widest uppercase backdrop-blur-sm
            hover:bg-emerald-900/30 transition-colors duration-300"
          >
            <MessageCircle size={16} />
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};

export default ImageView;
