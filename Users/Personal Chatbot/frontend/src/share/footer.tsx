import { Mail, Github, Linkedin, Twitter } from "lucide-react"
import { Link } from "react-router-dom"

export default function Footer() {
  return (
    <footer
      className="relative
      bg-gradient-to-r from-pink-100/80 via-rose-100/80 to-purple-100/80
      backdrop-blur-xl border-t border-white/40
      shadow-inner shadow-pink-300/30"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">

        <div className="grid md:grid-cols-4 gap-10 mb-10">

          {/* Brand */}
          <div>
            <h3
              className="font-bold text-lg mb-3
              bg-gradient-to-r from-pink-500 to-purple-500
              bg-clip-text text-transparent"
            >
              AI Chat
            </h3>
            <p className="text-sm text-neutral-600">
              Trợ lý AI thông minh giúp bạn giải quyết mọi vấn đề hàng ngày.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-semibold mb-4 text-neutral-800">Sản phẩm</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/chat"
                  className="text-neutral-600 hover:text-neutral-900 transition"
                >
                  Chat AI
                </Link>
              </li>
              <li>
                <Link
                  to="/profile"
                  className="text-neutral-600 hover:text-neutral-900 transition"
                >
                  Hồ sơ cá nhân
                </Link>
              </li>
              <li>
                <a
                  href="#"
                  className="text-neutral-600 hover:text-neutral-900 transition"
                >
                  Tính năng
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-4 text-neutral-800">Công ty</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-neutral-600 hover:text-neutral-900 transition">
                  Về chúng tôi
                </a>
              </li>
              <li>
                <a href="#" className="text-neutral-600 hover:text-neutral-900 transition">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="text-neutral-600 hover:text-neutral-900 transition">
                  Liên hệ
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold mb-4 text-neutral-800">Kết nối</h4>
            <div className="flex gap-4">
              {[
                { icon: Twitter },
                { icon: Github },
                { icon: Linkedin },
                { icon: Mail },
              ].map((Item, i) => (
                <a
                  key={i}
                  href="#"
                  className="p-2 rounded-lg
                  bg-white/60 backdrop-blur
                  border border-white/40
                  text-neutral-600
                  hover:text-neutral-900
                  hover:bg-white/80
                  transition"
                >
                  <Item.icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div
          className="pt-6 border-t border-white/40
          flex flex-col sm:flex-row items-center justify-between
          text-sm text-neutral-500"
        >
          <p>&copy; 2025 AI Chat. Tất cả quyền được bảo lưu.</p>

          <div className="flex gap-6 mt-3 sm:mt-0">
            <a href="#" className="hover:text-neutral-800 transition">
              Chính sách bảo mật
            </a>
            <a href="#" className="hover:text-neutral-800 transition">
              Điều khoản sử dụng
            </a>
          </div>
        </div>

      </div>
    </footer>
  )
}
