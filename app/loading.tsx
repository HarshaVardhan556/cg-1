export default function Loading() {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#FAFBFF]">
      <div className="relative flex flex-col items-center gap-6">
        <div className="w-16 h-16 bg-[#4F6EF7] rounded-2xl flex items-center justify-center text-white text-3xl font-extrabold shadow-xl animate-pulse">
          C
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 border-4 border-[#4F6EF733] border-t-[#4F6EF7] rounded-full animate-spin" />
        <span className="text-[#475569] font-medium tracking-wide animate-pulse">Loading Cognera...</span>
      </div>
    </div>
  )
}
