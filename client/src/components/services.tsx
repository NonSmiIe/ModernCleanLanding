import { motion } from "framer-motion";
import { Sparkles, Star, Hammer, Shield, Sofa, Shirt, Square } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface ServicesProps {
  onBookingClick: (service?: string) => void;
}

const services = [
  {
    id: "regular",
    title: "Поддерживающая уборка",
    description: "Регулярная поддержка чистоты в вашем доме. Уборка пыли, мытье полов, кухни и санузлов.",
    icon: Sparkles,
    price: "от 70₾",
    color: "from-tiffany-400 to-tiffany-300",
    features: ["Уборка пыли", "Мытье полов", "Кухня и санузлы", "Вынос мусора"],
  },
  {
    id: "deep",
    title: "Генеральная уборка",
    description: "Глубокая уборка всех поверхностей, труднодоступных мест, техники и мебели.",
    icon: Star,
    price: "от 100₾",
    color: "from-gold to-gold-light",
    popular: true,
    features: ["Все включено", "Глубокая очистка", "Техника внутри", "Окна изнутри"],
  },
  {
    id: "renovation",
    title: "Уборка после ремонта",
    description: "Профессиональная уборка строительной пыли, грязи и мусора после ремонтных работ.",
    icon: Hammer,
    price: "от 280₾",
    color: "from-coral to-coral-light",
    features: ["Строительная пыль", "Очистка окон", "Все поверхности", "Вывоз мусора"],
  },
  {
    id: "mold",
    title: "Удаление плесени",
    description: "Эффективное удаление плесени и грибка с гарантией безопасности для здоровья.",
    icon: Shield,
    price: "индивидуально",
    color: "from-tiffany-600 to-tiffany-500",
    features: ["Диагностика", "Обработка", "Профилактика", "Гарантия"],
  },
  {
    id: "furniture",
    title: "Химчистка мебели",
    description: "Глубокая чистка диванов, кресел, матрасов с использованием профессионального оборудования.",
    icon: Sofa,
    price: "индивидуально",
    color: "from-tiffany-300 to-tiffany-200",
    features: ["Диваны и кресла", "Матрасы", "Удаление пятен", "Устранение запахов"],
  },
  {
    id: "laundry",
    title: "Стирка и глажка",
    description: "Профессиональная стирка белья с кондиционером, подкрахмаливание и аккуратная глажка.",
    icon: Shirt,
    price: "от 10₾/кг",
    color: "from-gold-dark to-gold",
    features: ["Стирка 10₾/кг", "Кондиционер", "Глажка 20₾/кг", "Подкрахмаливание"],
  },
  {
    id: "windows",
    title: "Мойка окон",
    description: "Мытье окон снаружи и изнутри, включая рамы и подоконники до блеска.",
    icon: Square,
    price: "от 8₾/м²",
    color: "from-tiffany-400 to-tiffany-200",
    features: ["Внутри и снаружи", "Рамы и подоконники", "Без разводов", "Высотные работы"],
  },
];

export default function Services({ onBookingClick }: ServicesProps) {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-gray-50" id="services">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Наши <span className="bg-gradient-to-r from-tiffany-500 to-tiffany-300 bg-clip-text text-transparent">услуги</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Полный спектр профессиональных клининговых услуг для вашего дома
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={service.id === "deep" ? "lg:col-span-3" : ""}
              >
                <Card className={`relative overflow-hidden hover-elevate active-elevate-2 h-full group cursor-pointer transition-all duration-300 ${service.popular ? 'border-gold' : ''}`}
                  onClick={() => onBookingClick(service.id)}
                  data-testid={`card-service-${service.id}`}
                >
                  {service.popular && (
                    <div className="absolute top-4 right-4 bg-gold text-navy-dark px-3 py-1 rounded-full text-sm font-bold z-10 animate-pulse-slow">
                      Популярное
                    </div>
                  )}
                  
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-10 group-hover:opacity-20 transition-opacity duration-300`} />
                  
                  <div className={`p-6 relative ${service.id === "deep" ? "md:flex md:items-center md:gap-8" : ""}`}>
                    <div className={service.id === "deep" ? "md:flex-1" : ""}>
                      <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>

                      <h3 className="text-2xl font-bold mb-2" data-testid={`text-service-title-${service.id}`}>{service.title}</h3>
                      <p className="text-muted-foreground mb-4">{service.description}</p>
                      
                      <div className="flex items-center gap-2 mb-4">
                        <span className="text-2xl font-bold bg-gradient-to-r from-tiffany-500 to-tiffany-300 bg-clip-text text-transparent" data-testid={`text-price-${service.id}`}>
                          {service.price}
                        </span>
                      </div>
                    </div>

                    <div className={service.id === "deep" ? "md:flex-1" : ""}>
                      <ul className="space-y-2 mb-6">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-sm">
                            <div className="w-1.5 h-1.5 rounded-full bg-tiffany-400" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>

                      <Button 
                        className="w-full bg-gradient-to-r from-tiffany-500 to-tiffany-400 hover:from-tiffany-600 hover:to-tiffany-500 text-white shadow-lg"
                        data-testid={`button-book-${service.id}`}
                      >
                        Заказать услугу
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
