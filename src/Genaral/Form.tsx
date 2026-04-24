const Form = () => {
  return (
    <form
      action="https://formspree.io/f/mvgaznyw"
      method="POST"
      className="flex flex-col gap-4"
    >
      {/* Name */}
      <input
        required
        type="text"
        name="name"
        className="bg-stone-800 border border-emerald-800/30
        rounded-xl p-3.5 text-sm text-stone-200
        placeholder:text-stone-500 font-light tracking-wide
        focus:border-emerald-600/60 focus:ring-1 focus:ring-emerald-700/40
        outline-none transition-all duration-300"
        placeholder="Enter your name"
      />

      {/* Phone */}
      <input
        required
        type="tel"
        name="phone"
        className="bg-stone-800 border border-emerald-800/30
        rounded-xl p-3.5 text-sm text-stone-200
        placeholder:text-stone-500 font-light tracking-wide
        focus:border-emerald-600/60 focus:ring-1 focus:ring-emerald-700/40
        outline-none transition-all duration-300"
        placeholder="Enter your phone number"
      />

      {/* Email */}
      <input
        type="email"
        name="email"
        className="bg-stone-800 border border-emerald-800/30
        rounded-xl p-3.5 text-sm text-stone-200
        placeholder:text-stone-500 font-light tracking-wide
        focus:border-emerald-600/60 focus:ring-1 focus:ring-emerald-700/40
        outline-none transition-all duration-300"
        placeholder="Enter your email (optional)"
      />

      {/* Message */}
      <textarea
        id="message"
        name="message"
        className="bg-stone-800 border border-emerald-800/30
        rounded-xl p-3.5 h-28 text-sm text-stone-200
        placeholder:text-stone-500 font-light tracking-wide
        focus:border-emerald-600/60 focus:ring-1 focus:ring-emerald-700/40
        outline-none transition-all duration-300 resize-none"
        placeholder="Enter your message"
      ></textarea>

      {/* Submit Button */}
      <button
        type="submit"
        className="bg-emerald-700 hover:bg-emerald-600
        text-stone-100 font-serif font-semibold text-sm
        tracking-widest uppercase rounded-full py-3.5 mt-2
        shadow-lg shadow-emerald-900/40
        transition-colors duration-300"
      >
        Book a Consultation
      </button>

      {/* Trust Note */}
      <p className="text-xs text-stone-600 font-light tracking-wide text-center mt-1">
        🔒 Your details are{" "}
        <span className="text-emerald-500 font-medium">100% confidential</span>.
        We never share your information.
      </p>
    </form>
  );
};

export default Form;
