import { CheckCircle2, Flame, NotebookPen, Plus, Trophy } from "lucide-react";
import { useState } from "react";

export default function HabitAndAnalysisPanel({ habits, skills, dailyLog, onToggleHabit, onAddHabit, onUpdateDailyLog }) {
  const [habitTitle, setHabitTitle] = useState("");
  const [habitSkill, setHabitSkill] = useState(skills[0]?.code || "STR");

  const doneHabitsCount = habits.filter((h) => h.doneToday).length;

  const handleCreateHabit = (e) => {
    e.preventDefault();
    if (!habitTitle.trim()) return;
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
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      {/* Pelacak Habit */}
      <section className="duo-card p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-orange-500">Daily Routine</span>
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <Flame className="w-5 h-5 text-orange-500 fill-amber-400" /> Pelacak Habit
            </h2>
          </div>
          <span className="px-3 py-1 rounded-full text-xs font-black bg-orange-100 text-orange-700">
            {doneHabitsCount} / {habits.length} Selesai
          </span>
        </div>

        {/* Tambah Habit Cepat */}
        <form onSubmit={handleCreateHabit} className="flex gap-2 mb-4">
          <input
            type="text"
            placeholder="Tambah habit harian baru..."
            value={habitTitle}
            onChange={(e) => setHabitTitle(e.target.value)}
            className="flex-1 px-3.5 py-2 rounded-xl bg-slate-50 border-2 border-slate-200 text-xs sm:text-sm font-bold focus:outline-none focus:border-orange-400"
          />
          <select value={habitSkill} onChange={(e) => setHabitSkill(e.target.value)} className="px-2.5 py-2 rounded-xl bg-slate-50 border-2 border-slate-200 text-xs font-extrabold">
            {skills.map((s) => (
              <option key={s.code} value={s.code}>
                {s.code}
              </option>
            ))}
          </select>
          <button type="submit" className="duo-btn px-3.5 py-2 rounded-xl bg-orange-500 border-orange-700 text-white text-xs font-extrabold cursor-pointer">
            <Plus className="w-4 h-4" />
          </button>
        </form>

        <div className="space-y-2.5">
          {habits.map((habit) => (
            <div
              key={habit.id}
              onClick={() => onToggleHabit(habit.id)}
              className={`p-3.5 rounded-2xl border-2 border-b-4 flex items-center justify-between gap-3 cursor-pointer transition-all ${
                habit.doneToday ? "bg-amber-50/80 border-amber-300" : "bg-white border-slate-200 hover:border-orange-300"
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <CheckCircle2 className={`w-6 h-6 shrink-0 ${habit.doneToday ? "text-emerald-500 fill-emerald-100" : "text-slate-300"}`} />
                <div className="min-w-0">
                  <p className={`text-sm font-extrabold truncate ${habit.doneToday ? "text-slate-500 line-through" : "text-slate-800"}`}>{habit.title}</p>
                  <span className="text-[11px] font-bold text-slate-400">Cabang: {habit.skillCode}</span>
                </div>
              </div>

              <div className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-orange-100 text-orange-700 text-xs font-black shrink-0">
                <Flame className={`w-3.5 h-3.5 ${habit.doneToday ? "text-orange-500 fill-amber-400 streak-flame-lit" : "text-orange-400"}`} />
                {habit.streak}h
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Analisa Harian */}
      <section className="duo-card p-5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-violet-600">Daily Reflection</span>
              <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                <NotebookPen className="w-5 h-5 text-violet-500" /> Analisa Harian
              </h2>
            </div>
            <span className="text-xs font-bold text-slate-400">{dailyLog.date}</span>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-black uppercase tracking-wider text-sky-700 mb-1.5">Apa yang Dikerjakan Hari Ini</label>
              <textarea
                rows={3}
                value={dailyLog.workedOnToday}
                onChange={(e) => onUpdateDailyLog("workedOnToday", e.target.value)}
                placeholder="Catat fokus pengerjaan, latihan, atau proyek hari ini..."
                className="w-full p-3 rounded-2xl bg-sky-50/50 border-2 border-sky-200 text-sm font-semibold text-slate-700 focus:outline-none focus:border-sky-400"
              />
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-emerald-700 mb-1.5">
                <Trophy className="w-3.5 h-3.5" /> Apa yang Telah Dicapai
              </label>
              <textarea
                rows={3}
                value={dailyLog.achievedToday}
                onChange={(e) => onUpdateDailyLog("achievedToday", e.target.value)}
                placeholder="Catat hasil nyata, quest selesai, atau milestone hari ini..."
                className="w-full p-3 rounded-2xl bg-emerald-50/50 border-2 border-emerald-200 text-sm font-semibold text-slate-700 focus:outline-none focus:border-emerald-400"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
