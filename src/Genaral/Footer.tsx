import { motion } from "framer-motion";
import { ChevronRight, Phone } from "lucide-react";
import useInViewOnce from "./InView";
import {
  company_name,
  person_name,
  phone_number,
  website_url,
} from "./secrete";

export default function Footer() {
  const [ref, inView] = useInViewOnce(0.2);

  const services = [
    "Relationship Consultation",
    "Marriage Consultation",
    "Career Guidance",
    "Business Advisory",
    "Personal Consultation",
  ];

  const whyChoose = [
    "Confidential Discussions",
    "Professional Approach",
    "Client-Focused Sessions",
    "Online & Offline Consultation",
  ];

  return (
    <motion.footer
      className="relative mt-2 w-full overflow-hidden text-stone-100
      bg-gradient-to-br from-stone-950 via-neutral-900 to-stone-950 pt-20
      border-t border-emerald-800/40"
    >
      {/* Background Glows */}
      <div className="absolute -top-24 -left-24 w-[450px] h-[450px] bg-emerald-900 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute top-1/4 -right-32 w-[520px] h-[520px] bg-stone-800 rounded-full blur-3xl opacity-30"></div>
      <div className="absolute bottom-0 left-1/3 w-[420px] h-[420px] bg-emerald-950 rounded-full blur-3xl opacity-25"></div>

      <motion.div
        ref={ref}
        initial={{ y: 40, opacity: 0 }}
        animate={inView ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 0.8 }}
        className="relative max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-5 gap-6"
      >
        {/* ABOUT */}
        <div className="rounded-2xl p-6 bg-stone-900/80 border border-emerald-800/30 shadow-lg shadow-black/20">
          <h2 className="font-serif text-xl font-bold mb-3 tracking-widest uppercase text-stone-100">
            About {company_name}
          </h2>
          <p className="text-sm leading-relaxed text-stone-400 font-light tracking-wide">
            <span className="text-emerald-400 font-medium">{company_name}</span>{" "}
            provides structured consultation and advisory services.{" "}
            <span className="text-emerald-400 font-medium">{person_name}</span>{" "}
            conducts sessions focused on clarity, thoughtful discussion, and
            informed decision-making.
          </p>
        </div>

        {/* CONTACT */}
        <div className="rounded-2xl p-6 bg-stone-900/80 border border-emerald-800/30 shadow-lg shadow-black/20">
          <h2 className="font-serif text-xl font-bold mb-4 tracking-widest uppercase text-stone-100">
            Contact
          </h2>

          <p className="flex items-center gap-2 text-emerald-400 text-sm font-medium">
            <Phone className="w-4 h-4" />
            {phone_number}
          </p>

          <p className="flex items-center gap-2 mt-2 text-emerald-400 text-sm font-medium">
            <Phone className="w-4 h-4" />
            91875 83929
          </p>

          <p className="text-sm mt-4 leading-relaxed text-stone-400 font-light tracking-wide">
            No. 34, 7th Cross, Vijay Nagar
            <br />
            Bilekahalli, Bengaluru – 560076
            <br />
            Karnataka, India
          </p>
        </div>

        {/* SERVICES */}
        <div className="rounded-2xl p-6 bg-stone-900/80 border border-emerald-800/30 shadow-lg shadow-black/20">
          <h2 className="font-serif text-xl font-bold mb-3 tracking-widest uppercase text-stone-100">
            Services
          </h2>
          <ul className="space-y-2 text-sm">
            {services.map((service, i) => (
              <li
                key={i}
                className="flex items-center gap-2 text-stone-400 font-light tracking-wide hover:text-emerald-400 transition-colors duration-200"
              >
                <ChevronRight className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                {service}
              </li>
            ))}
          </ul>
        </div>

        {/* WHY CHOOSE */}
        <div className="rounded-2xl p-6 bg-stone-900/80 border border-emerald-800/30 shadow-lg shadow-black/20">
          <h2 className="font-serif text-xl font-bold mb-3 tracking-widest uppercase text-stone-100">
            Why Choose Us
          </h2>
          <ul className="space-y-2 text-sm">
            {whyChoose.map((item, i) => (
              <li
                key={i}
                className="flex items-center gap-2 text-stone-400 font-light tracking-wide hover:text-emerald-400 transition-colors duration-200"
              >
                <ChevronRight className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* LEGAL */}
        <div className="rounded-2xl p-6 bg-stone-900/80 border border-emerald-800/30 shadow-lg shadow-black/20">
          <h2 className="font-serif text-xl font-bold mb-3 tracking-widest uppercase text-stone-100">
            Legal
          </h2>
          <ul className="space-y-3 text-sm">
            <li>
              <a
                href="/privacy-policy"
                className="text-stone-400 font-light tracking-wide hover:text-emerald-400 transition-colors duration-200"
              >
                Privacy Policy
              </a>
            </li>
            <li>
              <a
                href="/terms"
                className="text-stone-400 font-light tracking-wide hover:text-emerald-400 transition-colors duration-200"
              >
                Terms & Conditions
              </a>
            </li>
          </ul>
        </div>
      </motion.div>

      <CopyRightAndContact />
    </motion.footer>
  );
}

const CopyRightAndContact = () => {
  return (
    <div className="bg-stone-950 border-t border-emerald-800/30 py-5">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
        <div className="text-stone-500 font-light tracking-wide font-serif">
          © {new Date().getFullYear()}{" "}
          <a
            href={website_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-400 font-medium hover:text-emerald-300 transition-colors duration-200"
          >
            {company_name}
          </a>{" "}
          – All Rights Reserved.
        </div>

        {/* Inline Legal Links */}
        <div className="flex gap-6 font-serif tracking-widest uppercase text-xs">
          <a
            href="/privacy-policy"
            className="text-stone-500 hover:text-emerald-400 transition-colors duration-200"
          >
            Privacy Policy
          </a>
          <a
            href="/terms"
            className="text-stone-500 hover:text-emerald-400 transition-colors duration-200"
          >
            Terms
          </a>
        </div>
      </div>
    </div>
  );
};
