import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
import { sendEmail } from "./email.tsx";

const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-82fdcca7/health", (c) => {
  return c.json({ status: "ok" });
});

// Booking form endpoint
app.post("/make-server-82fdcca7/booking", async (c) => {
  try {
    const body = await c.req.json();
    
    // Validate required fields
    if (!body.name || !body.email || !body.phone) {
      return c.json({ error: "Missing required fields" }, 400);
    }

    // Send email via GoDaddy SMTP
    await sendEmail({
      type: 'booking',
      name: body.name,
      email: body.email,
      phone: body.phone,
      tour: body.tour,
      date: body.date,
      guests: body.guests,
      pickupLocation: body.pickupLocation,
      specialRequests: body.specialRequests,
    });

    return c.json({ 
      success: true, 
      message: "Booking request sent successfully" 
    });
    
  } catch (error) {
    console.error("Booking submission error:", error);
    return c.json({ 
      error: "Failed to send booking request",
      details: error.message 
    }, 500);
  }
});

// Contact form endpoint
app.post("/make-server-82fdcca7/contact", async (c) => {
  try {
    const body = await c.req.json();
    
    // Validate required fields
    if (!body.name || !body.email) {
      return c.json({ error: "Missing required fields" }, 400);
    }

    // Send email via GoDaddy SMTP
    await sendEmail({
      type: 'contact',
      name: body.name,
      email: body.email,
      phone: body.phone || '',
      message: body.message,
    });

    return c.json({ 
      success: true, 
      message: "Contact message sent successfully" 
    });
    
  } catch (error) {
    console.error("Contact form submission error:", error);
    return c.json({ 
      error: "Failed to send contact message",
      details: error.message 
    }, 500);
  }
});

Deno.serve(app.fetch);