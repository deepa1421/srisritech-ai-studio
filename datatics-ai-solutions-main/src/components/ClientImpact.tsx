import { useEffect, useRef, useState } from "react";

const testimonials = [
  {
    quote: "Analytics has excellent up-time and remains fast and responsive, even with 2 million records in the database.",
    name: "Emma Causer",
    role: "CTO, FinScale",
    initials: "EC",
  },
  {
    quote: "We implemented all our dashboards using this smart and amazing software. Analytics has changed my business!",
    name: "Lesley Simms",
    role: "CEO, DataVentures",
    initials: "LS",
  },
  {
    quote: "I chose SrisriTech because of the interface and the robust features to handle our volumes of data quickly and efficiently.",
    name: "Nickie Coombs",
    role: "Head of Data, NovaCorp",
    initials: "NC",
  },
  {
    quote: "SrisriTech offers a free web-based reporting solution that usually only big-budget enterprises can afford.",
    name: "Bella Roberts",
    role: "Founder, StartupLens",
    initials: "BR",
  },
];

const stats = [
  { value: "30K+", label: "Companies worldwide" },
  { value: "99.9%", label: "Platform uptime" },
  { value: "2M+", label: "Records processed daily" },
  { value: "1000+", label: "Support tickets resolved" },
];

const ClientImpact = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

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

  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % testimonials.length), 4000);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="testimonials" ref={sectionRef} className="relative py-32 px-6 section-divider overflow-hidden">
      {/* BG glow */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-400/4 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Stats marquee */}
        <div className="mb-24 overflow-hidden">
          <div className="marquee-track">
            {[...stats, ...stats].map((stat, i) => (
              <div key={i} className="flex-shrink-0 flex items-center gap-6">
                <div>
                  <div className="font-display text-4xl font-700 text-white">{stat.value}</div>
                  <div className="text-xs text-white/30 tracking-wider uppercase">{stat.label}</div>
                </div>
                <span className="text-white/10 text-3xl">·</span>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 mb-6 reveal">
              <span className="w-8 h-px bg-cyan-400" />
              <span className="text-xs text-cyan-400 tracking-[0.3em] uppercase font-mono">Testimonials</span>
            </div>
            <h2 className="font-display text-5xl md:text-6xl font-800 text-white leading-tight mb-12 reveal reveal-delay-1">
              Happy<br />
              <span className="gradient-text">customers.</span>
            </h2>

            {/* Navigation dots */}
            <div className="flex gap-2 reveal reveal-delay-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`h-1 rounded-full transition-all duration-300 ${
                    i === active ? "w-8 bg-cyan-400" : "w-2 bg-white/20"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Testimonial cards */}
          <div className="relative h-72 reveal reveal-delay-2">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className={`absolute inset-0 transition-all duration-700 ${
                  i === active
                    ? "opacity-100 translate-y-0"
                    : i < active
                    ? "opacity-0 -translate-y-8 pointer-events-none"
                    : "opacity-0 translate-y-8 pointer-events-none"
                }`}
              >
                <div className="h-full rounded-2xl border border-white/8 bg-white/2 p-8 flex flex-col justify-between glow-border">
                  {/* Quote */}
                  <div>
                    <div className="text-4xl text-cyan-400/30 font-display mb-4">"</div>
                    <p className="text-white/70 text-lg leading-relaxed">{t.quote}</p>
                  </div>
                  {/* Author */}
                  <div className="flex items-center gap-4 mt-6">
                    <div className="w-10 h-10 rounded-full bg-cyan-400/20 border border-cyan-400/30 flex items-center justify-center">
                      <span className="text-xs font-display font-600 text-cyan-400">{t.initials}</span>
                    </div>
                    <div>
                      <div className="text-white text-sm font-500">{t.name}</div>
                      <div className="text-white/30 text-xs">{t.role}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing */}
        <div id="pricing" className="mt-28">
          <div className="inline-flex items-center gap-2 mb-6 reveal">
            <span className="w-8 h-px bg-cyan-400" />
            <span className="text-xs text-cyan-400 tracking-[0.3em] uppercase font-mono">Flexible Pricing</span>
          </div>
          <h2 className="font-display text-5xl md:text-6xl font-800 text-white mb-12 reveal reveal-delay-1">
            Tailored pricing plans<br />
            <span className="gradient-text">for everyone.</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-6 max-w-3xl reveal reveal-delay-2">
            {[
              { name: "Standard Plan", price: "$29.99", period: "Monthly", desc: "Perfect for startups and small teams exploring AI-driven analytics.", features: ["Real-time segmentation", "5 dashboards", "10GB data storage", "Email support"] },
              { name: "Premium Plan", price: "$39.99", period: "Monthly", desc: "For scaling companies that need the full power of predictive intelligence.", features: ["All Standard features", "Unlimited dashboards", "100GB data storage", "Priority support", "Custom ML models"], highlight: true },
            ].map((plan) => (
              <div
                key={plan.name}
                className={`p-8 rounded-2xl border transition-all duration-300 glow-border-hover ${
                  plan.highlight
                    ? "border-cyan-400/30 bg-cyan-400/5"
                    : "border-white/8 bg-white/2"
                }`}
              >
                <div className="text-white/50 text-sm mb-2">{plan.name}</div>
                <div className="font-display text-4xl font-700 text-white mb-1">
                  {plan.price}
                  <span className="text-lg text-white/30 font-normal"> / {plan.period}</span>
                </div>
                <p className="text-white/30 text-sm mb-6">{plan.desc}</p>
                <div className="flex flex-col gap-2 mb-8">
                  {plan.features.map((f) => (
                    <div key={f} className="flex items-center gap-2 text-sm text-white/50">
                      <svg className="w-4 h-4 text-cyan-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {f}
                    </div>
                  ))}
                </div>
                <a
                  href="#contact"
                  className={`block text-center py-3 rounded-full text-sm font-500 transition-all duration-300 ${
                    plan.highlight
                      ? "bg-cyan-400 text-[#080808] hover:bg-white"
                      : "border border-white/15 text-white hover:border-cyan-400/50 hover:text-cyan-400"
                  }`}
                >
                  Get started
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientImpact;
