import { motion } from "framer-motion";
import { Smartphone, CalendarCheck, Users, Sparkles, CheckCircle } from "lucide-react";

const steps = [
  {
    id: 1,
    icon: Smartphone,
    title: "Онлайн заявка",
    description: "Оставьте заявку на сайте или позвоните нам",
    color: "from-tiffany-400 to-tiffany-300",
  },
  {
    id: 2,
    icon: CalendarCheck,
    title: "Выбор даты",
    description: "Согласуем удобное для вас время",
    color: "from-gold to-gold-light",
  },
  {
    id: 3,
    icon: Users,
    title: "Приезд команды",
    description: "Наша команда приезжает точно вовремя",
    color: "from-tiffany-500 to-tiffany-400",
  },
  {
    id: 4,
    icon: Sparkles,
    title: "Волшебство уборки",
    description: "Профессиональная уборка с использованием эко-средств",
    color: "from-coral to-coral-light",
  },
  {
    id: 5,
    icon: CheckCircle,
    title: "Идеальный результат",
    description: "Наслаждайтесь чистотой и свежестью",
    color: "from-gold-dark to-gold",
  },
];

export default function Process() {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Как мы <span className="bg-gradient-to-r from-tiffany-500 to-tiffany-300 bg-clip-text text-transparent">работаем</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Простой и понятный процесс от заявки до результата
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          {/* Desktop timeline */}
          <div className="hidden md:block relative">
            {/* Connection line */}
            <div className="absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-tiffany-400 via-gold to-tiffany-400" style={{ zIndex: 0 }} />
            
            <div className="grid grid-cols-5 gap-4 relative" style={{ zIndex: 1 }}>
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={step.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.15 }}
                    className="text-center"
                  >
                    <motion.div
                      className={`w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg relative`}
                      whileHover={{ scale: 1.1 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <Icon className="w-10 h-10 text-white" />
                      <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center text-sm font-bold text-tiffany-500 shadow">
                        {step.id}
                      </div>
                    </motion.div>
                    
                    <h3 className="text-lg font-bold mb-2" data-testid={`text-step-title-${step.id}`}>{step.title}</h3>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Mobile timeline */}
          <div className="md:hidden space-y-6">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0">
                    <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg relative`}>
                      <Icon className="w-8 h-8 text-white" />
                      <div className="absolute -top-1 -right-1 w-6 h-6 bg-white rounded-full flex items-center justify-center text-xs font-bold text-tiffany-500 shadow">
                        {step.id}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex-1 pt-2">
                    <h3 className="text-lg font-bold mb-1" data-testid={`text-step-title-${step.id}`}>{step.title}</h3>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
