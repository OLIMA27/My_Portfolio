
export default function Contact() {
  const contactCards = [
    { icon: "✉", label: "Email", value: "olimanasrin0405@gmail.com", href: "mailto:olimanasrin0405@gmail.com" },
    { icon: "📞", label: "Phone", value: "+91 9600584771", href: "tel:+919600584771" },
    { icon: "in", label: "LinkedIn", value: "linkedin.com/in/olimanasrin0405", href: "https://linkedin.com/in/olimanasrin0405" },
    { icon: "⌘", label: "GitHub", value: "github.com/OLIMA27", href: "https://github.com/OLIMA27" },
  ];

  return (
    <section id="contact" className="py-20 px-[6vw] bg-[#fffaf5]">
      <span className="inline-block text-[0.71rem] font-bold tracking-[0.14em] uppercase text-orange-500 bg-[#fff3ea] border border-[#f5c9a4] rounded-full px-3 py-1 mb-2">
        Let's talk
      </span>

      <h2 className="font-serif font-extrabold text-[clamp(1.9rem,3.5vw,2.8rem)] tracking-tight mb-1">
        Contact
      </h2>

      <div className="w-11 h-1 bg-gradient-to-r from-orange-500 to-orange-400 rounded-sm mb-6" />

      {/* Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#d45516] via-orange-500 to-orange-400 rounded-[24px] p-10 flex items-center justify-between gap-8 flex-wrap mb-8">
        <div className="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-white/5" />

        <div className="relative z-10">
          <h3 className="font-serif font-extrabold text-[1.75rem] text-white mb-2">
            Available for opportunities 🚀
          </h3>

          <p className="text-white/80 text-[0.93rem] font-light max-w-[400px]">
            Whether it's a frontend role, a MERN stack project, or a quick hello — my inbox is open.
          </p>
        </div>

        <div className="flex gap-3 flex-wrap relative z-10">
          <a
            href="mailto:olimanasrin0405@gmail.com"
            className="bg-white text-orange-500 rounded-[11px] px-6 py-3 text-[0.9rem] font-bold no-underline hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(0,0,0,0.18)] transition-all duration-200"
          >
            ✉ Email Me
          </a>

          <a
            href="https://linkedin.com/in/olimanasrin0405"
            target="_blank"
            rel="noreferrer"
            className="bg-white/15 text-white border border-white/40 rounded-[11px] px-6 py-3 text-[0.9rem] font-semibold no-underline hover:bg-white/28 hover:-translate-y-0.5 transition-all duration-200"
          >
            in LinkedIn
          </a>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-start">
        {/* Contact details */}
        <div className="flex flex-col gap-3">
          <p className="font-serif font-bold text-[1.08rem] text-[#1c1814] mb-1">
            Contact Details
          </p>

          <p className="text-[0.83rem] text-[#7a6859] font-light mb-2">
            Reach me through any of these — I reply within 24 hours.
          </p>

          {contactCards.map((c) => (
            <a
              key={c.label}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="flex items-center gap-4 bg-white border border-[#f0ddd0] rounded-[15px] px-4 py-3.5 no-underline text-[#1c1814] hover:translate-x-1.5 hover:border-[#e8c9b4] hover:shadow-[0_6px_22px_rgba(232,98,26,0.09)] transition-all duration-200 group"
            >
              <div className="w-10 h-10 rounded-[12px] bg-gradient-to-br from-[#fde8d4] to-[#f5c5a0] flex items-center justify-center text-base font-bold text-orange-500 flex-shrink-0">
                {c.icon}
              </div>

              <div className="flex-1 min-w-0">
                <span className="text-[0.72rem] text-[#7a6859] font-semibold uppercase tracking-[0.05em] block mb-0.5">
                  {c.label}
                </span>

                <span className="text-[0.88rem] font-semibold text-[#1c1814] block truncate">
                  {c.value}
                </span>
              </div>

              <span className="text-[#7a6859] text-sm group-hover:text-orange-500 group-hover:translate-x-1 transition-all duration-200">
                →
              </span>
            </a>
          ))}
        </div>

        {/* Contact form */}
        <div className="bg-white border border-[#f0ddd0] rounded-[22px] p-8 shadow-[0_8px_36px_rgba(0,0,0,0.04)]">
          <p className="font-serif font-bold text-[1.08rem] text-[#1c1814] mb-1">
            Send a Message
          </p>

          <p className="text-[0.82rem] text-[#7a6859] font-light mb-6">
            Tell me about the role or project and I'll get back to you.
          </p>

          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-3">
              {["First Name", "Last Name"].map((label) => (
                <div key={label} className="flex flex-col gap-1.5">
                  <label className="text-[0.71rem] text-[#7a6859] font-bold uppercase tracking-[0.05em]">
                    {label}
                  </label>

                  <input
                    type="text"
                    placeholder={label === "First Name" ? "Priya" : "Sharma"}
                    className="bg-[#fffaf5] border border-[#f0ddd0] rounded-[11px] px-4 py-2.5 text-[0.88rem] text-[#1c1814] outline-none focus:border-orange-400 focus:shadow-[0_0_0_4px_rgba(232,98,26,0.08)] transition-all"
                  />
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[0.71rem] text-[#7a6859] font-bold uppercase tracking-[0.05em]">
                Email Address
              </label>

              <input
                type="email"
                placeholder="you@company.com"
                className="bg-[#fffaf5] border border-[#f0ddd0] rounded-[11px] px-4 py-2.5 text-[0.88rem] text-[#1c1814] outline-none focus:border-orange-400 focus:shadow-[0_0_0_4px_rgba(232,98,26,0.08)] transition-all"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[0.71rem] text-[#7a6859] font-bold uppercase tracking-[0.05em]">
                Message
              </label>

              <textarea
                rows={4}
                placeholder="Tell me about the opportunity or project..."
                className="bg-[#fffaf5] border border-[#f0ddd0] rounded-[11px] px-4 py-2.5 text-[0.88rem] text-[#1c1814] outline-none focus:border-orange-400 focus:shadow-[0_0_0_4px_rgba(232,98,26,0.08)] transition-all resize-y"
              />
            </div>

            <button
              onClick={() =>
                alert(
                  "Thanks for reaching out!\nPlease send your message directly to olimanasrin0405@gmail.com"
                )
              }
              className="bg-gradient-to-br from-orange-500 to-orange-400 text-white rounded-[13px] py-3.5 text-[0.93rem] font-semibold flex items-center justify-center gap-2 shadow-[0_6px_20px_rgba(232,98,26,0.22)] hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(232,98,26,0.3)] transition-all duration-200 mt-1"
            >
              Send Message ✉
            </button>

            <p className="text-[0.72rem] text-[#7a6859] text-center mt-1">
              📬 Usually replies within 24 hours · No spam, ever.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

