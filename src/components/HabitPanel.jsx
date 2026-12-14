import { CheckCircle2, Flame, Plus } from "lucide-react";
import { useState } from "react";
import { triggerHaptic } from "../utils/haptics";

export default function HabitPanel({ habits, skills, darkMode, onToggleHabit, onAddHabit }) {
  const [habitTitle, setHabitTitle] = useState("");
  const [habitSkill, setHabitSkill] = useState(skills[0]?.code || "STR");

  const doneHabitsCount = habits.filter((h) => h.doneToday).length;

  const handleCreateHabit = (e) => {
    e.preventDefault();
    if (!habitTitle.trim()) return;
    triggerHaptic("success");
    onAddHabit({
      id: `H-${Date.now()}`,
      title: habitTitle.trim(),
      skillCode: habitSkill,
      streak: 1,
      doneToday: false,
    });
    setHabitTitle("");
  };

  return (
    <section className={`p-4 sm:p-5 transition-colors ${darkMode ? "duo-card-night" : "duo-card"}`}>
      <div className="flex items-center justify-between mb-3.5">
        <div>
          <span className="text-[11px] font-black uppercase tracking-wider text-orange-400">Daily Routine</span>
          <h2 className={`text-lg sm:text-xl font-bold flex items-center gap-2 ${darkMode ? "text-white" : "text-slate-800"}`}>
            <Flame className="w-5 h-5 text-orange-500 fill-amber-400" /> Pelacak Habit
          </h2>
        </div>
        <span className="px-3 py-1 rounded-full text-xs font-black bg-orange-500/20 text-orange-400 border border-orange-500/30">
          {doneHabitsCount} / {habits.length} Selesai
        </span>
      </div>

      <form onSubmit={handleCreateHabit} className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Tambah habit harian baru..."
          value={habitTitle}
          onChange={(e) => setHabitTitle(e.target.value)}
          className={`flex-1 px-3.5 py-2.5 rounded-xl border-2 text-xs sm:text-sm font-bold focus:outline-none ${
            darkMode ? "bg-[#14192E] border-[#2E3863] text-white placeholder-slate-400 focus:border-orange-400" : "bg-slate-50 border-slate-200 text-slate-800 focus:border-orange-400"
          }`}
        />
        <select
          value={habitSkill}
          onChange={(e) => setHabitSkill(e.target.value)}
          className={`px-2.5 py-2.5 rounded-xl border-2 text-xs font-extrabold ${darkMode ? "bg-[#14192E] border-[#2E3863] text-white" : "bg-slate-50 border-slate-200 text-slate-800"}`}
        >
          {skills.map((s) => (
            <option key={s.code} value={s.code}>
              {s.code}
            </option>
          ))}
        </select>
        <button type="submit" className="duo-btn px-3.5 py-2.5 rounded-xl bg-orange-500 border-orange-700 text-white text-xs font-extrabold cursor-pointer">
          <Plus className="w-4 h-4" />
        </button>
      </form>

      <div className="space-y-2.5">
        {habits.map((habit) => (
          <div
            key={habit.id}
            onClick={() => {
              triggerHaptic(habit.doneToday ? "tap" : "success");
              onToggleHabit(habit.id);
            }}
            className={`tactile-press p-3.5 rounded-2xl border-2 border-b-4 flex items-center justify-between gap-3 cursor-pointer transition-colors ${
              habit.doneToday
                ? darkMode
                  ? "bg-amber-950/45 border-amber-400/50"
                  : "bg-amber-50/80 border-amber-300"
                : darkMode
                  ? "bg-[#14192E] border-[#2E3863] active:border-orange-400"
                  : "bg-white border-slate-200 active:border-orange-300"
            }`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <CheckCircle2 className={`w-6 h-6 shrink-0 ${habit.doneToday ? "text-emerald-400 fill-emerald-500/20" : "text-slate-400"}`} />
              <div className="min-w-0">
                <p className={`text-sm font-extrabold truncate ${habit.doneToday ? "text-slate-400 line-through" : darkMode ? "text-white" : "text-slate-800"}`}>{habit.title}</p>
                <span className="text-[11px] font-bold text-slate-400">Cabang: {habit.skillCode} • +25 XP</span>
              </div>
            </div>

            <div className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-orange-500/20 text-orange-400 border border-orange-500/30 text-xs font-black shrink-0">
              <Flame className={`w-3.5 h-3.5 ${habit.doneToday ? "text-orange-400 fill-amber-400 streak-flame-lit" : "text-orange-400/70"}`} />
              {habit.streak}h
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
