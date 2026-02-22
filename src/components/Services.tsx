import { motion } from "framer-motion";
import { Bot, BarChart3, Brain, Database, LayoutDashboard } from "lucide-react";

const services = [
  {
    icon: Bot,
    title: "AI Automation",
    description: "End-to-end intelligent automation pipelines that eliminate repetitive tasks and boost operational efficiency across your organization.",
  },
  {
    icon: BarChart3,
    title: "Predictive Analytics",
    description: "Advanced ML models that forecast trends, identify patterns, and deliver actionable insights from your business data.",
  },
  {
    icon: Brain,
    title: "LLM & Chatbot Systems",
    description: "Custom large language model solutions and conversational AI that understand context and deliver human-like interactions.",
  },
  {
    icon: Database,
    title: "Data Engineering",
    description: "Robust data pipelines, ETL workflows, and warehouse architectures built for scale, reliability, and real-time processing.",
  },
  {
    icon: LayoutDashboard,
    title: "Intelligent Dashboards",
    description: "AI-powered visualization platforms that surface insights automatically and adapt to your team's decision-making patterns.",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 lg:py-32 relative section-light">
      <div className="absolute inset-0 section-grid-light opacity-40 pointer-events-none" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-medium uppercase tracking-wider">Our Services</span>
          <h2 className="font-display text-3xl lg:text-5xl font-bold mt-3 text-surface-light-foreground">
            AI-Powered <span className="gradient-text-dark">Solutions</span>
          </h2>
          <p className="text-surface-light-foreground/70 mt-4 max-w-xl mx-auto">
            From automation to analytics, we deliver end-to-end AI systems tailored to your business needs.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-background/5 backdrop-blur-sm rounded-2xl p-8 border border-primary/10 group hover:-translate-y-1 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
            >
              <div className="w-12 h-12 rounded-xl gradient-bg-light flex items-center justify-center mb-5">
                <service.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display text-xl font-semibold mb-3 text-surface-light-foreground">{service.title}</h3>
              <p className="text-surface-light-foreground/60 text-sm leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
