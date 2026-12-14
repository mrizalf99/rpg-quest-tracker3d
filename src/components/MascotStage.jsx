export default function MascotStage({ mood = "happy", streakLit = true, size = "md" }) {
  const isCelebrate = mood === "celebrate";
  const isExcited = mood === "excited";
  const dimension = size === "sm" ? 56 : 92;

  return (
    <div className={`relative flex items-center justify-center select-none shrink-0 ${isCelebrate || isExcited ? "mascot-celebrate" : "mascot-idle"}`}>
      <div className={`absolute rounded-full transition-colors duration-300 ${size === "sm" ? "w-12 h-12" : "w-20 h-20"} ${streakLit ? "bg-amber-400/25" : "bg-sky-400/20"}`} />

      <svg width={dimension} height={dimension} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="relative z-10">
        <rect x="30" y="74" width="60" height="36" rx="18" fill="#38BDF8" />
        <path d="M44 76H76L72 108H48L44 76Z" fill="#0284C7" />
        <polygon points="60,83 63,89 70,90 65,95 66,102 60,98 54,102 55,95 50,90 57,89" fill="#FACC15" />
        <circle cx="60" cy="48" r="32" fill="#FDE68A" />
        <path d="M28 45C28 24 44 14 60 14C76 14 92 24 92 45C84 34 72 31 60 31C48 31 36 34 28 45Z" fill="#1E293B" />
        <rect x="28" y="33" width="64" height="8" rx="4" fill="#EF4444" />
        <circle cx="88" cy="37" r="5" fill="#DC2626" />
        <circle cx="40" cy="54" r="4.5" fill="#FDA4AF" opacity="0.85" />
        <circle cx="80" cy="54" r="4.5" fill="#FDA4AF" opacity="0.85" />

        {isCelebrate ? (
          <>
            <path d="M41 47C43 42 49 42 51 47" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M69 47C71 42 77 42 79 47" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="46" cy="46" r="5" fill="#1E293B" />
            <circle cx="47.5" cy="44.5" r="1.8" fill="#FFFFFF" />
            <circle cx="74" cy="46" r="5" fill="#1E293B" />
            <circle cx="75.5" cy="44.5" r="1.8" fill="#FFFFFF" />
          </>
        )}

        {isCelebrate || isExcited ? (
          <path d="M49 56C51 65 69 65 71 56Z" fill="#F43F5E" stroke="#1E293B" strokeWidth="2.5" strokeLinejoin="round" />
        ) : (
          <path d="M51 57C54 62 66 62 69 57" stroke="#1E293B" strokeWidth="3.2" strokeLinecap="round" />
        )}

        <circle cx="22" cy="78" r="9" fill="#FDE68A" />
        <circle cx="98" cy="82" r="9" fill="#FDE68A" />
      </svg>
    </div>
  );
}
