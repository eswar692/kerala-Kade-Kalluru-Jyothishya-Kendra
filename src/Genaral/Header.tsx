import { MenuIcon, MessageCircle, Phone, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { company_name, phone_number, whatsapp_number } from "./secrete";

const Header = () => {
  return (
    <header className="w-full bg-gradient-to-r from-stone-950 via-neutral-900 to-stone-950 border-b border-emerald-800/40 shadow-lg shadow-black/30">
      <div className="w-full md:w-[90%] mx-auto">
        <Logo />
      </div>
    </header>
  );
};

export default Header;

/* ================= LOGO SECTION ================= */

const Logo = () => (
  <div className="w-full px-4 py-4 md:px-10 md:py-6">
    <div className="flex items-center justify-between">
      {/* Logo + Info */}
      <div className="flex items-start gap-4 md:gap-6">
        {/* Logo Image */}
        <div
          className="w-14 h-14 md:w-20 md:h-20 rounded-xl overflow-hidden 
          border-2 border-emerald-500/60 shadow-lg shadow-emerald-900/40"
        >
          <img
            src="https://i.pinimg.com/736x/00/a3/73/00a373f84f5bb7778ab002feff728718.jpg"
            alt="Company Logo"
            className="w-full h-full object-cover hover:scale-110 transition duration-500"
          />
        </div>

        {/* Text */}
        <div className="flex flex-col">
          <h1
            className="font-serif font-bold text-xl md:text-3xl 
            text-stone-100 tracking-widest uppercase"
          >
            {company_name}
          </h1>

          <p className="text-xs md:text-sm text-emerald-400 italic font-serif tracking-wider mt-0.5">
            Trusted Guidance Services
          </p>

          {/* <p className="text-xs md:text-sm text-stone-400 mt-2 leading-relaxed max-w-[360px] font-light tracking-wide">
            No. 34, 7th Cross, Vijay Nagar
            <br />
            Bilekahalli, Bengaluru – 560076
            <br />
            Karnataka, India
            <br />
            <span className="text-emerald-400 font-medium">
              📞 {phone_number}
            </span>
          </p> */}
        </div>
      </div>

      {/* Menu */}
      <Menu />
    </div>
  </div>
);

/* ================= MENU ================= */

const Menu = () => {
  const [open, setOpen] = useState(false);

  return (
    <div>
      {/* Desktop Menu */}
      <ul className="hidden lg:flex gap-8 font-serif font-medium text-stone-300 text-base tracking-widest uppercase">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/services">Services</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </ul>

      {/* Mobile Menu Button */}
      <button
        className="lg:hidden p-2 border border-emerald-700/50 rounded-lg bg-emerald-900/40 hover:bg-emerald-800/50 transition duration-300"
        onClick={() => setOpen(!open)}
      >
        <MenuIcon className="w-6 h-6 text-emerald-300" strokeWidth={2} />
      </button>

      {open && <MobileMenu setOpen={setOpen} />}
    </div>
  );
};

/* ================= NAV LINK ================= */

const NavLink = ({
  to,
  children,
}: {
  to: string;
  children: React.ReactNode;
}) => (
  <Link to={to} className="relative group cursor-pointer">
    <span className="transition-colors duration-300 group-hover:text-emerald-400">
      {children}
    </span>
    <span className="absolute left-0 -bottom-1 w-0 h-[1px] bg-emerald-400 transition-all duration-300 group-hover:w-full"></span>
  </Link>
);

/* ================= MOBILE MENU ================= */

const MobileMenu = ({ setOpen }: { setOpen: (open: boolean) => void }) => {
  return (
    <div
      className="fixed inset-0 z-[9999]
      bg-gradient-to-b from-stone-950 via-neutral-900 to-stone-950
      px-6 py-8 flex flex-col"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-emerald-800/30 pb-4">
        <h1 className="text-2xl font-serif font-bold text-stone-100 tracking-widest uppercase">
          {company_name}
        </h1>

        <button
          onClick={() => setOpen(false)}
          className="p-2 rounded-full border border-emerald-700/50 bg-emerald-900/30 hover:bg-emerald-800/50 transition"
        >
          <X className="w-6 h-6 text-emerald-300" />
        </button>
      </div>

      {/* Navigation Links */}
      <ul className="flex flex-col gap-2 mt-8 text-stone-300 font-serif tracking-widest uppercase">
        {[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
          { name: "Services", path: "/services" },
          { name: "Contact", path: "/contact" },
        ].map((item) => (
          <Link
            key={item.name}
            to={item.path}
            onClick={() => setOpen(false)}
            className="py-3 px-4 rounded-xl border border-transparent hover:border-emerald-800/40 hover:bg-emerald-900/20 hover:text-emerald-400 transition text-lg"
          >
            {item.name}
          </Link>
        ))}
      </ul>

      {/* CTA Section */}
      <div className="mt-auto space-y-4 pt-8 border-t border-emerald-800/30">
        {/* Call Button */}
        <a
          href={`tel:${phone_number}`}
          className="flex items-center justify-center gap-2 w-full
          bg-emerald-700 text-stone-100 py-3 rounded-full font-serif font-semibold tracking-widest uppercase text-sm
          hover:bg-emerald-600 transition shadow-lg shadow-emerald-900/40"
        >
          <Phone size={16} />
          Contact Us
        </a>

        {/* WhatsApp Button */}
        <a
          href={`https://wa.me/${whatsapp_number}?text=Hello,%20I%20would%20like%20to%20know%20more%20about%20your%20services.`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full
          border border-emerald-700/60 text-emerald-400 py-3 rounded-full font-serif font-semibold tracking-widest uppercase text-sm
          hover:bg-emerald-900/30 transition"
        >
          <MessageCircle size={16} />
          WhatsApp
        </a>
      </div>
    </div>
  );
};
