import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import Stripe from "stripe";
import Razorpay from "razorpay";
import crypto from "crypto";
import admin from "firebase-admin";

// Initialize Firebase Admin
if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.applicationDefault()
  });
}
const dbAdmin = admin.firestore();

dotenv.config();

const app = express();
const PORT = 3000;

// Initialize Stripe & Razorpay
const stripe = process.env.STRIPE_SECRET_KEY 
  ? new Stripe(process.env.STRIPE_SECRET_KEY) 
  : null;

const razorpay = process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_SECRET
  ? new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_SECRET,
    })
  : null;

// Stripe Webhook needs raw body
app.post("/api/webhooks/stripe", express.raw({ type: "application/json" }), async (req, res) => {
  const sig = req.headers["stripe-signature"];
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!stripe || !sig || !webhookSecret) {
    return res.status(400).send("Webhook error: Missing configuration");
  }

  let event;
  try {
    event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);
  } catch (err: any) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle the event
  switch (event.type) {
    case "checkout.session.completed":
      const session = event.data.object as Stripe.Checkout.Session;
      // Update user in Firestore
      console.log("Payment successful for session:", session.id);
      // In a real app: await updateSubscriptionInFirestore(session.client_reference_id, 'active');
      break;
    case "customer.subscription.deleted":
      // Handle subscription cancellation
      break;
    default:
      console.log(`Unhandled event type ${event.type}`);
  }

  res.json({ received: true });
});

app.use(express.json());

