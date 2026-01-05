// // // index.js
// // import { GoogleAuth } from "google-auth-library";
// // import axios from "axios";
// // import path from "path";
// // import { fileURLToPath } from "url";

// // // ES module: lấy __dirname
// // const __filename = fileURLToPath(import.meta.url);
// // const __dirname = path.dirname(__filename);

// // // Model Gemini
// // const MODEL = "gemini-2.5-flash";

// // // File service account JSON
// // const KEY_FILE = path.join(__dirname, "gen-lang-client-0629696575-ea79ea50c755.json");

// // async function callGemini(promptText) {
// //   try {
// //     let auth;
// //     let client;
// //     let tokenResponse;
// //     let accessToken;

// //     try {
// //       // Tạo GoogleAuth với service account
// //       auth = new GoogleAuth({
// //         keyFile: KEY_FILE,
// //         scopes: [
// //           "https://www.googleapis.com/auth/cloud-platform",
// //           "https://www.googleapis.com/auth/ai.generativelanguage", // scope bắt buộc
// //         ],
// //       });

// //       // Lấy client và token
// //       client = await auth.getClient();
// //       tokenResponse = await client.getAccessToken();
// //       accessToken = tokenResponse?.token?.trim();

// //       if (!accessToken) throw new Error("No access token retrieved");
// //     } catch (authError) {
// //       console.error("Authentication Error:", authError.message);
// //       if (authError.message.includes("Could not refresh access token")) {
// //         console.error("This error often means the service account doesn't have the right permissions.");
// //         console.error("Please check that the service account has the 'Vertex AI User' role in your Google Cloud project.");
// //       }
// //       return; // Stop execution if authentication fails
// //     }

// //     // Gọi API Gemini
// //     const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateText`;
// //     const response = await axios.post(
// //       url,
// //       { prompt: { text: promptText } },
// //       {
// //         headers: {
// //           Authorization: `Bearer ${accessToken}`,
// //           "Content-Type": "application/json",
// //         },
// //       }
// //     );

// //     console.log("Gemini reply:", response.data?.candidates?.[0]?.output ?? "No reply received");

// //   } catch (err) {
// //     console.error("API Error:", err.response?.data?.error?.message || err.message);
// //   }
// // }

// // // Test
// // callGemini("Hello Gemini 2.5 Flash!");


// import { GoogleGenerativeAI } from "@google/generative-ai";
// import dotenv from "dotenv";

// dotenv.config();

// const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// async function callGemini(promptText) {
//   try {
//     const model = genAI.getGenerativeModel({
//       model: "gemini-2.5-flash",
//     });

//     const result = await model.generateContent(promptText);

//     console.log(
//       "Gemini reply:",
//       result.response.text()
//     );
//   } catch (err) {
//     console.error("❌ Error:", err.message);
//   }
// }

// // Test
// callGemini("Hello Gemini!");


import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Khởi tạo Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
});

// API chat
app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ reply: "Message is empty" });
    }

    const result = await model.generateContent(message);
    const reply = result.response.text();

    res.json({ reply });
  } catch (err) {
    console.error(err);
    res.status(500).json({ reply: "Lỗi khi gọi Gemini 😅" });
  }
});

// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✅ Backend running at http://localhost:${PORT}`);
});
