import { useEffect, useRef } from "react";

const services = [
  {
    number: "01",
    title: "Real-time Segmentation",
    description: "Idea-driven engagement with daily client activities. Instantly segment audiences based on live behavioral signals for precision targeting.",
    tags: ["Live Data", "ML Models", "Auto-segment"],
  },
  {
    number: "02",
    title: "Exploratory Data Analysis",
    description: "Deep-dive into your data to uncover hidden patterns, correlations, and anomalies that drive smarter business decisions.",
    tags: ["Pattern Recognition", "Visualization", "Insights"],
  },
  {
    number: "03",
    title: "Business Intelligence",
    description: "Transform raw data into actionable dashboards. Our BI layer turns complexity into clarity for every level of your organization.",
    tags: ["Dashboards", "KPIs", "Reports"],
    highlight: true,
  },
  {
    number: "04",
    title: "Predictive Analytics",
    description: "Leverage machine learning models to forecast trends, detect risks early, and make proactive decisions with confidence.",
    tags: ["Forecasting", "Risk Detection", "ML Pipelines"],
  },
  {
    number: "05",
    title: "Data Engineering",
    description: "Build robust pipelines that ingest, transform, and serve data at scale — from raw sources to production-ready analytics.",
    tags: ["ETL/ELT", "Data Lakes", "Streaming"],
  },
  {
    number: "06",
    title: "Statistical Modeling",
    description: "Apply rigorous statistical frameworks — descriptive, inferential, and quantitative — to extract truth from your data.",
    tags: ["Regression", "Bayesian", "A/B Testing"],
  },
];

const Services = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );
    const reveals = sectionRef.current?.querySelectorAll(".reveal");
    reveals?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" ref={sectionRef} className="relative py-32 px-6 section-divider">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-20">
          <div className="inline-flex items-center gap-2 mb-6 reveal">
            <span className="w-8 h-px bg-cyan-400" />
            <span className="text-xs text-cyan-400 tracking-[0.3em] uppercase font-mono">Our Services</span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <h2 className="font-display text-5xl md:text-6xl lg:text-7xl font-800 text-white leading-tight max-w-lg reveal reveal-delay-1">
              AI Agent & Business<br />
              <span className="gradient-text">Model Solutions</span>
            </h2>
            <p className="text-white/40 max-w-sm leading-relaxed reveal reveal-delay-2">
              Data analysis provides researchers with a selection of tools — from descriptive statistics to prescriptive intelligence.
            </p>
          </div>
        </div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 rounded-2xl overflow-hidden">
          {services.map((service, i) => (
            <div
              key={service.number}
              className={`reveal reveal-delay-${Math.min(i + 1, 4)} group relative p-8 lg:p-10 transition-all duration-500 glow-border-hover ${
                service.highlight
                  ? "bg-cyan-400/8 border border-cyan-400/20"
                  : "bg-[#0d0d0d] hover:bg-[#111]"
              }`}
            >
              {service.highlight && (
                <div className="absolute top-4 right-4 text-xs text-cyan-400 border border-cyan-400/30 px-2 py-1 rounded-full font-mono">
                  Popular
                </div>
              )}

              <div className="font-mono text-xs text-white/20 mb-6 tracking-widest">{service.number}</div>

              <h3 className="font-display text-xl font-600 text-white mb-4 group-hover:text-cyan-400 transition-colors duration-300">
                {service.title}
              </h3>

              <p className="text-white/40 text-sm leading-relaxed mb-6">
                {service.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs text-white/30 border border-white/8 px-3 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Arrow */}
              <div className="mt-8 flex items-center gap-2 text-white/20 group-hover:text-cyan-400 transition-all duration-300">
                <span className="text-xs tracking-wider">Learn more</span>
                <svg className="w-3 h-3 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
