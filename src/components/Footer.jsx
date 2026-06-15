export default function Footer() {
  return (
    <footer className="py-8 px-[6vw] border-t border-[#f0ddd0] flex items-center justify-between flex-wrap gap-4 bg-[#fffaf5]">
      <p className="text-[0.78rem] text-[#7a6859]">
        © 2026 N N · Chennai, Tamil Nadu · Made with ❤️
      </p>

      <div className="flex gap-6">
        {[
          { label: "GitHub", href: "https://github.com/YOUR_GITHUB_USERNAME" },
          { label: "LinkedIn", href: "https://linkedin.com/in/YOUR_LINKEDIN_USERNAME" },
          { label: "Email", href: "mailto:yourmail@gmail.com" },
        ].map((l) => (
          <a
            key={l.label}
            href={l.href}
            target={l.href.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer"
            className="text-[0.78rem] text-[#7a6859] no-underline font-medium hover:text-orange-500 transition-colors"
          >
            {l.label}
          </a>
        ))}
      </div>
    </footer>
  );
}