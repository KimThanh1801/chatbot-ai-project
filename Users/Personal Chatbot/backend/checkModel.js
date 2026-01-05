import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function test() {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

    const result = await model.generateContent("Hello!");
    const response = result.response.text();

    console.log("✅ Gemini trả lời:");
    console.log(response);
  } catch (err) {
    console.error("❌ Lỗi:", err);
  }
}

test();
