import { ArrowRight, PartyPopper, Sparkles } from "lucide-react";
import { triggerHaptic } from "../utils/haptics";
import MascotStage from "./MascotStage";

const LEVEL_UP_QUOTES = [
  "Keren! Langkah kecil yang kamu jaga hari ini berubah jadi kekuatan nyata.",
  "Mantap banget! Konsistensimu membuktikan kalau proses tidak pernah mengkhannati hasil.",
  "Level naik! Terus jaga ritme ceria dan fokusmu—petualangan berikutnya makin seru!",
  "Hebat! Satu level terlewati, tetap rendah hati dan makin tajam di setiap quest.",
];

export default function LevelUpModal({ levelUpInfo, darkMode, streakLit, onClose }) {
  if (!levelUpInfo) return null;

  const quote = LEVEL_UP_QUOTES[(levelUpInfo.newLevel - 1) % LEVEL_UP_QUOTES.length];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65"
      onClick={() => {
        triggerHaptic("tap");
        onClose();
      }}
    >
      <div onClick={(e) => e.stopPropagation()} className={`page-enter relative w-full max-w-md p-6 text-center ${darkMode ? "duo-card-night" : "duo-card"}`}>
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-400/20 border border-amber-400/50 text-amber-400 text-xs font-black uppercase tracking-wider mb-3">
          <PartyPopper className="w-4 h-4" /> Level Up Unlocked!
        </div>

        <div className="my-2 flex justify-center">
          <MascotStage mood="celebrate" streakLit={streakLit} />
        </div>

        <h2 className={`font-display text-3xl sm:text-4xl font-bold mt-2 ${darkMode ? "text-white" : "text-slate-800"}`}>LEVEL {levelUpInfo.newLevel}!</h2>

        <p className="text-sm font-extrabold text-emerald-400 mt-1">
          Naik dari Level {levelUpInfo.oldLevel} • +{levelUpInfo.bonusGold || 50} Bonus Gold
        </p>

        <div className={`mt-4 p-4 rounded-2xl border-2 text-sm font-bold leading-relaxed ${darkMode ? "bg-indigo-950/70 border-indigo-700/60 text-indigo-100" : "bg-amber-50 border-amber-200 text-slate-700"}`}>
          <Sparkles className="w-4 h-4 inline-block text-amber-400 mr-1.5 -mt-0.5" />
          &ldquo;{quote}&rdquo;
        </div>

        <button
          type="button"
          onClick={() => {
            triggerHaptic("tap");
            onClose();
          }}
          className="duo-btn mt-5 w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-emerald-400 to-teal-500 border-emerald-700 text-slate-950 font-display font-bold text-base flex items-center justify-center gap-2 cursor-pointer"
        >
          Lanjutkan Petualangan <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