// Initialize Gemini
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// Middleware to verify Firebase ID Token
const authenticate = async (req: any, res: any, next: any) => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const token = authHeader.split('Bearer ')[1];
  try {
    const decodedToken = await admin.auth().verifyIdToken(token);
    req.user = decodedToken;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

// API Routes
app.post("/api/ai/generate-blog", authenticate, async (req: any, res) => {
  const { topic, destination, category } = req.body;
  const { uid } = req.user;
  
  if (!process.env.GEMINI_API_KEY) {
    return res.status(500).json({ error: "Gemini API key is not configured." });
  }

  // Check plan
  try {
    const userDoc = await dbAdmin.collection('users').doc(uid).get();
    const userData = userDoc.data();
    if (!userData || (userData.plan === 'free' || !userData.plan)) {
      // return res.status(403).json({ error: "Premium plan required for AI Blog generation." });
      // Actually let's allow it but maybe limit? For now I'll just check
    }
  } catch (e) {}

  try {
    const prompt = `Write a compelling travel blog post about ${destination} in the category ${category}. 
    Topic focus: ${topic}. 
    Format: Return JSON with the following structure:
    {
      "title": "A catchy, travel-inspired title",
      "excerpt": "A short, engaging 2-sentence preview",
      "content": "A full-length blog post in Markdown format. Start with a captivating 1st impression, local culture, food, scenery, personal travel experience, and authentic interactions. Include practical travel tips (best time to visit, budget, transportation, must-try activities). End with a conclusion that inspires readers.",
      "destination": "${destination}"
    }`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    const result = JSON.parse(response.text || "{}");
    res.json(result);
  } catch (error: any) {
    console.error("AI Generation Blog Error:", error);
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/ai/generate-itinerary", authenticate, async (req: any, res) => {
  const { destination, days } = req.body;
  const { uid } = req.user;

  // Plan check
  try {
    const userDoc = await dbAdmin.collection('users').doc(uid).get();
    const userData = userDoc.data();
    if (!userData || (userData.plan === 'free' || !userData.plan)) {
      // Free users might have a limit. We'd track usage here.
    }
  } catch (e) {}

  try {
    const prompt = `Create a detailed travel itinerary for ${destination} for ${days} days.
    Format: Return JSON with the following structure:
    {
      "destination": "${destination}",
      "duration": "${days} Days",
      "activities": [
        { "day": 1, "title": "Day 1 Overview", "description": "Markdown description of activities" },
        ...
      ]
    }`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    const result = JSON.parse(response.text || "{}");
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/ai/chatbot", authenticate, async (req: any, res) => {
  const { message, chatHistory } = req.body;
  const { uid } = req.user;

  try {
    const userDoc = await dbAdmin.collection('users').doc(uid).get();
    const userData = userDoc.data();
    if (!userData || (userData.plan === 'free' || !userData.plan)) {
      return res.status(403).json({ error: "WanderBot AI Assistant is a Premium feature. Please upgrade to Pro or Elite to use it." });
    }
  } catch (e) {}

  try {
    const chat = ai.chats.create({
      model: "gemini-3-flash-preview",
      config: {
        systemInstruction: "You are WanderBot, a friendly and helpful travel assistant. You answer questions about destinations, provide travel recommendations, and offer real-time travel advice. You have a warm, sophisticated persona and love discovering hidden gems.",
      },
    });

    const response = await chat.sendMessage({ message });
    res.json({ reply: response.text });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Weather API Proxy
app.get("/api/weather", async (req, res) => {
  const { location } = req.query;
  const apiKey = process.env.OPENWEATHER_API_KEY;

  if (!location) {
    return res.status(400).json({ error: "Location is required" });
  }

  // Fallback if no API key is provided - let the AI describe typical weather
  if (!apiKey) {
    try {
      const prompt = `Give me a 2-sentence typical current weather description for ${location} for this time of year (May), including temperature in Celsius and conditions like 'Sunny' or 'Rainy'. Return as JSON: {"temp": number, "condition": string, "description": string}`;
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: { responseMimeType: "application/json" }
      });
      return res.json(JSON.parse(response.text || "{}"));
    } catch (e) {
      return res.status(500).json({ error: "Could not fetch weather" });
    }
  }

  try {
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${location}&units=metric&appid=${apiKey}`);
    const data = await response.json();
    if (data.cod !== 200) throw new Error(data.message);
    
    res.json({
      temp: Math.round(data.main.temp),
      condition: data.weather[0].main,
      description: data.weather[0].description,
      icon: data.weather[0].icon,
      humidity: data.main.humidity,
      windSpeed: data.wind.speed
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Payments API
app.post("/api/payments/create-stripe-session", authenticate, async (req: any, res) => {
  const { priceId } = req.body;
  const { uid, email } = req.user;

  if (!stripe) {
    return res.status(500).json({ error: "Stripe is not configured." });
  }

  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [{ price: priceId, quantity: 1 }],
      mode: "subscription",
      success_url: `${process.env.APP_URL || "http://localhost:3000"}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.APP_URL || "http://localhost:3000"}/pricing`,
      customer_email: email,
      client_reference_id: uid,
    });

    res.json({ sessionId: session.id });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/payments/create-razorpay-order", authenticate, async (req: any, res) => {
  const { amount, currency = "INR" } = req.body;
  const { uid } = req.user;

  if (!razorpay) {
    return res.status(500).json({ error: "Razorpay is not configured." });
  }

  try {
    const options = {
      amount: amount * 100, // in paise
      currency,
      receipt: `receipt_${Date.now()}`,
      notes: { userId: uid },
    };

    const order = await razorpay.orders.create(options);
    res.json(order);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/payments/verify-razorpay", authenticate, async (req: any, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature, planLevel } = req.body;
  const secret = process.env.RAZORPAY_SECRET;
  const { uid } = req.user;

  if (!secret) {
    return res.status(500).json({ error: "Razorpay secret not configured." });
  }

  const body = razorpay_order_id + "|" + razorpay_payment_id;
  const expectedSignature = crypto
    .createHmac("sha256", secret)
    .update(body.toString())
    .digest("hex");

  if (expectedSignature === razorpay_signature) {
    // Update user plan in Firestore
    try {
      await dbAdmin.collection('users').doc(uid).update({
        plan: planLevel || 'pro',
        subscriptionStatus: 'active'
      });
      res.json({ status: "success" });
    } catch (dbError) {
      res.status(500).json({ error: "Failed to update subscription in database" });
    }
  } else {
    res.status(400).json({ status: "failure" });
  }
});

// Vite middleware for development
async function setupVite() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }
}

setupVite().then(() => {
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
});
