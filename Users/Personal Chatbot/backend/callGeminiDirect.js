// import { GoogleAuth } from "google-auth-library";
// import axios from "axios";
// import path from "path";
// import { fileURLToPath } from "url";

// // __dirname cho ES module
// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// const MODEL = "gemini-2.5-flash";

// async function callGemini(promptText) {
//     try {
//         // GoogleAuth tự lấy từ GOOGLE_APPLICATION_CREDENTIALS
//         const keyFilePath = path.join(__dirname, "gen-lang-client-0629696575-ea79ea50c755.json");
//         const auth = new GoogleAuth({
//             keyFile: keyFilePath,
//             scopes: ["https://www.googleapis.com/auth/ai.generativelanguage"],
//         });

//         const client = await auth.getClient();
//         const tokenResponse = await client.getAccessToken();
//         const accessToken = tokenResponse?.token?.trim();

//         if (!accessToken) throw new Error("No access token retrieved");

//         const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateText`;

//         const response = await axios.post(
//             url,
//             { prompt: { text: promptText } },
//             {
//                 headers: {
//                     Authorization: `Bearer ${accessToken}`,
//                     "Content-Type": "application/json",
//                 },
//             }
//         );

//         console.log("Gemini reply:", response.data?.candidates?.[0]?.output ?? "No reply received");
//     } catch (err) {
//         console.error("API Error:", err.response?.data?.error?.message || err.message);
//     }
// }

// // Test
// callGemini("Hello Gemini 2.5 Flash!");
