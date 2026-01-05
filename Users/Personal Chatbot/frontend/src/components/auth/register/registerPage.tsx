"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Link } from "react-router-dom";
import { Eye, EyeOff, UserPlus, ArrowRight, CheckCircle2 } from "lucide-react"
import { AuthCard } from "../auth-card"
import { SocialAuth } from "../social-auth"
import { Divider } from "../divider"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "../../ui/form";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";

const registerSchema = z
  .object({
    name: z.string().min(2, { message: "Tên phải có ít nhất 2 ký tự" }),
    email: z.string().email({ message: "Email không hợp lệ" }),
    password: z.string().min(6, { message: "Mật khẩu phải có ít nhất 6 ký tự" }),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Mật khẩu không khớp",
    path: ["confirmPassword"],
  })

type RegisterFormValues = z.infer<typeof registerSchema>

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  })

  const onSubmit = async (data: RegisterFormValues) => {
    setIsLoading(true)
    console.log("[v0] Register form submitted:", data)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsLoading(false)
    // Handle registration logic here
  }

  const password = form.watch("password")
  const hasMinLength = password.length >= 6
  const hasUpperCase = /[A-Z]/.test(password)
  const hasNumber = /[0-9]/.test(password)

  return (
    <div className="min-h-screen flex items-center justify-center py-12 mt-[80px]">
      <AuthCard title="Tạo tài khoản mới" description="Bắt đầu hành trình của bạn cùng chúng tôi">
        <SocialAuth />
        <Divider />

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs font-bold uppercase tracking-widest text-white/60">Họ và tên</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      type="text"
                      placeholder="Nguyễn Văn A"
                       className="
    bg-white
    text-black
    placeholder:text-gray-400
    border border-pink-200
    focus:border-pink-400
    focus:ring-pink-300/40
    h-11 rounded-xl
  "
                    />
                  </FormControl>
                  <FormMessage className="text-xs text-red-400" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs font-bold uppercase tracking-widest text-white/60">Email</FormLabel>
                  <FormControl>
                   <Input
  {...field}
  type="email"
  placeholder="ten@example.com"
  className="
    bg-white
    text-black
    placeholder:text-gray-400
    border border-pink-200
    focus:border-pink-400
    focus:ring-pink-300/40
    h-11 rounded-xl
  "
/>

                  </FormControl>
                  <FormMessage className="text-xs text-red-400" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs font-bold uppercase tracking-widest text-white/60">Mật khẩu</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Input
                        {...field}
                        type={showPassword ? "text" : "password"}
                        placeholder="••••••••"
                         className="
    bg-white
    text-black
    placeholder:text-gray-400
    border border-pink-200
    focus:border-pink-400
    focus:ring-pink-300/40
    h-11 rounded-xl
  "
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors"
                      >
                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </FormControl>
                  <FormMessage className="text-xs text-red-400" />

                  {password && (
                    <div className="mt-3 space-y-2">
                      <div className="flex items-center gap-2 text-xs">
                        <CheckCircle2 size={14} className={hasMinLength ? "text-emerald-400" : "text-white/20"} />
                        <span className={hasMinLength ? "text-white/60" : "text-white/30"}>Ít nhất 6 ký tự</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <CheckCircle2 size={14} className={hasUpperCase ? "text-emerald-400" : "text-white/20"} />
                        <span className={hasUpperCase ? "text-white/60" : "text-white/30"}>Chứa chữ in hoa</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <CheckCircle2 size={14} className={hasNumber ? "text-emerald-400" : "text-white/20"} />
                        <span className={hasNumber ? "text-white/60" : "text-white/30"}>Chứa số</span>
                      </div>
                    </div>
                  )}
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="confirmPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs font-bold uppercase tracking-widest text-white/60">
                    Xác nhận mật khẩu
                  </FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Input
                        {...field}
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="••••••••"
                          className="
    bg-white
    text-black
    placeholder:text-gray-400
    border border-pink-200
    focus:border-pink-400
    focus:ring-pink-300/40
    h-11 rounded-xl
  "
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors"
                      >
                        {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </FormControl>
                  <FormMessage className="text-xs text-red-400" />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full h-11 bg-white text-black hover:bg-white/90 font-bold text-sm rounded-xl group relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                    Đang tạo tài khoản...
                  </>
                ) : (
                  <>
                    <UserPlus size={16} />
                    Đăng ký
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </span>
            </Button>
          </form>
        </Form>

        <div className="mt-6 text-center">
          <p className="text-sm text-white/40">
            Đã có tài khoản?{" "}
            <Link to="/auth/login" className="text-white font-semibold hover:underline">
              Đăng nhập
            </Link>
          </p>
        </div>

        <p className="mt-6 text-xs text-center text-white/30 leading-relaxed">
          Bằng việc đăng ký, bạn đồng ý với{" "}
          <Link to="/terms" className="text-white/50 hover:text-white underline">
            Điều khoản dịch vụ
          </Link>{" "}
          và{" "}
          <Link to="/privacy" className="text-white/50 hover:text-white underline">
            Chính sách bảo mật
          </Link>{" "}
          của chúng tôi.
        </p>
      </AuthCard>
    </div>
  )
}
