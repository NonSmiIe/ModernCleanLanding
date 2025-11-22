import { motion } from "framer-motion";
import { Sparkles, Mail, Phone, MapPin, Facebook, Instagram, Send, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface FooterProps {
  onBookingClick: (service?: string) => void;
}

export default function Footer({ onBookingClick }: FooterProps) {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const newsletterMutation = useMutation({
    mutationFn: async (email: string) => {
      return await apiRequest("POST", "/api/newsletters", { email });
    },
    onSuccess: () => {
      setEmail("");
      toast({
        title: "Подписка оформлена!",
        description: "Вы будете получать наши специальные предложения.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Ошибка",
        description: error.message || "Не удалось оформить подписку.",
        variant: "destructive",
      });
    },
  });

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      newsletterMutation.mutate(email);
    }
  };

  return (
    <footer className="bg-gradient-to-br from-navy-dark via-navy to-tiffany-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Column 1: Logo & tagline */}
          <div>
            <motion.div
              className="flex items-center gap-2 mb-4"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-10 h-10 bg-gradient-to-br from-tiffany-400 to-tiffany-300 rounded-full flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold">Волшебная уборка</span>
            </motion.div>
            <p className="text-white/80 text-sm">
              Профессиональные клининговые услуги в Тбилиси. Чистота, качество, забота.
            </p>
          </div>

          {/* Column 2: Quick links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Быстрые ссылки</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button 
                  onClick={() => {
                    const section = document.getElementById('services');
                    section?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="text-white/80 hover:text-white transition-colors hover-elevate"
                  data-testid="link-services"
                >
                  Услуги
                </button>
              </li>
              <li>
                <button 
                  onClick={() => {
                    const section = document.getElementById('pricing');
                    section?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="text-white/80 hover:text-white transition-colors hover-elevate"
                  data-testid="link-pricing"
                >
                  Цены
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onBookingClick()}
                  className="text-white/80 hover:text-white transition-colors hover-elevate"
                  data-testid="link-booking"
                >
                  Заказать уборку
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact info */}
          <div>
            <h3 className="text-lg font-bold mb-4">Контакты</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-tiffany-300" />
                <a href="tel:+995555123456" className="text-white/80 hover:text-white transition-colors" data-testid="link-phone">
                  +995 555 123 456
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-tiffany-300" />
                <a href="mailto:info@cleaning.ge" className="text-white/80 hover:text-white transition-colors" data-testid="link-email">
                  info@cleaning.ge
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-tiffany-300 mt-1" />
                <span className="text-white/80">Тбилиси, Грузия</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h3 className="text-lg font-bold mb-4">Новости и скидки</h3>
            <p className="text-sm text-white/80 mb-4">
              Подпишитесь на рассылку и получайте специальные предложения
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
              <Input
                type="email"
                placeholder="Ваш email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                required
                disabled={newsletterMutation.isPending}
                data-testid="input-newsletter"
              />
              <Button 
                type="submit" 
                size="icon"
                className="bg-tiffany-500 hover:bg-tiffany-600 flex-shrink-0"
                disabled={newsletterMutation.isPending}
                data-testid="button-newsletter"
              >
                {newsletterMutation.isPending ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
              </Button>
            </form>
          </div>
        </div>

        {/* Social media & bottom bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-white/60">
              © 2024 Волшебная уборка. Все права защищены.
            </div>

            <div className="flex items-center gap-4">
              <motion.a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover-elevate transition-all duration-300"
                whileHover={{ y: -4 }}
                data-testid="link-facebook"
              >
                <Facebook className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover-elevate transition-all duration-300"
                whileHover={{ y: -4 }}
                data-testid="link-instagram"
              >
                <Instagram className="w-5 h-5" />
              </motion.a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
