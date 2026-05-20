import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Use JSON payload up to 10MB to accept base64 image strings
  app.use(express.json({ limit: '10mb' }));

  // API route for processing a receipt via Gemini
  app.post("/api/scan-receipt", async (req, res) => {
    try {
      const authHeader = req.headers.authorization;
      // Depending on auth strategy, we might check it. Here we just take the data.
      const { imageBase64, mimeType } = req.body;

      if (!imageBase64 || !mimeType) {
        return res.status(400).json({ error: "Missing imageBase64 or mimeType" });
      }

      if (!process.env.GEMINI_API_KEY) {
        throw new Error("GEMINI_API_KEY is missing");
      }

      const ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: {
          parts: [
            {
              inlineData: {
                data: imageBase64.replace(/^data:image\/\w+;base64,/, ''),
                mimeType: mimeType
              }
            },
            {
              text: "Extract information STRICTLY AND ONLY from the provided receipt image. DO NOT make up, guess, or hallucinate any information. If a merchant name, date, or item is not clearly visible in the image, leave it empty or exclude it. List the exact items purchased and their corresponding prices as seen on the receipt. Ensure the total amount matches the receipt exactly. Note that it might be in Mongolian or English. Provide output strictly as a JSON matching the requested schema."
            }
          ]
        },
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              merchant: { type: Type.STRING, description: "Name of the merchant/store" },
              amount: { type: Type.NUMBER, description: "Total amount billed" },
              date: { type: Type.STRING, description: "Date of transaction in YYYY-MM-DD" },
              category: { type: Type.STRING, description: "Suggested category (e.g. Хоол, Унаа, Дэлгүүр, Бусад)" },
              items: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING, description: "Name of the item" },
                    price: { type: Type.NUMBER, description: "Price of the item" }
                  }
                }
              }
            },
            required: ["merchant", "amount", "date", "category", "items"]
          }
        }
      });

      const text = response.text ? response.text.trim() : '{}';
      const parsedData = JSON.parse(text);

      res.status(200).json(parsedData);
    } catch (error: any) {
      console.error("Error spanning receipt parsing:", error);
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/assistant", async (req, res) => {
    try {
      const { message, history, userData } = req.body;
      if (!message) {
        return res.status(400).json({ error: "Missing message" });
      }

      const ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } }
      });

      const contents = history ? history : [];
      contents.push({ role: "user", parts: [{ text: message }] });

      let systemInstructionText = "You are a helpful and intelligent AI financial assistant for a personal finance tracker app. Your goal is to provide insightful answers about budgeting, spending, and saving money. Answer in Mongolian since the app is mostly in Mongolian, or in the language the user chooses.";
      
      if (userData) {
        systemInstructionText += `\n\nЭнэ бол хэрэглэгчийн санхүүгийн өгөгдөл (JSON форматтай): \n${JSON.stringify(userData, null, 2)}\nДээрх мэдээлэлд үндэслэн зөвлөгөө, тооцоолол хийж өгнө үү.`;
      }

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: contents,
        config: {
          systemInstruction: systemInstructionText,
        }
      });

      res.status(200).json({ response: response.text });
    } catch (error: any) {
      console.error("Error spanning AI assistant:", error);
      res.status(500).json({ error: error.message });
    }
  });

  // Vite middleware for development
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

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
