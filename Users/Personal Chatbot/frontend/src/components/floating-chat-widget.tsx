"use client"

import { useState, useRef, useEffect } from "react"
import axios from "axios"
import { MessageCircle, Send, X, Loader } from "lucide-react"

interface Message {
  sender: "user" | "bot"
  text: string
}

export function FloatingChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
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
      <div className="fixed bottom-6 right-6 z-50 font-sans">
        {isOpen ? (
          // Chat Window
          <div className="w-96 h-[600px] rounded-2xl shadow-2xl bg-white border border-slate-200 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
            {/* Header */}
            <div className="bg-gradient-to-r from-indigo-500 to-indigo-600 text-white px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-lg">🤖</div>
                <div>
                  <h3 className="font-bold text-base">Gemini Chat</h3>
                  <p className="text-indigo-100 text-xs">Trợ lý AI thông minh</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-white/20 rounded-lg transition-colors"
                aria-label="Close chat"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages Container */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 scroll-smooth bg-slate-50">
              {messages.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center text-center text-slate-500">
                  <MessageCircle size={40} className="text-slate-300 mb-3" />
                  <p className="text-sm font-semibold">Xin chào! 👋</p>
                  <p className="text-xs mt-2">Hãy hỏi tôi bất kỳ điều gì</p>
                </div>
              )}

              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-xs px-4 py-2 rounded-lg text-sm leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-indigo-500 text-white rounded-br-none shadow-sm"
                        : "bg-white text-slate-800 border border-slate-200 rounded-bl-none shadow-sm"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex justify-start">
                  <div className="bg-white text-slate-800 border border-slate-200 px-4 py-2 rounded-lg rounded-bl-none shadow-sm flex items-center gap-2">
                    <Loader size={14} className="animate-spin text-indigo-500" />
                    <span className="text-xs">Đang trả lời...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="border-t border-slate-200 p-4 bg-white">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                  placeholder="Nhập tin nhắn..."
                  className="flex-1 px-3 py-2 rounded-full border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-slate-50 placeholder-slate-400 text-sm"
                  disabled={loading}
                />
                <button
                  onClick={sendMessage}
                  disabled={loading || !input.trim()}
                  className="bg-indigo-500 hover:bg-indigo-600 disabled:bg-slate-300 text-white p-2 rounded-full transition-all duration-200 hover:scale-110 flex items-center justify-center flex-shrink-0"
                  aria-label="Send message"
                >
                  <Send size={16} />
                </button>
              </div>
            </div>
          </div>
        ) : (
          // Chat Button
          <button
            onClick={() => setIsOpen(true)}
            className="w-14 h-14 rounded-full bg-gradient-to-br from-indigo-500 to-indigo-600 text-white shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 flex items-center justify-center animate-pulse hover:animate-none"
            aria-label="Open chat"
          >
            <MessageCircle size={28} />
          </button>
        )}
      </div>
    </>
  )
}
