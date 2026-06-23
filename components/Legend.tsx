'use client'

export default function Legend() {
  return (
    <div className="absolute bottom-6 left-6 z-10 bg-[#0F172A]/80 backdrop-blur-md p-4 rounded-xl border border-slate-700/50 shadow-2xl">
      <h3 className="text-slate-200 text-xs font-semibold mb-3 uppercase tracking-wider">Clasificación</h3>
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <div className="w-4 h-4 rounded-full bg-[#FACC15] border border-white"></div>
          <div className="flex flex-col">
            <span className="text-slate-100 text-sm font-medium">Oro</span>
            <span className="text-slate-400 text-xs">Mayor volumen</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-4 h-4 rounded-full bg-[#94A3B8] border border-white"></div>
          <div className="flex flex-col">
            <span className="text-slate-100 text-sm font-medium">Plata</span>
            <span className="text-slate-400 text-xs">Volumen medio</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-4 h-4 rounded-full bg-[#D97706] border border-white"></div>
          <div className="flex flex-col">
            <span className="text-slate-100 text-sm font-medium">Bronce</span>
            <span className="text-slate-400 text-xs">Menor volumen</span>
          </div>
        </div>
      </div>
    </div>
  )
}
