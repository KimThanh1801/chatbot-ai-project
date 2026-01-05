import type { ReactNode } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card"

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
        bg-black/50
        border border-pink-500/20
        backdrop-blur-xl
        shadow-[0_0_40px_-10px_rgba(236,72,153,0.45)]
        rounded-2xl
      "
    >
      <CardHeader className="space-y-1 text-center">
        <CardTitle className="text-2xl font-bold tracking-tight text-white">
          {title}
        </CardTitle>
        <CardDescription className="text-white/50">
          {description}
        </CardDescription>
      </CardHeader>

      <CardContent>{children}</CardContent>
    </Card>
  )
}
