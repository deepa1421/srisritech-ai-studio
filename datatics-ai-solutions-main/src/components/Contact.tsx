import { useEffect, useRef, useState } from "react";

const faqs = [
  {
    q: "What are some examples of AI technologies?",
    a: "Our platform leverages NLP, computer vision, predictive ML models, and agentic AI — purpose-built for startup business intelligence and data analytics workflows.",
  },
  {
    q: "What is the potential for AI in customer service?",
    a: "AI can automate up to 70% of routine customer queries, provide real-time sentiment analysis, and surface proactive insights to customer success teams.",
  },
  {
    q: "Do you charge by the job or by the hour?",
    a: "We offer flexible subscription pricing starting at $29.99/month. Enterprise teams can request custom quotes based on data volume and feature requirements.",
  },
];

const Contact = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { threshold: 0.1 }
    );
    const reveals = sectionRef.current?.querySelectorAll(".reveal");
    reveals?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="contact" ref={sectionRef} className="relative py-32 px-6 section-divider overflow-hidden">
      {/* Glow */}
      <div className="absolute left-1/2 bottom-0 -translate-x-1/2 w-[600px] h-64 bg-cyan-400/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* FAQ */}
        <div className="mb-28 grid lg:grid-cols-2 gap-16">
          <div>
            <div className="inline-flex items-center gap-2 mb-6 reveal">
              <span className="w-8 h-px bg-cyan-400" />
              <span className="text-xs text-cyan-400 tracking-[0.3em] uppercase font-mono">Customer Support</span>
            </div>
            <h2 className="font-display text-5xl md:text-6xl font-800 text-white leading-tight reveal reveal-delay-1">
              Have a<br />
              <span className="gradient-text">question?</span>
            </h2>
            <p className="text-white/30 mt-6 reveal reveal-delay-2">
              1000+ satisfied support resolutions. Our team is ready to help.
            </p>
          </div>

          <div className="flex flex-col gap-4 reveal reveal-delay-2">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className={`rounded-xl border transition-all duration-300 overflow-hidden ${
                  openFaq === i ? "border-cyan-400/30 bg-cyan-400/5" : "border-white/8 bg-white/2"
                }`}
              >
                <button
                  className="w-full flex items-center justify-between p-6 text-left"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="text-white/80 text-sm font-500 pr-4">{faq.q}</span>
                  <svg
                    className={`w-5 h-5 text-cyan-400 flex-shrink-0 transition-transform duration-300 ${openFaq === i ? "rotate-45" : ""}`}
                    fill="none" viewBox="0 0 24 24" stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
                  </svg>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${openFaq === i ? "max-h-40 pb-6" : "max-h-0"}`}>
                  <p className="px-6 text-white/40 text-sm leading-relaxed">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Banner */}
        <div className="reveal">
          <div className="relative rounded-2xl border border-cyan-400/20 bg-cyan-400/5 p-12 lg:p-16 text-center overflow-hidden glow-border">
            {/* Grid overlay */}
            <div
              className="absolute inset-0 opacity-20 pointer-events-none"
              style={{
                backgroundImage: `linear-gradient(hsl(195 100% 50% / 0.08) 1px, transparent 1px), linear-gradient(90deg, hsl(195 100% 50% / 0.08) 1px, transparent 1px)`,
                backgroundSize: "60px 60px",
              }}
            />
            <div className="relative z-10">
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-800 text-white mb-4">
                Let's start something<br />
                <span className="gradient-text">awesome together.</span>
              </h2>
              <p className="text-white/40 mb-10 max-w-md mx-auto">
                Join 30,000+ companies already using SrisriTech to unlock the full potential of their data.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="mailto:raviraj_mehta@srisritech.com"
                  className="group px-8 py-4 bg-cyan-400 text-[#080808] font-display font-600 rounded-full hover:bg-white transition-colors duration-300"
                >
                  Get Started Free
                </a>
                <a
                  href="tel:1800222000"
                  className="flex items-center gap-2 text-white/40 hover:text-white transition-colors text-sm"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  1 800 222 000
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
