import { useState } from "react"
import {
  User,
  Calendar,
  MapPin,
  Settings,
  LogOut,
  MessageCircle,
  Award,
  TrendingUp,
  ArrowUpRight,
  ChevronRight,
  AtSign,
} from "lucide-react"
import { cn } from "../../lib/utils"

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)

  const [profile, setProfile] = useState({
    name: "Nguyễn Văn A",
    email: "user@example.com",
    phone: "+84 123 456 789",
    location: "Hà Nội, Việt Nam",
    joinDate: "01/01/2024",
    bio: "Kỹ sư phần mềm tập trung vào việc tạo ra các giao diện tinh tế và trải nghiệm người dùng mượt mà. Đang khám phá AI và thiết kế sản phẩm.",
  })

  return (
    <div className="relative min-h-screen overflow-hidden
      bg-gradient-to-br from-pink-100 via-rose-100 to-purple-100
      text-neutral-800 selection:bg-pink-200/40">

      {/* Glow background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-pink-300/40 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -right-32 w-[500px] h-[500px] bg-purple-300/40 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] bg-rose-300/30 rounded-full blur-3xl" />
      </div>

      <main className="relative max-w-6xl mx-auto px-6 pt-32 pb-24
        grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-20">

        {/* LEFT */}
        <section className="lg:sticky lg:top-32 space-y-8">
          <div className="space-y-4">
            <div className="relative w-24 h-24 rounded-2xl
              bg-white/60 backdrop-blur-xl border border-white/40
              flex items-center justify-center shadow-lg">
              <User size={42} className="text-neutral-400" />
              <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-400 rounded-full border-2 border-white" />
            </div>

            {isEditing ? (
              <input
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                className="text-4xl font-bold bg-transparent border-b border-neutral-300 outline-none"
              />
            ) : (
              <h1 className="text-4xl font-bold">{profile.name}</h1>
            )}

            <p className="text-sm text-neutral-500">
              Product Designer & Engineer
            </p>

            {isEditing ? (
              <textarea
                value={profile.bio}
                onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                className="w-full h-32 p-3 rounded-xl bg-white/60 backdrop-blur-xl
                border border-white/40 text-sm outline-none"
              />
            ) : (
              <p className="text-sm text-neutral-600">{profile.bio}</p>
            )}
          </div>

          <div className="flex gap-4">
            {!isEditing ? (
              <>
                <button
                  onClick={() => setIsEditing(true)}
                  className="flex items-center gap-2 px-4 py-2
                  bg-white text-neutral-800 rounded-full shadow hover:bg-white/80">
                  <Settings size={14} /> Chỉnh sửa
                </button>
                <button
                  className="flex items-center gap-2 px-4 py-2
                  bg-white/40 rounded-full hover:bg-white/60">
                  <LogOut size={14} /> Rời đi
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => setIsEditing(false)}
                  className="px-6 py-2 bg-emerald-400 text-white rounded-full shadow">
                  Lưu
                </button>
                <button
                  onClick={() => setIsEditing(false)}
                  className="px-6 py-2 bg-white/50 rounded-full">
                  Hủy
                </button>
              </>
            )}
          </div>
        </section>

        {/* RIGHT */}
        <section className="space-y-24">

          {/* INFO */}
          <div className="space-y-6">
            {[
              { icon: AtSign, label: "Email", key: "email" },
              { icon: MapPin, label: "Vị trí", key: "location" },
              { icon: Calendar, label: "Tham gia", key: "joinDate" },
              { icon: MessageCircle, label: "Liên hệ", key: "phone" },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.key}
                  className="flex items-center justify-between p-4
                  rounded-2xl bg-white/60 backdrop-blur-xl
                  border border-white/40 shadow-sm">
                  <div className="flex items-center gap-4">
                    <Icon size={18} className="text-neutral-400" />
                    {isEditing ? (
                      <input
                        value={profile[item.key as keyof typeof profile]}
                        onChange={(e) =>
                          setProfile({ ...profile, [item.key]: e.target.value })
                        }
                        className="bg-transparent border-b border-neutral-300 outline-none text-sm"
                      />
                    ) : (
                      <p className="text-sm">{profile[item.key as keyof typeof profile]}</p>
                    )}
                  </div>
                  <ChevronRight size={14} className="text-neutral-300" />
                </div>
              )
            })}
          </div>

          {/* STATS */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { icon: MessageCircle, label: "Tin nhắn", value: "1.2k", color: "text-blue-400" },
              { icon: Award, label: "Dự án", value: "14", color: "text-purple-400" },
              { icon: TrendingUp, label: "Ngày", value: "365", color: "text-emerald-400" },
            ].map((stat, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-white/60 backdrop-blur-xl
                border border-white/40 shadow-lg">
                <div className="flex justify-between mb-4">
                  <stat.icon size={20} className={cn(stat.color)} />
                  <ArrowUpRight size={14} className="text-neutral-400" />
                </div>
                <p className="text-3xl font-bold">{stat.value}</p>
                <p className="text-xs uppercase tracking-wider text-neutral-500">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
