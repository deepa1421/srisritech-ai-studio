import { motion } from "framer-motion";
import { Search, Cpu, Rocket, Shield } from "lucide-react";

const steps = [
  {
    icon: Search,
    step: "01",
    title: "Discovery & Analysis",
    description: "We audit your existing processes, data infrastructure, and identify high-impact AI opportunities.",
  },
  {
    icon: Cpu,
    step: "02",
    title: "Architecture & Design",
    description: "Our engineers design scalable AI architectures tailored to your tech stack and business requirements.",
  },
  {
    icon: Rocket,
    step: "03",
    title: "Development & Training",
    description: "We build, train, and fine-tune AI models using your data with rigorous testing and validation.",
  },
  {
    icon: Shield,
    step: "04",
    title: "Deployment & Monitoring",
    description: "Production deployment with continuous monitoring, performance optimization, and ongoing support.",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 lg:py-32 relative">
      {/* Animated orbs */}
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-medium uppercase tracking-wider">Our Process</span>
          <h2 className="font-display text-3xl lg:text-5xl font-bold mt-3">
            How It <span className="gradient-text">Works</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative glass rounded-2xl p-8 gradient-border text-center group"
            >
              <div className="text-5xl font-display font-bold text-primary/10 absolute top-4 right-6">
                {s.step}
              </div>
              <div className="w-14 h-14 rounded-xl gradient-bg flex items-center justify-center mx-auto mb-5">
                <s.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-display text-lg font-semibold mb-3 text-foreground">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{s.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
