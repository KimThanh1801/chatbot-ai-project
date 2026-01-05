import type { ReactNode } from "react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card"

interface AuthCardProps {
  children: ReactNode
  title: string
  description: string
}

export function AuthCard({ children, title, description }: AuthCardProps) {
  return (
    <Card
      className="
        w-full max-w-md
        rounded-3xl
        bg-gradient-to-br
        from-pink-400 via-rose-300 to-purple-400
        shadow-[0_20px_60px_rgba(236,72,153,0.45)]
        border border-white/30
        backdrop-blur-xl
      "
    >
      <CardHeader className="space-y-1 text-center">
        <CardTitle className="text-2xl font-bold text-white">
          {title}
        </CardTitle>
        <CardDescription className="text-white/80">
          {description}
        </CardDescription>
      </CardHeader>

      <CardContent className="rounded-2xl p-6">
        {children}
      </CardContent>
    </Card>
  )
}
