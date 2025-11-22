import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertBookingSchema, insertNewsletterSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Booking endpoint
  app.post("/api/bookings", async (req, res) => {
    try {
      // Validate request body
      const validatedData = insertBookingSchema.parse(req.body);
      
      // Create booking
      const booking = await storage.createBooking(validatedData);
      
      res.status(201).json({ 
        success: true, 
        booking,
        message: "Заявка успешно отправлена! Мы свяжемся с вами в ближайшее время." 
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          error: "Некорректные данные", 
          details: error.errors 
        });
      } else {
        console.error("Error creating booking:", error);
        res.status(500).json({ 
          success: false, 
          error: "Ошибка при создании заявки" 
        });
      }
    }
  });

  // Get all bookings (admin endpoint)
  app.get("/api/bookings", async (_req, res) => {
    try {
      const bookings = await storage.getAllBookings();
      res.json({ success: true, bookings });
    } catch (error) {
      console.error("Error fetching bookings:", error);
      res.status(500).json({ 
        success: false, 
        error: "Ошибка при получении заявок" 
      });
    }
  });

  // Newsletter signup endpoint
  app.post("/api/newsletters", async (req, res) => {
    try {
      // Validate request body
      const validatedData = insertNewsletterSchema.parse(req.body);
      
      // Check if email already exists
      const existing = await storage.getNewsletterByEmail(validatedData.email);
      if (existing) {
        return res.status(409).json({ 
          success: false, 
          error: "Этот email уже подписан на рассылку" 
        });
      }
      
      // Create newsletter subscription
      const newsletter = await storage.createNewsletter(validatedData);
      
      res.status(201).json({ 
        success: true, 
        newsletter,
        message: "Спасибо за подписку! Вы будете получать наши специальные предложения." 
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          error: "Некорректный email", 
          details: error.errors 
        });
      } else {
        console.error("Error creating newsletter subscription:", error);
        res.status(500).json({ 
          success: false, 
          error: "Ошибка при подписке на рассылку" 
        });
      }
    }
  });

  // Get all newsletter subscriptions (admin endpoint)
  app.get("/api/newsletters", async (_req, res) => {
    try {
      const newsletters = await storage.getAllNewsletters();
      res.json({ success: true, newsletters });
    } catch (error) {
      console.error("Error fetching newsletters:", error);
      res.status(500).json({ 
        success: false, 
        error: "Ошибка при получении подписок" 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
