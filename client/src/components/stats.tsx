import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Users, Calendar, Leaf, Award, Shield } from "lucide-react";

const stats = [
  {
    id: 1,
    icon: Users,
    value: 1000,
    label: "довольных клиентов",
    suffix: "+",
    color: "from-tiffany-400 to-tiffany-300",
  },
  {
    id: 2,
    icon: Calendar,
    value: 5,
    label: "лет опыта",
    suffix: " лет",
    color: "from-gold to-gold-light",
  },
  {
    id: 3,
    icon: Leaf,
    value: 100,
    label: "Eco-friendly продукты",
    suffix: "%",
    color: "from-tiffany-500 to-tiffany-400",
  },
  {
    id: 4,
    icon: Award,
    value: 50,
    label: "обученных специалистов",
    suffix: "+",
    color: "from-coral to-coral-light",
  },
  {
    id: 5,
    icon: Shield,
    value: 100,
    label: "гарантия качества",
    suffix: "%",
    color: "from-gold-dark to-gold",
  },
];

function AnimatedCounter({ value, duration = 2000 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    const increment = end / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [value, duration]);

  return <span>{count}</span>;
}

export default function Stats() {
  return (
    <section className="py-24 bg-gradient-to-br from-navy-dark via-navy to-tiffany-900 text-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute w-96 h-96 bg-tiffany-500/10 rounded-full blur-3xl"
          style={{ top: '10%', left: '10%' }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
          }}
        />
        <motion.div
          className="absolute w-96 h-96 bg-gold/10 rounded-full blur-3xl"
          style={{ top: '50%', right: '10%' }}
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.5, 0.3, 0.5],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Почему <span className="bg-gradient-to-r from-tiffany-300 to-gold bg-clip-text text-transparent">выбирают нас</span>
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Профессионализм, качество и забота о каждом клиенте
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="relative group"
              >
                <motion.div
                  className={`relative bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 hover:border-white/40 transition-all duration-300`}
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    duration: 4 + index,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br ${stat.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <div className="text-center">
                    <div className="text-4xl font-bold mb-2" data-testid={`text-stat-${stat.id}`}>
                      <AnimatedCounter value={stat.value} />
                      {stat.suffix}
                    </div>
                    <div className="text-sm text-white/80">{stat.label}</div>
                  </div>

                  {/* Glow effect */}
                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300 -z-10`} />
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Additional features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
              <div className="text-2xl font-bold mb-2 text-tiffany-300">24/7</div>
              <div className="text-sm text-white/80">Круглосуточная поддержка</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
              <div className="text-2xl font-bold mb-2 text-gold">Гарантия</div>
              <div className="text-sm text-white/80">Качество работы гарантировано</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
              <div className="text-2xl font-bold mb-2 text-coral">Безопасно</div>
              <div className="text-sm text-white/80">Экологичные средства</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
