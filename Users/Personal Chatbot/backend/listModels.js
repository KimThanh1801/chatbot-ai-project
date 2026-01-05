// import axios from "axios";
// import dotenv from "dotenv";
// dotenv.config();

// const API_KEY = process.env.GEMINI_API_KEY;

// async function listModels() {
//   if (!API_KEY) {
//     console.error("API Error: GEMINI_API_KEY is not set in your .env file.");
//     return;
//   }

//   try {
//     const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${API_KEY}`;
//     const response = await axios.get(url);

//     console.log("Available models:");
//     response.data.models.forEach(model => {
//       console.log(`- ${model.name} (${model.displayName})`);
//     });

//   } catch (err) {
//     console.error("API Error:", err.response?.data?.error?.message || err.message);
//   }
// }

// listModels();
