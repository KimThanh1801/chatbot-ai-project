// import { GoogleAuth } from "google-auth-library";
// import path from "path";
// import { fileURLToPath } from "url";

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);
// const KEY_FILE = path.join(__dirname, "gen-lang-client-0629696575-ea79ea50c755.json");

// async function testToken() {
//     try {
//         const auth = new GoogleAuth({
//             keyFile: KEY_FILE,
//             scopes: ["https://www.googleapis.com/auth/ai.generativelanguage"]
//         });
//         const client = await auth.getClient();
//         const token = await client.getAccessToken();
//         console.log("Access token:", token?.token);
//     } catch (err) {
//         console.error("Error getting token:", err);
//     }
// }

// testToken();
