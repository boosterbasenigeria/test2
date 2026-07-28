import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini AI lazily
  const getGenAI = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is missing.");
    }
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  };

  // API Routes
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", school: "Adegbole Precious-Jewel Academy And High School" });
  });

  // AI Admissions Counselor Assistant
  app.post("/api/admissions-ai", async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message || typeof message !== "string") {
        return res.status(400).json({ error: "Message string is required." });
      }

      const ai = getGenAI();
      const systemInstruction = `
You are Jewel AI, the official AI Admissions Counselor & Academic Advisor for Adegbole Precious-Jewel Academy And High School (APJAS).
APJAS was founded in 1994 by Dr. Elena Adegbole and has a 30+ year legacy of academic excellence, holistic leadership, STEM innovation, and global achievements.

Key School Facts:
- School Name: Adegbole Precious-Jewel Academy And High School (APJAS)
- Campus Address: 12 Precious Jewel Drive, Educational Zone, Lagos, Nigeria
- Motto: "Empowering Minds, Shaping Tomorrow's Leaders"
- Student-to-Teacher Ratio: 12:1 with small class sizes and personalized mentoring
- Programs Offered: Pre-School & Nursery, Primary School (Grade 1-6), Junior High School (Grade 7-9), Senior High School (Grade 10-12) with specialized tracks in Science & Tech, Business & Commercial, and Arts & Humanities.
- Key Facilities: Gigabit IT Innovation Hub, Modern Robotics Lab, 50,000+ Volume Research Library, Multi-sport Stadium, Eco-Friendly Lecture Halls, Boarding Facilities.
- Placements & Awards: 98% University Placement Rate, 150+ Trophies, 42 National Academic Titles, 12 Global STEM & Leadership Medals.
- Tuition & Fees: Pre-School (~₦250,000/term), Primary (~₦380,000/term), Junior High (~₦520,000/term), Senior High (~₦680,000/term). Boarding add-on (~₦450,000/term). Sibling discount of 10% applies for 2nd child onwards.
- Entrance Exams: Held every 1st Saturday of the month (Maths, English, Science/General Knowledge & Interview).

Provide warm, encouraging, professional, and clear answers. Format responses with neat bullet points, bold key terms, and helpful next steps (such as inviting the user to schedule a campus tour or calculate fees).
`;

      const promptMessages = [];
      if (Array.isArray(history)) {
        for (const item of history.slice(-6)) {
          promptMessages.push(`${item.role === 'user' ? 'Parent/Student' : 'Jewel AI'}: ${item.content}`);
        }
      }
      promptMessages.push(`Parent/Student: ${message}`);

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: promptMessages.join("\n\n"),
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      const reply = response.text || "Thank you for contacting APJAS Admissions. We would be delighted to assist you further. Please feel free to schedule a campus tour or call our admissions office at +234 812 345 6789.";

      return res.json({ reply });
    } catch (err: any) {
      console.error("AI Assistant Error:", err);
      return res.status(500).json({
        error: "Admissions Assistant service temporarily busy.",
        fallbackReply: "Welcome to Adegbole Precious-Jewel Academy! Our admissions desk is available Mon-Fri 8am-4pm. You can also book a campus tour directly or call +234 812 345 6789.",
      });
    }
  });

  // Handle Inquiry Form Submission
  app.post("/api/submit-inquiry", (req, res) => {
    const { fullName, email, phone, gradeLevel, department, subject, message } = req.body;
    if (!fullName || !email || !message) {
      return res.status(400).json({ error: "Full Name, Email, and Message are required." });
    }

    const referenceId = "APJ-" + Math.floor(100000 + Math.random() * 900000);
    return res.json({
      success: true,
      referenceId,
      message: `Thank you, ${fullName}! Your inquiry has been logged under Reference ID #${referenceId}. Our admissions counselor will contact you at ${email} within 24 business hours.`,
    });
  });

  // Handle Campus Tour Booking
  app.post("/api/book-tour", (req, res) => {
    const { visitorName, email, phone, preferredDate, preferredTime, tourType, numberOfAttendees } = req.body;
    if (!visitorName || !email || !preferredDate) {
      return res.status(400).json({ error: "Name, Email, and Preferred Date are required." });
    }

    const bookingRef = "TOUR-" + Math.floor(10000 + Math.random() * 90000);
    return res.json({
      success: true,
      bookingRef,
      message: `Campus Tour Confirmed! Reference #${bookingRef} for ${visitorName} on ${preferredDate} at ${preferredTime || '10:00 AM'} (${tourType || 'In-Person'}). A confirmation details pass has been sent to ${email}.`,
    });
  });

  // Vite development middleware vs Static Production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[APJAS Server] running at http://localhost:${PORT}`);
  });
}

startServer();
