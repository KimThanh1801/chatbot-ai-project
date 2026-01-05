import { Routes, Route } from "react-router-dom";
import HomePage from "./HomePage";
import ProfilePage from "./components/profile/profile";
import ChatBot from "./components/chat-box";
import Footer from "./share/footer";
import Header from "./share/header";
import RegisterPage from "./components/auth/register/registerPage";
import LoginPage from "./components/auth/login/loginPage";
import ChatPage from "./components/chat/chat";

export default function App() {
  return (
    <>
    <Header/>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/chat" element={<ChatPage />} />
        <Route path="/auth/login" element={<LoginPage />} />
        <Route path="/auth/register" element={<RegisterPage />} />
      </Routes>

      <ChatBot />
      <Footer />
    </>
  );
}
