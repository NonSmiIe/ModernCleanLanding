import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Home, Users, Building2, Plus } from "lucide-react";

interface PricingProps {
  onBookingClick: (service?: string) => void;
}

const roomTypes = [
  { id: "studio", label: "Студия", icon: Home, price: { regular: 70, deep: 100 } },
  { id: "1room", label: "1-комн.", icon: Home, price: { regular: 90, deep: 120 } },
  { id: "2room", label: "2-комн.", icon: Users, price: { regular: 120, deep: 170 } },
  { id: "3room", label: "3-комн.", icon: Building2, price: { regular: 150, deep: 220 } },
];

const renovationPricing = [
  { rooms: "1-комн.", price: 280 },
  { rooms: "2-комн.", price: 340 },
  { rooms: "3-комн.", price: 400 },
];

export default function Pricing({ onBookingClick }: PricingProps) {
  const [selectedRoom, setSelectedRoom] = useState("studio");
  const [serviceType, setServiceType] = useState<"regular" | "deep" | "renovation">("deep");
  const [extraRooms, setExtraRooms] = useState(0);

  const calculatePrice = () => {
    if (serviceType === "renovation") {
      const basePrice = renovationPricing.find((_, idx) => 
        idx === roomTypes.findIndex(r => r.id === selectedRoom)
      )?.price || 280;
      return basePrice + (extraRooms * 70);
    }
    
    const room = roomTypes.find(r => r.id === selectedRoom);
    if (!room) return 0;
    
    const basePrice = room.price[serviceType];
    const extraCost = serviceType === "regular" ? 30 : 50;
    return basePrice + (extraRooms * extraCost);
  };

  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white" id="pricing">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-tiffany-500 to-tiffany-300 bg-clip-text text-transparent">Калькулятор</span> стоимости
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Рассчитайте стоимость уборки для вашей квартиры
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-5xl mx-auto"
        >
          <Card className="p-8">
            {/* Service Type Tabs */}
            <Tabs value={serviceType} onValueChange={(v) => setServiceType(v as any)} className="mb-8">
              <TabsList className="grid w-full grid-cols-3 h-auto p-1">
                <TabsTrigger value="regular" className="py-3" data-testid="tab-regular">
                  Поддерживающая
                </TabsTrigger>
                <TabsTrigger value="deep" className="py-3" data-testid="tab-deep">
                  Генеральная
                </TabsTrigger>
                <TabsTrigger value="renovation" className="py-3" data-testid="tab-renovation">
                  После ремонта
                </TabsTrigger>
              </TabsList>

              <TabsContent value="regular" className="mt-8">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Выберите тип квартиры:</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {roomTypes.map((room) => {
                        const Icon = room.icon;
                        return (
                          <button
                            key={room.id}
                            onClick={() => setSelectedRoom(room.id)}
                            className={`p-4 rounded-lg border-2 transition-all duration-300 hover-elevate ${
                              selectedRoom === room.id
                                ? 'border-tiffany-500 bg-tiffany-50'
                                : 'border-gray-200 hover:border-tiffany-300'
                            }`}
                            data-testid={`button-room-${room.id}`}
                          >
                            <Icon className={`w-8 h-8 mx-auto mb-2 ${selectedRoom === room.id ? 'text-tiffany-500' : 'text-gray-400'}`} />
                            <div className="text-sm font-medium">{room.label}</div>
                            <div className="text-xs text-muted-foreground mt-1">{room.price.regular}₾</div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-4">Дополнительные опции:</h3>
                    <div className="flex items-center gap-4">
                      <span className="text-sm">Доп. комната/санузел (+30₾):</span>
                      <div className="flex items-center gap-2">
                        <Button 
                          variant="outline" 
                          size="icon"
                          onClick={() => setExtraRooms(Math.max(0, extraRooms - 1))}
                          data-testid="button-extra-minus"
                        >
                          -
                        </Button>
                        <span className="w-8 text-center font-semibold" data-testid="text-extra-rooms">{extraRooms}</span>
                        <Button 
                          variant="outline" 
                          size="icon"
                          onClick={() => setExtraRooms(extraRooms + 1)}
                          data-testid="button-extra-plus"
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="deep" className="mt-8">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Выберите тип квартиры:</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {roomTypes.map((room) => {
                        const Icon = room.icon;
                        return (
                          <button
                            key={room.id}
                            onClick={() => setSelectedRoom(room.id)}
                            className={`p-4 rounded-lg border-2 transition-all duration-300 hover-elevate ${
                              selectedRoom === room.id
                                ? 'border-gold bg-gold/10'
                                : 'border-gray-200 hover:border-gold/50'
                            }`}
                            data-testid={`button-room-${room.id}`}
                          >
                            <Icon className={`w-8 h-8 mx-auto mb-2 ${selectedRoom === room.id ? 'text-gold' : 'text-gray-400'}`} />
                            <div className="text-sm font-medium">{room.label}</div>
                            <div className="text-xs text-muted-foreground mt-1">{room.price.deep}₾</div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-4">Дополнительные опции:</h3>
                    <div className="space-y-3">
                      <div className="flex items-center gap-4">
                        <span className="text-sm flex-1">Доп. комната/санузел (+50₾):</span>
                        <div className="flex items-center gap-2">
                          <Button 
                            variant="outline" 
                            size="icon"
                            onClick={() => setExtraRooms(Math.max(0, extraRooms - 1))}
                            data-testid="button-extra-minus"
                          >
                            -
                          </Button>
                          <span className="w-8 text-center font-semibold" data-testid="text-extra-rooms">{extraRooms}</span>
                          <Button 
                            variant="outline" 
                            size="icon"
                            onClick={() => setExtraRooms(extraRooms + 1)}
                            data-testid="button-extra-plus"
                          >
                            <Plus className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      <div className="text-sm text-muted-foreground pl-4">
                        • Мойка окон: 8₾/м²
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="renovation" className="mt-8">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Выберите тип квартиры:</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {renovationPricing.map((item, idx) => (
                        <button
                          key={idx}
                          onClick={() => setSelectedRoom(roomTypes[idx].id)}
                          className={`p-6 rounded-lg border-2 transition-all duration-300 hover-elevate ${
                            selectedRoom === roomTypes[idx].id
                              ? 'border-coral bg-coral/10'
                              : 'border-gray-200 hover:border-coral/50'
                          }`}
                          data-testid={`button-room-${roomTypes[idx].id}`}
                        >
                          <div className="text-lg font-medium mb-2">{item.rooms} квартира</div>
                          <div className="text-2xl font-bold text-coral">{item.price}₾</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-4">Дополнительные опции:</h3>
                    <div className="space-y-3">
                      <div className="flex items-center gap-4">
                        <span className="text-sm flex-1">Доп. комната/санузел (+70₾):</span>
                        <div className="flex items-center gap-2">
                          <Button 
                            variant="outline" 
                            size="icon"
                            onClick={() => setExtraRooms(Math.max(0, extraRooms - 1))}
                            data-testid="button-extra-minus"
                          >
                            -
                          </Button>
                          <span className="w-8 text-center font-semibold" data-testid="text-extra-rooms">{extraRooms}</span>
                          <Button 
                            variant="outline" 
                            size="icon"
                            onClick={() => setExtraRooms(extraRooms + 1)}
                            data-testid="button-extra-plus"
                          >
                            <Plus className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      <div className="text-sm text-muted-foreground pl-4">
                        • Мойка окон: 18₾/м²
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>

            {/* Price Display */}
            <div className="bg-gradient-to-r from-tiffany-50 to-tiffany-100 rounded-xl p-8 text-center">
              <div className="text-sm text-muted-foreground mb-2">Итоговая стоимость:</div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={calculatePrice()}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-5xl font-bold bg-gradient-to-r from-tiffany-600 to-tiffany-400 bg-clip-text text-transparent mb-6"
                  data-testid="text-total-price"
                >
                  {calculatePrice()}₾
                </motion.div>
              </AnimatePresence>
              <Button 
                size="lg"
                className="bg-gradient-to-r from-tiffany-500 to-tiffany-400 hover:from-tiffany-600 hover:to-tiffany-500 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                onClick={() => onBookingClick(serviceType)}
                data-testid="button-book-now"
              >
                Заказать уборку
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
