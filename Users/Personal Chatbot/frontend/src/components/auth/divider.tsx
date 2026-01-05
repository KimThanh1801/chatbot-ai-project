export function Divider() {
  return (
    <div className="relative my-6">
      <div className="absolute inset-0 flex items-center">
        <span className="w-full border-t border-white/20" />
      </div>

      <div className="relative flex justify-center text-xs uppercase tracking-widest">
        <span className="bg-transparent px-3 text-white/60 backdrop-blur-sm">
          Hoặc tiếp tục với
        </span>
      </div>
    </div>
  )
}
