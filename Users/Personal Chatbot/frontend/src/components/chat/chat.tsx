import { useState, useRef, useEffect } from "react"
import axios from "axios"
import { MessageCircle, Send, Loader } from "lucide-react"
import { Link } from "react-router-dom";

interface Message {
  sender: "user" | "bot"
  text: string
}

export default function ChatPage() {
  const [input, setInput] = useState("")
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, loading])

  const sendMessage = async () => {
    if (!input.trim()) return

    const userMsg: Message = { sender: "user", text: input }
    setMessages((prev) => [...prev, userMsg])
    setInput("")
    setLoading(true)

    try {
      const res = await axios.post("http://localhost:5000/api/chat", {
        message: input,
      })

      setMessages((prev) => [...prev, { sender: "bot", text: res.data.reply }])
    } catch {
      setMessages((prev) => [...prev, { sender: "bot", text: "❌ Lỗi khi gọi API. Vui lòng thử lại." }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-bold text-xl text-indigo-600">
            <MessageCircle size={24} />
            AI Chat
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/" className="text-slate-600 hover:text-slate-900 transition-colors">
              Home
            </Link>
            <Link to="/profile" className="text-slate-600 hover:text-slate-900 transition-colors">
              Profile
            </Link>
          </div>
        </div>
      </nav>

      {/* Chat Container */}
      <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 pt-20">
        <div className="max-w-4xl mx-auto h-[calc(100vh-80px)] flex flex-col">
          {/* Header */}
          <div className="bg-gradient-to-r from-indigo-500 to-indigo-600 text-white px-6 py-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">🤖</div>
            <div>
              <h1 className="text-2xl font-bold">Gemini Chat</h1>
              <p className="text-indigo-100 text-sm">Trợ lý AI thông minh</p>
            </div>
          </div>

          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4 scroll-smooth">
            {messages.length === 0 && (
              <div className="h-full flex flex-col items-center justify-center text-center text-slate-500">
                <MessageCircle size={56} className="text-slate-300 mb-4" />
                <p className="text-lg font-semibold">Bắt đầu cuộc trò chuyện</p>
                <p className="text-sm mt-2">Hãy hỏi Gemini bất kỳ câu hỏi nào để bắt đầu</p>
              </div>
            )}

            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-lg px-6 py-3 rounded-2xl text-base leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-indigo-500 text-white rounded-br-none shadow-md"
                      : "bg-white text-slate-800 border border-slate-200 rounded-bl-none shadow-sm"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="bg-white text-slate-800 border border-slate-200 px-6 py-3 rounded-2xl rounded-bl-none shadow-sm flex items-center gap-3">
                  <Loader size={18} className="animate-spin text-indigo-500" />
                  <span className="text-base">Gemini đang trả lời...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="border-t border-slate-200 p-6 bg-white">
            <div className="flex gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                placeholder="Nhập tin nhắn..."
                className="flex-1 px-4 py-3 rounded-full border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-slate-50 placeholder-slate-400"
                disabled={loading}
              />
              <button
                onClick={sendMessage}
                disabled={loading || !input.trim()}
                className="bg-indigo-500 hover:bg-indigo-600 disabled:bg-slate-300 text-white p-3 rounded-full transition-all duration-200 hover:scale-110 flex items-center justify-center"
                aria-label="Send message"
              >
                <Send size={20} />
              </button>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
