import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { CalendarIcon, CheckCircle, ArrowLeft, ArrowRight, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string | null;
}

const formSchema = z.object({
  serviceType: z.string().min(1, "Выберите тип услуги"),
  roomType: z.string().min(1, "Выберите тип квартиры"),
  extraRooms: z.string().optional(),
  windowsCleaning: z.string().optional(),
  date: z.date({ required_error: "Выберите дату" }),
  time: z.string().min(1, "Выберите время"),
  name: z.string().min(2, "Введите ваше имя"),
  phone: z.string().min(9, "Введите корректный номер телефона"),
  email: z.string().email("Введите корректный email").optional().or(z.literal("")),
  address: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

const serviceTypes = [
  { value: "regular", label: "Поддерживающая уборка" },
  { value: "deep", label: "Генеральная уборка" },
  { value: "renovation", label: "Уборка после ремонта" },
  { value: "mold", label: "Удаление плесени" },
  { value: "furniture", label: "Химчистка мебели" },
  { value: "laundry", label: "Стирка и глажка" },
  { value: "windows", label: "Мойка окон" },
];

const roomTypes = [
  { value: "studio", label: "Студия" },
  { value: "1room", label: "1-комнатная" },
  { value: "2room", label: "2-комнатная" },
  { value: "3room", label: "3-комнатная" },
];

const timeSlots = [
  "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"
];

// Price calculation logic
const calculatePrice = (serviceType: string, roomType: string, extraRooms: string): number => {
  const roomPricing = {
    regular: { studio: 70, "1room": 90, "2room": 120, "3room": 150 },
    deep: { studio: 100, "1room": 120, "2room": 170, "3room": 220 },
    renovation: { studio: 280, "1room": 280, "2room": 340, "3room": 400 },
    mold: { studio: 150, "1room": 150, "2room": 200, "3room": 250 },
    furniture: { studio: 100, "1room": 100, "2room": 150, "3room": 200 },
    laundry: { studio: 50, "1room": 50, "2room": 70, "3room": 90 },
    windows: { studio: 40, "1room": 50, "2room": 80, "3room": 100 },
  };

  const extraCosts = {
    regular: 30,
    deep: 50,
    renovation: 70,
    mold: 50,
    furniture: 40,
    laundry: 20,
    windows: 30,
  };

  const basePrice = roomPricing[serviceType as keyof typeof roomPricing]?.[roomType as keyof typeof roomPricing.regular] || 0;
  const extraCost = extraCosts[serviceType as keyof typeof extraCosts] || 30;
  const extra = parseInt(extraRooms || "0", 10);

  return basePrice + (extra * extraCost);
};

export default function BookingModal({ isOpen, onClose, initialService }: BookingModalProps) {
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      serviceType: initialService || "",
      roomType: "",
      extraRooms: "0",
      windowsCleaning: "",
      time: "",
      name: "",
      phone: "",
      email: "",
      address: "",
    },
  });

  const createBookingMutation = useMutation({
    mutationFn: async (data: FormData) => {
      const calculatedPrice = calculatePrice(
        data.serviceType,
        data.roomType,
        data.extraRooms || "0"
      );

      const payload = {
        serviceType: data.serviceType,
        roomType: data.roomType,
        extraRooms: data.extraRooms || "0",
        windowsCleaning: data.windowsCleaning || "",
        kitchenOnly: "",
        date: format(data.date, "yyyy-MM-dd"),
        time: data.time,
        name: data.name,
        phone: data.phone,
        email: data.email || "",
        address: data.address || "",
        totalPrice: `${calculatedPrice}₾`,
      };
      
      return await apiRequest("POST", "/api/bookings", payload);
    },
    onSuccess: () => {
      setIsSubmitted(true);
      toast({
        title: "Заявка отправлена!",
        description: "Мы свяжемся с вами в ближайшее время.",
      });
      setTimeout(() => {
        handleClose();
      }, 3000);
    },
    onError: (error: any) => {
      toast({
        title: "Ошибка",
        description: error.message || "Не удалось отправить заявку. Попробуйте еще раз.",
        variant: "destructive",
      });
    },
  });

  const totalSteps = 4;
  const progress = (step / totalSteps) * 100;

  const onSubmit = async (data: FormData) => {
    createBookingMutation.mutate(data);
  };

  const handleClose = () => {
    setIsSubmitted(false);
    setStep(1);
    form.reset();
    onClose();
  };

  const nextStep = async () => {
    let fieldsToValidate: (keyof FormData)[] = [];
    
    if (step === 1) fieldsToValidate = ["serviceType"];
    if (step === 2) fieldsToValidate = ["roomType"];
    if (step === 3) fieldsToValidate = ["date", "time"];
    
    const isValid = await form.trigger(fieldsToValidate);
    if (isValid && step < totalSteps) {
      setStep(step + 1);
    }
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        {!isSubmitted ? (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl">Заказать уборку</DialogTitle>
            </DialogHeader>

            {/* Progress bar */}
            <div className="mb-6">
              <div className="flex justify-between mb-2 text-sm text-muted-foreground">
                <span>Шаг {step} из {totalSteps}</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                    >
                      <FormField
                        control={form.control}
                        name="serviceType"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-lg font-semibold">Выберите тип услуги</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <FormControl>
                                <SelectTrigger data-testid="select-service-type">
                                  <SelectValue placeholder="Выберите услугу" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {serviceTypes.map((service) => (
                                  <SelectItem key={service.value} value={service.value}>
                                    {service.label}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-4"
                    >
                      <FormField
                        control={form.control}
                        name="roomType"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-lg font-semibold">Тип квартиры</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <FormControl>
                                <SelectTrigger data-testid="select-room-type">
                                  <SelectValue placeholder="Выберите тип квартиры" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {roomTypes.map((room) => (
                                  <SelectItem key={room.value} value={room.value}>
                                    {room.label}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="extraRooms"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Дополнительные комнаты/санузлы</FormLabel>
                            <FormControl>
                              <Input type="number" min="0" placeholder="0" {...field} data-testid="input-extra-rooms" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-4"
                    >
                      <FormField
                        control={form.control}
                        name="date"
                        render={({ field }) => (
                          <FormItem className="flex flex-col">
                            <FormLabel className="text-lg font-semibold">Дата уборки</FormLabel>
                            <Popover>
                              <PopoverTrigger asChild>
                                <FormControl>
                                  <Button
                                    variant="outline"
                                    className={cn(
                                      "w-full pl-3 text-left font-normal",
                                      !field.value && "text-muted-foreground"
                                    )}
                                    data-testid="button-select-date"
                                  >
                                    {field.value ? (
                                      format(field.value, "PPP")
                                    ) : (
                                      <span>Выберите дату</span>
                                    )}
                                    <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                  </Button>
                                </FormControl>
                              </PopoverTrigger>
                              <PopoverContent className="w-auto p-0" align="start">
                                <Calendar
                                  mode="single"
                                  selected={field.value}
                                  onSelect={field.onChange}
                                  disabled={(date) =>
                                    date < new Date() || date < new Date("1900-01-01")
                                  }
                                  initialFocus
                                />
                              </PopoverContent>
                            </Popover>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="time"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Время</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <FormControl>
                                <SelectTrigger data-testid="select-time">
                                  <SelectValue placeholder="Выберите время" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {timeSlots.map((time) => (
                                  <SelectItem key={time} value={time}>
                                    {time}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </motion.div>
                  )}

                  {step === 4 && (
                    <motion.div
                      key="step4"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-4"
                    >
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-lg font-semibold">Ваше имя *</FormLabel>
                            <FormControl>
                              <Input placeholder="Иван Иванов" {...field} data-testid="input-name" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Телефон *</FormLabel>
                            <FormControl>
                              <Input placeholder="+995 555 123 456" {...field} data-testid="input-phone" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="email@example.com" {...field} data-testid="input-email" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="address"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Адрес</FormLabel>
                            <FormControl>
                              <Textarea placeholder="Улица, дом, квартира" {...field} data-testid="input-address" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Navigation buttons */}
                <div className="flex justify-between pt-4">
                  {step > 1 && (
                    <Button type="button" variant="outline" onClick={prevStep} disabled={createBookingMutation.isPending} data-testid="button-prev">
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Назад
                    </Button>
                  )}
                  
                  <div className="ml-auto">
                    {step < totalSteps ? (
                      <Button type="button" onClick={nextStep} className="bg-tiffany-500 hover:bg-tiffany-600" disabled={createBookingMutation.isPending} data-testid="button-next">
                        Далее
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    ) : (
                      <Button 
                        type="submit" 
                        className="bg-gradient-to-r from-tiffany-500 to-tiffany-400 hover:from-tiffany-600 hover:to-tiffany-500" 
                        disabled={createBookingMutation.isPending}
                        data-testid="button-submit"
                      >
                        {createBookingMutation.isPending ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Отправка...
                          </>
                        ) : (
                          "Отправить заявку"
                        )}
                      </Button>
                    )}
                  </div>
                </div>
              </form>
            </Form>
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-12"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="w-20 h-20 bg-gradient-to-br from-tiffany-400 to-tiffany-300 rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <CheckCircle className="w-12 h-12 text-white" />
            </motion.div>
            
            <h3 className="text-2xl font-bold mb-2">Заявка отправлена!</h3>
            <p className="text-muted-foreground">
              Мы свяжемся с вами в ближайшее время для подтверждения
            </p>
          </motion.div>
        )}
      </DialogContent>
    </Dialog>
  );
}
