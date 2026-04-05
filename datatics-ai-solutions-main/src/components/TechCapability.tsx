import { useEffect, useRef } from "react";

const steps = [
  {
    number: "01",
    title: "Data Collecting",
    description: "Data can be collected through several sources including online communities, IoT sensors, APIs, and enterprise databases.",
  },
  {
    number: "02",
    title: "Data Organizing",
    description: "The data must be organized after collection so it can be examined efficiently — structured, tagged, and catalogued.",
  },
  {
    number: "03",
    title: "Data Cleaning",
    description: "The data is first cleaned to ensure there is no overlap or mistake — removing noise, duplicates, and inconsistencies.",
  },
  {
    number: "04",
    title: "AI Analysis",
    description: "Agentic AI models process the clean data, applying statistical models and ML pipelines to extract actionable insights.",
  },
];

const benefits = [
  "Personalization of products and services",
  "Improving quality across the board",
  "Increase the efficiency of your work",
  "Reduce operational costs by up to 40%",
];

const TechCapability = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.1 }
    );
    const reveals = sectionRef.current?.querySelectorAll(".reveal");
    reveals?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="process" ref={sectionRef} className="relative py-32 px-6 section-divider overflow-hidden">
      {/* Background glow */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-400/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Benefits row */}
        <div className="mb-28">
          <div className="inline-flex items-center gap-2 mb-6 reveal">
            <span className="w-8 h-px bg-cyan-400" />
            <span className="text-xs text-cyan-400 tracking-[0.3em] uppercase font-mono">Effective Benefits</span>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-display text-5xl md:text-6xl font-800 text-white leading-tight mb-8 reveal reveal-delay-1">
                Target audience for<br />
                <span className="gradient-text">your business.</span>
              </h2>
              <p className="text-white/40 leading-relaxed mb-10 reveal reveal-delay-2">
                Data analysis provides researchers with a selection of different tools, such as descriptive statistics, inferential analysis and quantitative analysis.
              </p>
              <div className="flex flex-col gap-4 reveal reveal-delay-3">
                {benefits.map((b, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full border border-cyan-400/40 flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                    </div>
                    <span className="text-white/60 text-sm">{b}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual card */}
            <div className="reveal reveal-delay-2">
              <div className="relative rounded-2xl border border-white/8 bg-white/3 p-8 glow-border overflow-hidden">
                {/* Animated grid inside card */}
                <div
                  className="absolute inset-0 opacity-30"
                  style={{
                    backgroundImage: `linear-gradient(hsl(195 100% 50% / 0.06) 1px, transparent 1px), linear-gradient(90deg, hsl(195 100% 50% / 0.06) 1px, transparent 1px)`,
                    backgroundSize: "40px 40px",
                  }}
                />
                <div className="relative">
                  <div className="font-mono text-xs text-cyan-400/60 mb-4 tracking-widest">// LIVE ANALYSIS</div>
                  {["Real-time segmentation", "Exploratory data analysis", "Business intelligence", "Prescriptive analytics"].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 py-3 border-b border-white/5 last:border-0 group">
                      <div className="w-2 h-2 rounded-full bg-cyan-400/60 group-hover:bg-cyan-400 transition-colors" style={{ animationDelay: `${i * 0.3}s` }} />
                      <span className="text-white/50 text-sm group-hover:text-white/80 transition-colors">{item}</span>
                      <span className="ml-auto font-mono text-xs text-cyan-400/40">
                        {["98.2%", "94.7%", "99.1%", "96.8%"][i]}
                      </span>
                    </div>
                  ))}
                  <div className="mt-6 text-xs text-white/20 font-mono">
                    World-class — 30,000+ companies trust SrisriTech
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Process steps */}
        <div>
          <div className="inline-flex items-center gap-2 mb-6 reveal">
            <span className="w-8 h-px bg-cyan-400" />
            <span className="text-xs text-cyan-400 tracking-[0.3em] uppercase font-mono">How It Works</span>
          </div>
          <h2 className="font-display text-5xl md:text-6xl font-800 text-white mb-16 reveal reveal-delay-1">
            Simple process.
          </h2>

          <div className="relative">
            {/* Connecting line */}
            <div className="absolute top-8 left-8 right-8 h-px bg-gradient-to-r from-cyan-400/30 via-cyan-400/10 to-transparent hidden lg:block" />

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {steps.map((step, i) => (
                <div
                  key={step.number}
                  className={`reveal reveal-delay-${Math.min(i + 1, 4)} relative group p-8 rounded-2xl border border-white/8 bg-white/2 hover:bg-white/4 hover:border-cyan-400/20 transition-all duration-500 glow-border-hover`}
                >
                  <div className="relative z-10">
                    <div className="font-mono text-4xl font-700 text-cyan-400/20 mb-6 group-hover:text-cyan-400/40 transition-colors">
                      {step.number}
                    </div>
                    <h3 className="font-display text-lg font-600 text-white mb-3">{step.title}</h3>
                    <p className="text-white/40 text-sm leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechCapability;
