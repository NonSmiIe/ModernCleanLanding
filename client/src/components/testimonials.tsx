import { useState } from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const testimonials = [
  {
    id: 1,
    name: "Анна Петрова",
    rating: 5,
    text: "Превосходная работа! Команда приехала вовремя и сделала генеральную уборку моей трехкомнатной квартиры. Каждый уголок блестит. Очень рекомендую!",
    service: "Генеральная уборка",
    hasPhoto: true,
  },
  {
    id: 2,
    name: "Георгий Мамулашвили",
    rating: 5,
    text: "После ремонта квартира была в ужасном состоянии. Ребята справились на отлично - убрали всю строительную пыль и грязь. Спасибо!",
    service: "После ремонта",
    hasPhoto: true,
  },
  {
    id: 3,
    name: "Мария Иванова",
    rating: 5,
    text: "Пользуюсь услугами поддерживающей уборки уже полгода. Всегда приходят одни и те же специалисты, работают аккуратно и качественно.",
    service: "Поддерживающая уборка",
    hasPhoto: false,
  },
  {
    id: 4,
    name: "Давид Гогия",
    rating: 5,
    text: "Отличная химчистка дивана! Удалили все пятна, которые я считал безнадежными. Диван как новый!",
    service: "Химчистка мебели",
    hasPhoto: true,
  },
  {
    id: 5,
    name: "Елена Соколова",
    rating: 5,
    text: "Очень довольна сервисом. Экологичные средства, профессиональный подход. Буду обращаться еще!",
    service: "Генеральная уборка",
    hasPhoto: false,
  },
  {
    id: 6,
    name: "Тамара Чхеидзе",
    rating: 5,
    text: "Заказывала мойку окон в трехкомнатной квартире. Работали два специалиста, справились быстро и качественно. Окна сияют!",
    service: "Мойка окон",
    hasPhoto: true,
  },
];

export default function Testimonials() {
  const [filter, setFilter] = useState<"all" | "photo" | "video">("all");

  const filteredTestimonials = testimonials.filter((t) => {
    if (filter === "all") return true;
    if (filter === "photo") return t.hasPhoto;
    return false; // No video testimonials yet
  });

  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Отзывы наших <span className="bg-gradient-to-r from-tiffany-500 to-tiffany-300 bg-clip-text text-transparent">клиентов</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Более 1000 довольных клиентов доверяют нам чистоту своих домов
          </p>

          <Tabs value={filter} onValueChange={(v) => setFilter(v as any)} className="max-w-md mx-auto">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="all" data-testid="tab-all">Все отзывы</TabsTrigger>
              <TabsTrigger value="photo" data-testid="tab-photo">С фото</TabsTrigger>
              <TabsTrigger value="video" data-testid="tab-video">Видео</TabsTrigger>
            </TabsList>
          </Tabs>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTestimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="p-6 hover-elevate h-full flex flex-col" data-testid={`card-testimonial-${testimonial.id}`}>
                <div className="flex items-start gap-4 mb-4">
                  <Avatar>
                    <AvatarFallback className="bg-gradient-to-br from-tiffany-400 to-tiffany-300 text-white font-bold">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1">
                    <h4 className="font-semibold mb-1" data-testid={`text-name-${testimonial.id}`}>{testimonial.name}</h4>
                    <div className="flex items-center gap-1 mb-2">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                      ))}
                    </div>
                  </div>

                  <Quote className="w-8 h-8 text-tiffany-200 flex-shrink-0" />
                </div>

                <p className="text-muted-foreground mb-4 flex-1" data-testid={`text-review-${testimonial.id}`}>
                  {testimonial.text}
                </p>

                <div className="inline-flex items-center gap-2 px-3 py-1 bg-tiffany-50 text-tiffany-700 rounded-full text-sm w-fit">
                  {testimonial.service}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="flex flex-wrap justify-center items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                ))}
              </div>
              <span className="font-semibold">4.9/5 на Google</span>
            </div>
            <div className="w-px h-8 bg-border" />
            <div className="flex items-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                ))}
              </div>
              <span className="font-semibold">5.0/5 на Facebook</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
