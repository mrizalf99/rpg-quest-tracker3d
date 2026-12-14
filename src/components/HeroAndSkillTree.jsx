import { motion } from "framer-motion";
import { Award, Pause, Play, Plus, RotateCcw, Timer } from "lucide-react";
import { useEffect, useState } from "react";
import MascotStage from "./MascotStage";

export default function HeroAndSkillTree({ hero, skills, quests, mascotMood, onAddSkill }) {
  const [showSkillForm, setShowSkillForm] = useState(false);
  const [newCode, setNewCode] = useState("");
  const [newName, setNewName] = useState("");
  const [newColor, setNewColor] = useState("#10B981");

  // Timer fokus 25 menit (EVERY SECOND COUNTS!)
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [isRunning]);

  const completedTodayCount = quests.filter((q) => q.completed).length;
  const dailyTarget = 3;
  const dailyCleared = completedTodayCount >= dailyTarget;

  const formatTime = (totalSec) => {
    const mins = String(Math.floor(totalSec / 60)).padStart(2, "0");
    const secs = String(totalSec % 60).padStart(2, "0");
    return `${mins}:${secs}`;
  };

  const handleCreateSkill = (e) => {
    e.preventDefault();
    const cleanCode = newCode.trim().toUpperCase();
    const cleanName = newName.trim();
    if (!cleanCode || !cleanName) return;

    onAddSkill({
      code: cleanCode,
      name: cleanName,
      xp: 0,
      color: newColor,
      icon: "⭐",
    });

    setNewCode("");
    setNewName("");
    setShowSkillForm(false);
  };

  return (
    <div className="space-y-5">
      {/* Kartu Statistik Hero & Target Daily Clear */}
      <section className="duo-card p-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <Award className="w-5 h-5 text-emerald-500" /> My Hero Stats
          </h2>
          {dailyCleared && <span className="px-2.5 py-1 rounded-full text-xs font-black bg-emerald-100 text-emerald-700 border border-emerald-300">DAILY CLEAR!</span>}
        </div>

        <div className="flex items-center gap-4 bg-gradient-to-br from-sky-50 to-emerald-50 border-2 border-sky-100 rounded-2xl p-3.5">
          <MascotStage mood={mascotMood} streakLit={hero.streakLitToday} />
          <div className="flex-1">
            <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400">Misi Harian</div>
            <div className="text-lg font-black text-slate-800">
              {completedTodayCount} / {dailyTarget} Quest Selesai
            </div>
            <div className="w-full h-3 bg-white border border-slate-200 rounded-full overflow-hidden mt-2">
              <motion.div
                className="h-full bg-emerald-500 rounded-full"
                animate={{
                  width: `${Math.min(100, Math.round((completedTodayCount / dailyTarget) * 100))}%`,
                }}
                transition={{ type: "spring", stiffness: 250, damping: 20 }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Kartu Skill Tree + Form Tambah Cabang Skill */}
      <section className="duo-card p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-slate-800">Skill Tree</h2>
          <button type="button" onClick={() => setShowSkillForm((v) => !v)} className="duo-btn flex items-center gap-1 px-3 py-1.5 rounded-xl bg-sky-500 hover:bg-sky-600 border-sky-700 text-white text-xs font-extrabold cursor-pointer">
            <Plus className="w-3.5 h-3.5" /> Cabang Baru
          </button>
        </div>

        {showSkillForm && (
          <form onSubmit={handleCreateSkill} className="mb-4 p-3.5 rounded-2xl bg-slate-50 border-2 border-slate-200 space-y-2.5">
            <div className="grid grid-cols-3 gap-2">
              <input
                type="text"
                maxLength={8}
                placeholder="Kode (mis. ART)"
                value={newCode}
                onChange={(e) => setNewCode(e.target.value)}
                className="col-span-1 px-3 py-2 rounded-xl bg-white border-2 border-slate-200 text-xs font-extrabold uppercase focus:outline-none focus:border-sky-400"
                required
              />
              <input
                type="text"
                placeholder="Nama Cabang Skill Lengkap"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="col-span-2 px-3 py-2 rounded-xl bg-white border-2 border-slate-200 text-xs font-bold focus:outline-none focus:border-sky-400"
                required
              />
            </div>
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-xs font-bold text-slate-600">
                Warna Lencana:
                <input type="color" value={newColor} onChange={(e) => setNewColor(e.target.value)} className="w-7 h-7 rounded cursor-pointer border-0" />
              </label>
              <button type="submit" className="duo-btn px-3.5 py-1.5 rounded-xl bg-emerald-500 border-emerald-700 text-white text-xs font-extrabold cursor-pointer">
                Simpan Skill
              </button>
            </div>
          </form>
        )}

        <div className="space-y-3">
          {skills.map((skill) => {
            const skillLevel = Math.floor(skill.xp / 250) + 1;
            const progress = Math.min(100, Math.round(((skill.xp % 250) / 250) * 100));

            return (
              <div key={skill.code} className="p-3 rounded-2xl bg-slate-50/90 border-2 border-slate-100">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-base">{skill.icon}</span>
                    <span className="px-2 py-0.5 rounded-lg text-[11px] font-black text-white shrink-0" style={{ backgroundColor: skill.color }}>
                      {skill.code}
                    </span>
                    <span className="text-xs font-extrabold text-slate-700 truncate">{skill.name}</span>
                  </div>
                  <span className="text-xs font-black text-slate-500 shrink-0">
                    Lv.{skillLevel} ({skill.xp} XP)
                  </span>
                </div>
                <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                  <motion.div className="h-full rounded-full" style={{ backgroundColor: skill.color }} animate={{ width: `${progress}%` }} transition={{ type: "spring", stiffness: 220, damping: 20 }} />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Timer Fokus */}
      <section className="duo-card p-5 bg-gradient-to-br from-amber-50 to-orange-50/70 border-amber-200">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-amber-700">
              <Timer className="w-4 h-4" /> EVERY SECOND COUNTS!
            </div>
            <div className="font-display text-3xl font-bold text-slate-800 mt-1 tabular-nums">{formatTime(secondsLeft)}</div>
          </div>

          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setIsRunning((r) => !r)} className="duo-btn p-3 rounded-2xl bg-amber-400 hover:bg-amber-500 border-amber-600 text-slate-900 cursor-pointer" title={isRunning ? "Jeda Timer" : "Mulai Fokus"}>
              {isRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsRunning(false);
                setSecondsLeft(25 * 60);
              }}
              className="duo-btn p-3 rounded-2xl bg-white hover:bg-slate-100 border-slate-300 text-slate-700 cursor-pointer"
              title="Reset 25 Menit"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
