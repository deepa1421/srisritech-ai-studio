import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { TrendingUp, Users, Zap, Globe } from "lucide-react";

const CountUp = ({ end, suffix = "", duration = 2000 }: { end: number; suffix?: string; duration?: number }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const stepTime = Math.max(Math.floor(duration / end), 15);
          let current = 0;
          const timer = setInterval(() => {
            current += Math.ceil(end / (duration / stepTime));
            if (current >= end) { current = end; clearInterval(timer); }
            setCount(current);
          }, stepTime);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const studies = [
  {
    icon: TrendingUp,
    metric: 85,
    suffix: "%",
    label: "Revenue Uplift",
    title: "E-Commerce AI Engine",
    description: "Deployed predictive recommendation engine boosting conversion rates for a leading retail platform.",
  },
  {
    icon: Users,
    metric: 3,
    suffix: "M+",
    label: "Users Served",
    title: "Healthcare Chatbot",
    description: "Built HIPAA-compliant AI assistant handling patient queries across multiple hospital networks.",
  },
  {
    icon: Zap,
    metric: 60,
    suffix: "%",
    label: "Cost Reduction",
    title: "Manufacturing Analytics",
    description: "Implemented predictive maintenance system reducing downtime and operational costs significantly.",
  },
  {
    icon: Globe,
    metric: 12,
    suffix: "+",
    label: "Countries",
    title: "Global Data Pipeline",
    description: "Architected real-time data processing pipeline handling millions of events across global markets.",
  },
];

const CaseStudies = () => {
  return (
    <section id="case-studies" className="py-24 lg:py-32 relative section-light">
      <div className="absolute inset-0 section-grid-light opacity-30 pointer-events-none" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-medium uppercase tracking-wider">Case Studies</span>
          <h2 className="font-display text-3xl lg:text-5xl font-bold mt-3 text-surface-light-foreground">
            Proven <span className="gradient-text-dark">Results</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {studies.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-background/5 backdrop-blur-sm rounded-2xl p-8 border border-primary/10 hover:-translate-y-1 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl gradient-bg-light flex items-center justify-center">
                  <s.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="text-right">
                  <div className="font-display text-3xl font-bold gradient-text-dark">
                    <CountUp end={s.metric} suffix={s.suffix} />
                  </div>
                  <span className="text-xs text-surface-light-foreground/60">{s.label}</span>
                </div>
              </div>
              <h3 className="font-display text-xl font-semibold text-surface-light-foreground mb-2">{s.title}</h3>
              <p className="text-surface-light-foreground/60 text-sm leading-relaxed">{s.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
