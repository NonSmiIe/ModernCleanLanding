import { motion } from "framer-motion";
import { Sparkles, Calculator } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeroProps {
  onBookingClick: (service?: string) => void;
}

export default function Hero({ onBookingClick }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-tiffany-400 via-tiffany-300 to-tiffany-100">
      {/* Animated background gradient mesh */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute inset-0 opacity-30"
          style={{
            background: 'radial-gradient(circle at 20% 50%, rgba(255, 215, 0, 0.2) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(255, 107, 107, 0.2) 0%, transparent 50%)',
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        
        {/* Floating bubbles */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-16 h-16 rounded-full bg-white/10 backdrop-blur-sm"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, Math.random() * 20 - 10, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 4 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-md rounded-full mb-6"
            >
              <Sparkles className="w-5 h-5" />
              <span className="text-sm font-medium">Профессиональная уборка</span>
            </motion.div>

            <motion.h1
              className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              Волшебное
              <br />
              <span className="bg-gradient-to-r from-gold to-gold-light bg-clip-text text-transparent">
                Преображение
              </span>
              <br />
              Вашего Дома
            </motion.h1>

            <motion.p
              className="text-xl md:text-2xl mb-8 text-white/90 max-w-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              Профессиональные клининговые услуги в Тбилиси с гарантией качества
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.8 }}
            >
              <Button
                size="lg"
                className="bg-white text-tiffany-500 hover:bg-white/90 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 text-lg px-8"
                onClick={() => onBookingClick()}
                data-testid="button-booking-hero"
              >
                <Sparkles className="w-5 h-5 mr-2" />
                Волшебное преображение
              </Button>
              
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-tiffany-500 backdrop-blur-sm bg-white/10 shadow-lg text-lg px-8"
                onClick={() => {
                  const pricingSection = document.getElementById('pricing');
                  pricingSection?.scrollIntoView({ behavior: 'smooth' });
                }}
                data-testid="button-pricing-hero"
              >
                <Calculator className="w-5 h-5 mr-2" />
                Узнать цену
              </Button>
            </motion.div>

            <motion.div
              className="mt-12 flex items-center gap-8 flex-wrap"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1, duration: 0.8 }}
            >
              <div>
                <div className="text-3xl font-bold" data-testid="text-stat-clients">1000+</div>
                <div className="text-white/80">довольных клиентов</div>
              </div>
              <div className="w-px h-12 bg-white/30" />
              <div>
                <div className="text-3xl font-bold" data-testid="text-stat-years">5 лет</div>
                <div className="text-white/80">опыта работы</div>
              </div>
              <div className="w-px h-12 bg-white/30" />
              <div>
                <div className="text-3xl font-bold" data-testid="text-stat-price">от 70₾</div>
                <div className="text-white/80">стоимость уборки</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right side - Floating glassmorphism card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="relative hidden lg:block"
          >
            <motion.div
              className="relative bg-white/20 backdrop-blur-xl rounded-3xl p-12 border border-white/30 shadow-2xl"
              animate={{
                y: [0, -20, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <div className="absolute -top-6 -right-6 bg-gold text-navy-dark px-6 py-3 rounded-full font-bold text-lg shadow-lg animate-pulse-slow">
                от 70₾
              </div>

              <div className="text-center">
                <motion.div
                  className="w-32 h-32 mx-auto mb-6 bg-white rounded-full flex items-center justify-center shadow-lg"
                  animate={{
                    rotate: [0, 5, -5, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                  }}
                >
                  <Sparkles className="w-16 h-16 text-tiffany-400" />
                </motion.div>

                <h3 className="text-2xl font-bold text-white mb-4">
                  Профессиональная уборка
                </h3>
                
                <p className="text-white/90 mb-6">
                  Экологичные средства, обученные специалисты, гарантия качества
                </p>

                <div className="space-y-3">
                  <div className="flex items-center justify-between bg-white/10 backdrop-blur-sm rounded-lg p-3">
                    <span className="text-white">Поддерживающая</span>
                    <span className="text-white font-bold">от 70₾</span>
                  </div>
                  <div className="flex items-center justify-between bg-white/10 backdrop-blur-sm rounded-lg p-3">
                    <span className="text-white">Генеральная</span>
                    <span className="text-white font-bold">от 100₾</span>
                  </div>
                  <div className="flex items-center justify-between bg-white/10 backdrop-blur-sm rounded-lg p-3">
                    <span className="text-white">После ремонта</span>
                    <span className="text-white font-bold">от 280₾</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Decorative elements */}
            <motion.div
              className="absolute -z-10 w-72 h-72 bg-gold/20 rounded-full blur-3xl -top-12 -right-12"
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
              className="absolute -z-10 w-72 h-72 bg-coral/20 rounded-full blur-3xl -bottom-12 -left-12"
              animate={{
                scale: [1.2, 1, 1.2],
                opacity: [0.5, 0.3, 0.5],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
              }}
            />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{
          y: [0, 10, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full p-1">
          <motion.div
            className="w-2 h-2 bg-white rounded-full mx-auto"
            animate={{
              y: [0, 16, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          />
        </div>
      </motion.div>
    </section>
  );
}
