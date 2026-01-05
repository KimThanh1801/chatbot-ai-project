import { Link } from "react-router-dom"
import {
  ArrowRight,
  MessageCircle,
  User,
  Home,
  Sparkles,
} from "lucide-react"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6 pt-32 pb-24">

        {/* ================= HERO ================= */}
        <section className="text-center max-w-3xl mx-auto mb-24">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-100 text-indigo-600 rounded-full mb-6">
            <Sparkles size={16} />
            AI thế hệ mới
          </div>

          <h1 className="text-5xl sm:text-6xl font-extrabold text-slate-900 mb-6 leading-tight">
            Trợ lý AI thông minh <br />
            <span className="text-indigo-600">dành cho bạn</span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 mb-10">
            Kết nối với Gemini AI để trò chuyện, học tập và hỗ trợ công việc hằng ngày
            một cách nhanh chóng và hiệu quả.
          </p>

          <div className="flex justify-center gap-4 flex-wrap">
            <Link
              to="/chat"
              className="inline-flex items-center gap-2 px-8 py-4 bg-indigo-600 text-white font-semibold rounded-xl shadow hover:bg-indigo-700 transition"
            >
              Bắt đầu ngay
              <ArrowRight size={20} />
            </Link>

            <Link
              to="/profile"
              className="inline-flex items-center gap-2 px-8 py-4 border border-slate-300 text-slate-700 rounded-xl hover:bg-slate-100 transition"
            >
              Hồ sơ cá nhân
              <User size={20} />
            </Link>
          </div>
        </section>

        {/* ================= FEATURES ================= */}
        <section className="grid md:grid-cols-3 gap-8 mb-32">
          {[
            {
              icon: MessageCircle,
              title: "Trò chuyện thông minh",
              description: "Hiểu ngữ cảnh và phản hồi tự nhiên.",
            },
            {
              icon: Home,
              title: "Giao diện hiện đại",
              description: "Tối giản, dễ dùng trên mọi thiết bị.",
            },
            {
              icon: User,
              title: "Cá nhân hóa",
              description: "Lưu lịch sử chat và hồ sơ người dùng.",
            },
          ].map((item, i) => {
            const Icon = item.icon
            return (
              <div
                key={i}
                className="bg-white rounded-2xl p-8 border shadow-sm hover:shadow-lg transition"
              >
                <div className="w-14 h-14 bg-indigo-600 text-white rounded-xl flex items-center justify-center mb-5">
                  <Icon size={26} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-slate-600">{item.description}</p>
              </div>
            )
          })}
        </section>

        {/* ================= HOW IT WORKS ================= */}
        <section className="mb-32 bg-slate-50 rounded-3xl p-16">
          <h2 className="text-4xl font-bold text-center text-slate-900 mb-16">
            AI hoạt động như thế nào?
          </h2>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              { step: "01", title: "Nhập câu hỏi", desc: "Gõ câu hỏi hoặc vấn đề của bạn." },
              { step: "02", title: "AI phân tích", desc: "Gemini AI xử lý ngữ cảnh." },
              { step: "03", title: "Nhận kết quả", desc: "Câu trả lời nhanh và chính xác." },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-8 text-center shadow"
              >
                <div className="text-5xl font-extrabold text-indigo-600 mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ================= BENEFITS ================= */}
        <section className="mb-32">
          <h2 className="text-4xl font-bold text-center text-slate-900 mb-16">
            Vì sao nên chọn trợ lý AI này?
          </h2>

          <div className="grid md:grid-cols-2 gap-10">
            {[
              "Tiết kiệm thời gian xử lý công việc",
              "Hỗ trợ học tập và lập trình 24/7",
              "Dễ sử dụng cho mọi đối tượng",
              "Bảo mật thông tin cá nhân",
            ].map((text, i) => (
              <div
                key={i}
                className="flex items-center gap-4 p-6 border rounded-xl bg-white shadow-sm"
              >
                <div className="w-10 h-10 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold">
                  ✓
                </div>
                <p className="text-lg text-slate-700">{text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ================= TESTIMONIALS ================= */}
        <section className="mb-32 bg-slate-50 rounded-3xl p-16">
          <h2 className="text-4xl font-bold text-center text-slate-900 mb-16">
            Người dùng nói gì?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Minh Anh", role: "Sinh viên IT", quote: "AI giúp mình học code nhanh hơn." },
              { name: "Hoàng Long", role: "Designer", quote: "Giao diện đẹp và dễ dùng." },
              { name: "Thu Trang", role: "Nhân viên văn phòng", quote: "Hỗ trợ công việc rất tốt." },
            ].map((user, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-8 shadow"
              >
                <p className="italic text-slate-600 mb-6">
                  “{user.quote}”
                </p>
                <div className="font-semibold text-slate-900">{user.name}</div>
                <div className="text-slate-500 text-sm">{user.role}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ================= CTA ================= */}
        <section className="text-center bg-indigo-600 rounded-3xl p-16 text-white">
          <h2 className="text-4xl font-bold mb-6">
            Sẵn sàng trải nghiệm trợ lý AI?
          </h2>
          <p className="text-lg mb-10 text-white/90">
            Bắt đầu ngay hôm nay và nâng cao hiệu suất của bạn.
          </p>

          <Link
            to="/chat"
            className="inline-flex items-center gap-2 px-10 py-4 bg-white text-indigo-600 font-semibold rounded-xl shadow hover:scale-105 transition"
          >
            Dùng thử miễn phí
            <ArrowRight size={20} />
          </Link>
        </section>

      </div>
    </main>
  )
}
