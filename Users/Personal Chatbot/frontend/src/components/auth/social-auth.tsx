import { Github, Mail } from "lucide-react"
import { Link } from "react-router-dom"
import { Button } from "../ui/button"

export function SocialAuth() {
  return (
    <div className="grid grid-cols-2 gap-4">
      <Link to="https://github.com/" className="w-full">
        <Button
          variant="outline"
          className="
            w-full h-11 rounded-xl
            bg-white/70 backdrop-blur-md
            border border-white/40
            text-black font-medium
            hover:bg-white
            hover:border-pink-400
            hover:text-pink-600
            transition
          "
        >
          <Github className="mr-2 h-4 w-4 text-pink-500" />
          Github
        </Button>
      </Link>

      <Link to="https://www.google.com/" className="w-full">
        <Button
          variant="outline"
          className="
            w-full h-11 rounded-xl
            bg-white/70 backdrop-blur-md
            border border-white/40
            text-black font-medium
            hover:bg-white
            hover:border-pink-400
            hover:text-pink-600
            transition
          "
        >
          <Mail className="mr-2 h-4 w-4 text-pink-500" />
          Google
        </Button>
      </Link>
    </div>
  )
}
