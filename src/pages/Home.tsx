import {
  Briefcase,
  Heart,
  Phone,
  Scale,
  Users,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";
import Testimonials from "../Genaral/Testimonial";
import FAQ from "../Genaral/FAQ";
import CardCarousel from "../Genaral/CardsCarousel";
import {
  company_name,
  person_name,
  phone_number,
  whatsapp_number,
} from "../Genaral/secrete";
import ImageView from "../Genaral/VideoView";

const Home = () => {
  return (
    <div className="flex flex-col w-full h-full">
      <ImageView />
      <CardCarousel />
      <Problems />
      <AboutSection />
      <ConsultationServices />
      <ConsultationServicesModern />
      <AllServicesModern />
      <HomeLastDesign />
      <Testimonials />
      <FAQ />
    </div>
  );
};

export default Home;

/* ================= PROBLEMS ================= */
const Problems = () => {
  const services = [
    {
      title: "Relationship Consultation",
      desc: "Professional guidance sessions available via call and WhatsApp consultation.",
      img: "https://i.pinimg.com/736x/4a/c8/aa/4ac8aaa977a4eef9bb1eac0041929380.jpg",
    },
    {
      title: "Marriage Consultation",
      desc: "Confidential advisory sessions focused on communication and understanding.",
      img: "https://i.pinimg.com/1200x/c1/2b/fc/c12bfc17ac4630ade4f0e1e4a1f819e2.jpg",
    },
    {
      title: "Education Guidance",
      desc: "Structured consultation to discuss focus, planning, and academic direction.",
      img: "https://i.pinimg.com/736x/73/49/66/73496669119b34a1dd1ab91ffd626f68.jpg",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto px-4 py-10">
      {services.map((item, index) => (
        <div
          key={index}
          className="bg-stone-900 border border-emerald-800/30 rounded-xl overflow-hidden shadow-lg shadow-black/30 hover:border-emerald-600/50 transition-colors duration-300"
        >
          <img
            src={item.img}
            alt={item.title}
            className="w-full h-56 object-cover"
          />
          <div className="p-5 text-center">
            <h3 className="text-lg font-serif font-bold text-stone-100 tracking-widest uppercase">
              {item.title}
            </h3>
            <p className="text-sm text-stone-400 font-light tracking-wide mt-2">
              {item.desc}
            </p>
            <a
              href={`https://wa.me/${whatsapp_number}?text=Hello,%20I%20would%20like%20to%20know%20more%20about%20your%20consultation%20services.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-4"
            >
              <button className="bg-emerald-700 hover:bg-emerald-600 text-stone-100 px-6 py-2 rounded-full text-sm font-serif tracking-widest uppercase transition-colors duration-300 shadow-md shadow-emerald-900/40">
                WhatsApp
              </button>
            </a>
          </div>
        </div>
      ))}
    </div>
  );
};

/* ================= ABOUT SECTION ================= */
const AboutSection = () => {
  return (
    <section className="relative py-20 px-6 bg-gradient-to-b from-stone-950 via-neutral-900 to-stone-950 overflow-hidden">
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-emerald-900/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-emerald-950/30 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left Side Content */}
        <div className="space-y-6 md:pr-6 text-center md:text-left">
          <button className="border border-emerald-700/50 text-emerald-400 px-6 py-3 rounded-full text-sm font-serif tracking-widest uppercase shadow-md shadow-emerald-900/20 hover:bg-emerald-900/20 transition-colors duration-300">
            About Our Services
          </button>

          <h2 className="text-xl md:text-3xl font-serif font-bold text-stone-100 tracking-widest uppercase">
            {company_name}
          </h2>

          <p className="text-stone-400 leading-relaxed text-lg font-light tracking-wide">
            <span className="text-emerald-400 font-medium">{company_name}</span>{" "}
            offers professional consultation and advisory services designed to
            support individuals in making informed life decisions with clarity
            and confidence.
          </p>

          <p className="text-stone-400 leading-relaxed text-lg font-light tracking-wide">
            Our approach focuses on structured discussion, thoughtful
            perspective, and practical guidance tailored to each client's
            situation. Sessions are conducted with professionalism,
            confidentiality, and respect.
          </p>

          <div className="mt-6 flex flex-wrap gap-4 justify-center md:justify-start">
            <a
              href={`tel:${phone_number}`}
              className="flex items-center gap-2 bg-emerald-700 hover:bg-emerald-600 text-stone-100 px-6 py-3 rounded-full font-serif font-semibold tracking-widest uppercase text-sm shadow-lg shadow-emerald-900/40 transition-colors duration-300"
            >
              Contact Us
            </a>
            <a
              href={`https://wa.me/${whatsapp_number}?text=Hello,%20I%20would%20like%20to%20know%20more%20about%20your%20consultation%20services.`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border border-emerald-700/50 text-emerald-400 px-6 py-3 rounded-full font-serif font-semibold tracking-widest uppercase text-sm hover:bg-emerald-900/20 transition-colors duration-300"
            >
              WhatsApp
            </a>
          </div>
        </div>

        {/* Right Side Image */}
        <div className="flex justify-center relative">
          <div className="relative w-full max-w-md">
            <img
              src="https://i.pinimg.com/736x/80/83/0b/80830b2e4eb5bdf0e504339397ca3f61.jpg"
              alt="Consultation Services Banner"
              className="w-full h-[420px] rounded-2xl object-cover shadow-2xl shadow-black/50 border border-emerald-800/30 hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-emerald-900/30 blur-3xl rounded-full"></div>
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-stone-800/40 blur-3xl rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ================= CONSULTATION SERVICES ================= */
const ConsultationServices = () => {
  const services = [
    {
      title: "Relationship Consultation",
      desc: "Professional consultation sessions focused on improving communication, understanding perspectives, and strengthening relationships.",
      img: "https://i.pinimg.com/1200x/56/23/3a/56233a0caad6ac1136c682118ca138f8.jpg",
    },
    {
      title: "Couple Guidance",
      desc: "Confidential advisory sessions designed to support partners in resolving misunderstandings and building mutual respect.",
      img: "https://i.pinimg.com/736x/da/1e/de/da1ede4ba8faa752488419d5a2802fd7.jpg",
    },
    {
      title: "Personal Advisory",
      desc: "Structured discussions to help individuals navigate emotional challenges with clarity and thoughtful decision-making.",
      img: "https://i.pinimg.com/736x/bc/49/b6/bc49b6e04d96e9d687ea1740e4cc93ed.jpg",
    },
    {
      title: "Family Consultation",
      desc: "Supportive consultation focused on promoting constructive dialogue and improving harmony within families.",
      img: "https://i.pinimg.com/736x/e7/b3/63/e7b36387a8c950dbb340455e0fdbdb1e.jpg",
    },
  ];

  return (
    <section className="relative py-20 bg-gradient-to-b from-neutral-900 via-stone-950 to-neutral-900 overflow-hidden">
      <div className="absolute top-0 left-0 w-72 h-72 bg-emerald-900/15 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-stone-800/30 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-5xl font-serif font-bold text-stone-100 tracking-widest uppercase drop-shadow-lg mb-4">
          Our Consultation Services
        </h2>
        <div className="w-16 h-[1px] bg-emerald-500 mx-auto mb-14"></div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="group relative bg-stone-900/80 border border-emerald-800/30 rounded-2xl overflow-hidden shadow-lg hover:border-emerald-600/50 hover:shadow-emerald-900/30 hover:scale-[1.03] transition-all duration-500"
            >
              <div className="relative overflow-hidden">
                <img
                  src={service.img}
                  alt={service.title}
                  className="w-full h-56 object-cover transform group-hover:scale-110 transition duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/20 to-transparent"></div>
              </div>

              <div className="p-6 space-y-4 text-center">
                <h3 className="text-lg font-serif font-bold text-stone-100 tracking-widest uppercase">
                  {service.title}
                </h3>
                <p className="text-stone-400 text-sm leading-relaxed font-light tracking-wide">
                  {service.desc}
                </p>
                <a href={`tel:${phone_number}`}>
                  <button className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-full bg-emerald-700 hover:bg-emerald-600 text-stone-100 font-serif text-sm tracking-widest uppercase shadow-md shadow-emerald-900/40 transition-colors duration-300">
                    <Phone className="w-4 h-4" /> Contact Us
                  </button>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ================= CONSULTATION SERVICES MODERN ================= */
const ConsultationServicesModern = () => {
  const services = [
    {
      title: "Marriage Consultation",
      img: "https://i.pinimg.com/736x/be/96/4b/be964bb4f6d6e07752fc4b363859b048.jpg",
    },
    {
      title: "Couple Guidance",
      img: "https://i.pinimg.com/736x/f5/b2/00/f5b200772b619765261b2a50b595ae72.jpg",
    },
    {
      title: "Relationship Advisory",
      img: "https://i.pinimg.com/1200x/2f/5b/b3/2f5bb3dde2c5891188f1170b5d12260f.jpg",
    },
    {
      title: "Financial Consultation",
      img: "https://i.pinimg.com/736x/40/99/9c/40999c10cdac6c327a1378c45be496b5.jpg",
    },
  ];

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-stone-950 to-neutral-900">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-serif font-bold text-stone-100 text-center mb-2 tracking-widest uppercase"
        >
          Our Consultation Services
        </motion.h2>
        <div className="w-16 h-[1px] bg-emerald-500 mx-auto mb-12"></div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 200, damping: 18 }}
              className="bg-stone-900 border border-emerald-800/30 rounded-2xl
                shadow-md hover:border-emerald-600/50 hover:shadow-emerald-900/20
                transition-all duration-300 overflow-hidden"
            >
              <div className="h-48 w-full overflow-hidden">
                <img
                  src={service.img}
                  alt={service.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-5 text-center">
                <h3 className="text-base font-serif font-bold text-stone-100 tracking-widest uppercase">
                  {service.title}
                </h3>
                <a href={`tel:${phone_number}`}>
                  <button
                    className="mt-4 w-full flex items-center justify-center gap-2
                    bg-emerald-700 hover:bg-emerald-600
                    text-stone-100 text-sm font-serif tracking-widest uppercase
                    py-2.5 rounded-full transition-colors duration-300 shadow-md shadow-emerald-900/30"
                  >
                    <Phone className="w-4 h-4" />
                    Contact Us
                  </button>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ================= ALL SERVICES MODERN ================= */
const AllServicesModern = () => {
  const services = [
    {
      title: "Relationship Consultation",
      icon: Heart,
      desc: "Professional consultation focused on communication, understanding, and strengthening personal relationships.",
    },
    {
      title: "Legal Consultation Support",
      icon: Scale,
      desc: "Advisory sessions to discuss documentation, process awareness, and structured decision planning.",
    },
    {
      title: "Family Advisory",
      icon: Users,
      desc: "Confidential discussions aimed at improving dialogue and harmony within families.",
    },
    {
      title: "Business Consultation",
      icon: Briefcase,
      desc: "Strategic advisory sessions focused on planning, growth direction, and professional development.",
    },
    {
      title: "Personal Growth Guidance",
      icon: Users,
      desc: "Supportive sessions to help individuals reflect, plan, and make informed life decisions.",
    },
    {
      title: "Wellness & Lifestyle Consultation",
      icon: Sparkles,
      desc: "Structured conversations centered on balance, clarity, and thoughtful goal setting.",
    },
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-stone-950 via-neutral-900 to-stone-950">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-serif font-bold text-center mb-3
            text-stone-100 tracking-widest uppercase"
        >
          Our Consultation Services
        </motion.h2>
        <div className="w-16 h-[1px] bg-emerald-500 mx-auto mb-16"></div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, id) => (
            <motion.div
              key={id}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 180 }}
              className="relative rounded-2xl p-[1px] bg-emerald-800/30 hover:bg-emerald-600/40 transition-colors duration-300"
            >
              <div className="h-full rounded-2xl bg-stone-900 p-8 text-center shadow-xl">
                <div
                  className="mx-auto mb-6 w-16 h-16 rounded-full
                  flex items-center justify-center
                  bg-emerald-900/50 border border-emerald-700/50 shadow-lg shadow-emerald-900/30"
                >
                  <service.icon className="w-8 h-8 text-emerald-400" />
                </div>
                <h3 className="text-xl font-serif font-bold text-stone-100 mb-3 tracking-widest uppercase">
                  {service.title}
                </h3>
                <p className="text-stone-400 text-sm leading-relaxed mb-6 font-light tracking-wide">
                  {service.desc}
                </p>
                <a href={`tel:${phone_number}`}>
                  <button
                    className="w-full py-3 rounded-full font-serif font-semibold text-stone-100 text-sm
                    bg-emerald-700 hover:bg-emerald-600
                    tracking-widest uppercase transition-colors duration-300 shadow-md shadow-emerald-900/40"
                  >
                    Contact Us
                  </button>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ================= HOME LAST DESIGN ================= */
function HomeLastDesign() {
  return (
    <section className="mt-2 mb-2 relative bg-gradient-to-br from-stone-950 via-neutral-900 to-stone-950 py-20 px-6 overflow-hidden border-y border-emerald-800/30">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-5"></div>
      <div className="absolute -inset-4 top-0 left-0 w-72 h-72 bg-emerald-900/15 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">
        {/* Left Side - Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center relative"
        >
          <div className="absolute -inset-4 rounded-full bg-emerald-900/20 blur-3xl"></div>
          <div className="relative w-80 h-80 md:w-96 md:h-96 rounded-full overflow-hidden shadow-2xl border-2 border-emerald-600/40">
            <img
              src="https://i.pinimg.com/1200x/3d/ef/55/3def558579612a517065a7c48310e918.jpg"
              alt={person_name}
              className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
            />
          </div>
        </motion.div>

        {/* Right Side - Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6 text-center md:text-left"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-stone-100 tracking-widest uppercase">
            <Sparkles className="inline w-7 h-7 text-emerald-400 mr-2" />
            {person_name}
          </h2>

          <h3 className="text-lg md:text-xl font-serif font-medium text-emerald-400 tracking-widest uppercase">
            Professional Consultation & Advisory Services
          </h3>

          <p className="text-stone-400 leading-relaxed text-base font-light tracking-wide">
            {person_name} offers structured consultation sessions focused on
            thoughtful discussion, clarity, and informed decision-making.
            Services are provided with professionalism, confidentiality, and
            respect for each individual's situation.
          </p>

          <div className="flex flex-wrap gap-4 justify-center md:justify-start pt-3">
            <a
              href={`tel:${phone_number}`}
              className="flex items-center gap-2 bg-emerald-700 hover:bg-emerald-600 text-stone-100 px-6 py-3 rounded-full font-serif font-semibold tracking-widest uppercase text-sm shadow-lg shadow-emerald-900/40 transition-colors duration-300"
            >
              <Phone size={18} /> Contact Us
            </a>
            <a
              href={`https://wa.me/${whatsapp_number}?text=Hello,%20I%20would%20like%20to%20know%20more%20about%20your%20consultation%20services.`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border border-emerald-700/50 text-emerald-400 px-6 py-3 rounded-full font-serif font-semibold tracking-widest uppercase text-sm hover:bg-emerald-900/20 transition-colors duration-300"
            >
              <MessageCircle size={18} /> WhatsApp
            </a>
          </div>

          <p className="mt-5 text-emerald-500 font-serif tracking-widest text-sm uppercase border-t border-emerald-800/30 pt-4">
            Confidential · Professional · Client-Focused
          </p>
        </motion.div>
      </div>
    </section>
  );
}
