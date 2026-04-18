export default function Loading() {
  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center"
      style={{ background: '#06111E' }}
    >
      <div className="flex flex-col items-center gap-5">
        {/* Logo mark */}
        <div className="relative">
          <svg width="44" height="44" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <polygon points="16,3 29,10 29,22 16,29 3,22 3,10"
              fill="none" stroke="rgba(170,255,0,0.2)" strokeWidth="1.5" strokeLinejoin="round"/>
            <polygon points="16,3 29,10 29,22 16,29 3,22 3,10"
              fill="none" stroke="#AAFF00" strokeWidth="1.5" strokeLinejoin="round"
              strokeDasharray="80" strokeDashoffset="80"
              style={{ animation: 'dash 1.2s ease forwards' }}/>
            <circle cx="16" cy="16" r="4" fill="#AAFF00"
              style={{ animation: 'pulse-dot 1.2s ease 0.6s both' }}/>
          </svg>
        </div>

        {/* Wordmark */}
        <p
          className="text-[13px] font-semibold tracking-[0.18em] uppercase"
          style={{ color: 'rgba(255,255,255,0.4)', animation: 'fadeup 0.8s ease 0.5s both' }}
        >
          Cognera
        </p>

        {/* Progress bar */}
        <div className="w-24 h-[2px] rounded-full overflow-hidden"
          style={{ background: 'rgba(255,255,255,0.08)' }}>
          <div className="h-full rounded-full"
            style={{
              background: '#AAFF00',
              width: '30%',
              animation: 'progress 1.4s ease-in-out infinite',
            }}/>
        </div>
      </div>

      <style>{`
        @keyframes dash {
          to { stroke-dashoffset: 0; }
        }
        @keyframes pulse-dot {
          from { opacity: 0; transform: scale(0.3); }
          to   { opacity: 1; transform: scale(1); }
        }
        @keyframes fadeup {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes progress {
          0%   { margin-left: -30%; width: 30%; }
          50%  { margin-left: 60%; width: 40%; }
          100% { margin-left: 100%; width: 30%; }
        }
      `}</style>
    </div>
  )
}
