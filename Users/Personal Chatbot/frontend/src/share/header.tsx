import { Link } from "react-router-dom"
import { MessageCircle, Menu, X, Zap } from "lucide-react"
import { useState } from "react"

export default function Header() {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <header
            className="fixed top-0 left-0 right-0 z-50
      bg-gradient-to-r from-pink-100/80 via-rose-100/80 to-purple-100/80
      backdrop-blur-xl border-b border-white/40
      shadow-lg shadow-pink-300/30"
        >
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">

                    <Link to="/" className="flex items-center gap-3 group">
                        <div
                            className="p-2 rounded-xl
              bg-gradient-to-br from-pink-400 to-rose-400
              shadow-md shadow-pink-400/40
              group-hover:shadow-lg group-hover:shadow-pink-400/60
              transition-all"
                        >
                            <MessageCircle size={22} className="text-white" />
                        </div>
                        <div className="hidden sm:block">
                            <span className="block font-bold text-lg
                bg-gradient-to-r from-pink-500 to-purple-500
                bg-clip-text text-transparent">
                                AI Chat
                            </span>
                            <span className="block text-xs text-neutral-500">
                                Powered by Gemini
                            </span>
                        </div>
                    </Link>

                    {/* Desktop menu */}
                    <div className="hidden md:flex items-center gap-1">
                        {[
                            { to: "/", label: "Trang chủ" },
                            { to: "/profile", label: "Hồ sơ" },
                        ].map((item) => (
                            <Link
                                key={item.to}
                                to={item.to}
                                className="px-4 py-2 text-neutral-700
                hover:text-neutral-900
                hover:bg-white/60
                rounded-lg transition font-medium"
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>

                    {/* Right buttons */}
                    <div className="hidden md:flex items-center gap-3">
                        <Link
                            to="/auth/login"
                            className="px-5 py-2 rounded-lg
  bg-white/50 backdrop-blur
  border border-white/40
  text-neutral-700 text-sm font-medium
  hover:bg-white/70 transition"
                        >
                            Đăng nhập
                        </Link>


                        <button
                            className="px-5 py-2 rounded-lg
              bg-gradient-to-r from-pink-400 to-rose-400
              hover:from-pink-500 hover:to-rose-500
              text-white text-sm font-medium
              flex items-center gap-2
              shadow-lg shadow-pink-400/40
              hover:shadow-pink-400/60
              transition"
                        >
                            <Zap size={16} />
                            Bắt đầu
                        </button>
                    </div>

                    {/* Mobile button */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden p-2 rounded-lg
            text-neutral-600
            hover:text-neutral-900
            hover:bg-white/60 transition"
                    >
                        {isOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>

                {/* Mobile menu */}
                {isOpen && (
                    <div
                        className="md:hidden mt-3 p-4 rounded-2xl
            bg-white/70 backdrop-blur-xl
            border border-white/40
            shadow-lg shadow-pink-300/30
            space-y-2"
                    >
                        {[
                            { to: "/", label: "Trang chủ" },
                            { to: "/profile", label: "Hồ sơ" },
                        ].map((item) => (
                            <Link
                                key={item.to}
                                to={item.to}
                                className="block px-4 py-2 rounded-lg
                text-neutral-700 font-medium
                hover:bg-pink-100/60 transition"
                            >
                                {item.label}
                            </Link>
                        ))}

                        <div className="flex gap-2 pt-2">
                            <button
                                className="flex-1 px-4 py-2 rounded-lg
                bg-white/60 border border-white/40
                text-neutral-700 text-sm font-medium"
                            >
                                Đăng nhập
                            </button>
                            <button
                                className="flex-1 px-4 py-2 rounded-lg
                bg-gradient-to-r from-pink-400 to-rose-400
                text-white text-sm font-medium
                flex items-center justify-center gap-2
                shadow-md shadow-pink-400/40"
                            >
                                <Zap size={14} />
                                Bắt đầu
                            </button>
                        </div>
                    </div>
                )}
            </nav>
        </header>
    )
}
