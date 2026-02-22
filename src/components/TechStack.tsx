import { motion } from "framer-motion";

const techCategories = [
  {
    title: "AI & ML",
    items: ["TensorFlow", "PyTorch", "Scikit-learn", "OpenAI", "LangChain", "Hugging Face"],
  },
  {
    title: "Data",
    items: ["Apache Spark", "Kafka", "Airflow", "Snowflake", "BigQuery", "PostgreSQL"],
  },
  {
    title: "Cloud",
    items: ["AWS", "Google Cloud", "Azure", "Docker", "Kubernetes", "Terraform"],
  },
  {
    title: "Development",
    items: ["Python", "TypeScript", "React", "FastAPI", "Node.js", "GraphQL"],
  },
];

const TechStack = () => {
  return (
    <section id="tech-stack" className="py-24 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-medium uppercase tracking-wider">Technology</span>
          <h2 className="font-display text-3xl lg:text-5xl font-bold mt-3">
            Our <span className="gradient-text">Tech Stack</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {techCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-2xl p-6 gradient-border"
            >
              <h3 className="font-display text-lg font-semibold gradient-text mb-4">{cat.title}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <span
                    key={item}
                    className="text-xs px-3 py-1.5 rounded-full bg-muted text-muted-foreground border border-border/50"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
