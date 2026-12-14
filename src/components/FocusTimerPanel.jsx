import { Pause, Play, RotateCcw, Timer } from "lucide-react";
import { useEffect, useState } from "react";

export default function FocusTimerPanel({ darkMode }) {
  const [presetMinutes, setPresetMinutes] = useState(25);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [isRunning]);

  const selectPreset = (mins) => {
    setIsRunning(false);
    setPresetMinutes(mins);
    setSecondsLeft(mins * 60);
  };

  const formatTime = (totalSec) => {
    const mins = String(Math.floor(totalSec / 60)).padStart(2, "0");
    const secs = String(totalSec % 60).padStart(2, "0");
    return `${mins}:${secs}`;
  };

  return (
    <section className={`p-6 text-center transition-colors ${darkMode ? "duo-card-night" : "duo-card"}`}>
      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 text-amber-400 border border-amber-400/40 text-xs font-black uppercase tracking-wider">
        <Timer className="w-4 h-4" /> EVERY SECOND COUNTS!
      </div>

      {/* Pilihan Durasi */}
      <div className="flex justify-center gap-2 mt-4">
        {[15, 25, 45].map((mins) => (
          <button
            key={mins}
            type="button"
            onClick={() => selectPreset(mins)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer ${
              presetMinutes === mins ? "bg-amber-400 text-slate-950" : darkMode ? "bg-[#14192E] text-slate-300 hover:bg-[#242D52]" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            {mins} Menit
          </button>
        ))}
      </div>

      <div className={`font-display text-5xl sm:text-6xl font-bold my-6 tabular-nums ${darkMode ? "text-white" : "text-slate-800"}`}>{formatTime(secondsLeft)}</div>

      <div className="flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setIsRunning((r) => !r)}
          className="duo-btn flex items-center gap-2 px-6 py-3 rounded-2xl bg-amber-400 hover:bg-amber-500 border-amber-600 text-slate-950 font-display font-bold text-base cursor-pointer"
        >
          {isRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
          {isRunning ? "Jeda" : "Mulai Fokus"}
        </button>

        <button
          type="button"
          onClick={() => {
            setIsRunning(false);
            setSecondsLeft(presetMinutes * 60);
          }}
          className={`duo-btn p-3.5 rounded-2xl border-2 cursor-pointer ${darkMode ? "bg-[#14192E] border-[#2E3863] text-slate-200 hover:bg-[#242D52]" : "bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200"}`}
          title="Reset Timer"
        >
          <RotateCcw className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
}
