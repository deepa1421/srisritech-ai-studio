import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

const AnimatedCounter = ({ end, suffix = "" }: { end: number; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let start = 0;
          const duration = 2000;
          const stepTime = Math.max(Math.floor(duration / end), 20);
          const timer = setInterval(() => {
            start += Math.ceil(end / (duration / stepTime));
            if (start >= end) {
              start = end;
              clearInterval(timer);
            }
            setCount(start);
          }, stepTime);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end]);

  return (
    <div ref={ref} className="font-display text-4xl lg:text-5xl font-bold gradient-text">
      {count}{suffix}
    </div>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20">
      {/* Radial glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-8">
              <Sparkles className="w-4 h-4 text-accent" />
              <span className="text-xs font-medium text-muted-foreground">Powered by DATATICS</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight mb-6"
          >
            Engineering Intelligent{" "}
            <span className="gradient-text">AI Systems</span>{" "}
            for Modern Businesses
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
          >
            We build production-ready AI automation, predictive analytics, and scalable intelligent systems 
            that transform how businesses operate and grow.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
          >
            <a
              href="#contact"
              className="btn-glow px-8 py-3.5 rounded-xl font-medium text-primary-foreground flex items-center gap-2 text-sm"
            >
              Start Your AI Journey
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#services"
              className="glass glow-border-hover px-8 py-3.5 rounded-xl font-medium text-foreground text-sm transition-all"
            >
              Explore Services
            </a>
          </motion.div>

          {/* Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-12"
          >
            {[
              { end: 250, suffix: "+", label: "AI Deployments" },
              { end: 98, suffix: "%", label: "Client Satisfaction" },
              { end: 40, suffix: "%", label: "Avg Automation Boost" },
            ].map((metric) => (
              <div key={metric.label} className="glass rounded-2xl p-6 glow-border gradient-border">
                <AnimatedCounter end={metric.end} suffix={metric.suffix} />
                <p className="text-muted-foreground text-sm mt-2">{metric.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
