
import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"

import { Eye, EyeOff, LogIn, ArrowRight } from "lucide-react"
import { AuthCard } from "../auth-card"
import { SocialAuth } from "../social-auth"
import { Divider } from "../divider"

import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "../../ui/form";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";

const loginSchema = z.object({
  email: z.string().email({ message: "Email không hợp lệ" }),
  password: z.string().min(6, { message: "Mật khẩu phải có ít nhất 6 ký tự" }),
})

type LoginFormValues = z.infer<typeof loginSchema>

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  })

  const onSubmit = async (data: LoginFormValues) => {
    setIsLoading(true)
    console.log("[v0] Login form submitted:", data)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsLoading(false)
    // Handle login logic here
  }

  return (
    <div className="min-h-screen flex items-center justify-center py-12 ">
      <AuthCard title="Chào mừng trở lại" description="Đăng nhập vào tài khoản của bạn để tiếp tục">
        <SocialAuth />
        <Divider />

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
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
    h-11
    rounded-xl
    bg-white/70
    backdrop-blur-md
    border border-white/40
    text-black
    placeholder:text-gray-500
    focus:bg-white
    focus:border-pink-400
    focus:ring-2
    focus:ring-pink-300
    transition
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
                  <div className="flex items-center justify-between">
                    <FormLabel className="text-xs font-bold uppercase tracking-widest text-white/60">
                      Mật khẩu
                    </FormLabel>
                    <Link
                      to="/auth/forgot-password"
                      className="text-xs text-white/40 hover:text-white transition-colors font-medium"
                    >
                      Quên mật khẩu?
                    </Link>
                  </div>
                  <FormControl>
                    <div className="relative">
                      <Input
                        {...field}
                        type={showPassword ? "text" : "password"}
                        placeholder="••••••••"
                        className="
    h-11
    rounded-xl
    bg-white/70
    backdrop-blur-md
    border border-white/40
    text-black
    placeholder:text-gray-500
    focus:bg-white
    focus:border-pink-400
    focus:ring-2
    focus:ring-pink-300
    transition
    pr-10
  "
                      />

                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="
    absolute right-3 top-1/2 -translate-y-1/2
    text-pink-400
    hover:text-pink-600
    transition
  "
                      >
                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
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
                    Đang đăng nhập...
                  </>
                ) : (
                  <>
                    <LogIn size={16} />
                    Đăng nhập
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </span>
            </Button>
          </form>
        </Form>

        <div className="mt-6 text-center">
          <p className="text-sm text-white/40">
            Chưa có tài khoản?{" "}
            <Link to="/auth/register" className="text-white font-semibold hover:underline">
              Đăng ký ngay
            </Link>
          </p>
        </div>
      </AuthCard>
    </div>
  )
}
