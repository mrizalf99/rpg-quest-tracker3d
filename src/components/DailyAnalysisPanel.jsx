import { BarChart3, CheckCircle2, Flame, Sparkles, Trophy, Zap } from "lucide-react";

export default function DailyAnalysisPanel({ hero, quests, habits, skills, darkMode }) {
  const completedQuests = quests.filter((q) => q.completed);
  const completedHabits = habits.filter((h) => h.doneToday);

  const questXpToday = completedQuests.reduce((acc, q) => acc + q.xp, 0);
  const habitXpToday = completedHabits.length * 25;
  const totalXpToday = questXpToday + habitXpToday;
  const totalGoldToday = completedQuests.reduce((acc, q) => acc + q.gold, 0);

  // Hitung XP hari ini per cabang skill
  const skillXpMap = {};
  completedQuests.forEach((q) => {
    skillXpMap[q.skillCode] = (skillXpMap[q.skillCode] || 0) + q.xp;
  });
  completedHabits.forEach((h) => {
    skillXpMap[h.skillCode] = (skillXpMap[h.skillCode] || 0) + 25;
  });

  const sortedActiveSkills = Object.entries(skillXpMap)
    .sort((a, b) => b[1] - a[1])
    .map(([code, xp]) => {
      const found = skills.find((s) => s.code === code);
      return {
        code,
        name: found ? found.name : code,
        color: found ? found.color : "#38BDF8",
        xp,
      };
    });

  // Hitung skor produktivitas harian (%)
  const questScore = Math.min(1, completedQuests.length / 3);
  const habitScore = habits.length > 0 ? completedHabits.length / habits.length : 0;
  const dailyScorePercent = Math.round(((questScore + habitScore) / 2) * 100);

  const statusLabel = dailyScorePercent >= 80 ? "Luar Biasa!" : dailyScorePercent >= 50 ? "On Track!" : dailyScorePercent > 0 ? "Mulai Bergerak" : "Siap Memulai";

  // Logika pembuatan kalimat analisa otomatis
  const generateAutoNarrative = () => {
    if (completedQuests.length === 0 && completedHabits.length === 0) {
      return "Belum ada quest atau habit yang dicentang hari ini. Selesaikan 1 quest atau 1 habit pertamamu untuk mulai menyalakan progres dan mengumpulkan XP!";
    }

    const parts = [];
    if (completedQuests.length > 0) {
      const questNames = completedQuests.map((q) => `${q.id} (${q.title})`).join(", ");
      parts.push(`Kamu telah menuntaskan ${completedQuests.length} quest (${questNames}) dengan perolehan +${questXpToday} XP dan +${totalGoldToday} Gold`);
    }
    if (completedHabits.length > 0) {
      parts.push(`menjalankan ${completedHabits.length} dari ${habits.length} habit harian (+${habitXpToday} XP)`);
    }

    let summary = `Hari ini ${parts.join(" serta ")}. `;

    if (sortedActiveSkills.length > 0) {
      const top = sortedActiveSkills[0];
      summary += `Cabang skill paling aktif hari ini adalah ${top.code} — ${top.name} (+${top.xp} XP). `;
    }

    if (completedQuests.length >= 3) {
      summary += "Target harian 3/3 quest sudah tercapai (DAILY CLEAR)!";
    } else {
      const sisa = 3 - completedQuests.length;
      summary += `Tinggal ${sisa} quest lagi untuk mencapai status DAILY CLEAR.`;
    }

    return summary;
  };

  return (
    <section className={`p-5 transition-colors ${darkMode ? "duo-card-night" : "duo-card"}`}>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <span className="text-xs font-black uppercase tracking-wider text-violet-400">Auto Daily Report</span>
          <h2 className={`text-xl font-bold flex items-center gap-2 ${darkMode ? "text-white" : "text-slate-800"}`}>
            <BarChart3 className="w-5 h-5 text-violet-400" /> Analisa Harian Otomatis
          </h2>
        </div>

        <span className="px-3 py-1 rounded-full text-xs font-black bg-violet-500/20 text-violet-300 border border-violet-500/30">
          Skor Hari Ini: {dailyScorePercent}% • {statusLabel}
        </span>
      </div>

      {/* Ringkasan Naratif Otomatis */}
      <div className={`p-4 rounded-2xl border-2 mb-4 ${darkMode ? "bg-indigo-950/60 border-indigo-500/40 text-indigo-100" : "bg-violet-50 border-violet-200 text-slate-700"}`}>
        <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-violet-400 mb-1.5">
          <Sparkles className="w-4 h-4" /> Ringkasan Pencapaian Hari Ini
        </div>
        <p className="text-sm font-bold leading-relaxed">{generateAutoNarrative()}</p>
      </div>

      {/* Kartu Metrik Otomatis */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-4">
        <div className={`p-3 rounded-2xl border-2 ${darkMode ? "bg-[#14192E] border-[#2E3863]" : "bg-slate-50 border-slate-200"}`}>
          <div className="text-[11px] font-extrabold text-slate-400">XP Hari Ini</div>
          <div className="text-lg font-black text-sky-400 mt-0.5">+{totalXpToday} XP</div>
        </div>

        <div className={`p-3 rounded-2xl border-2 ${darkMode ? "bg-[#14192E] border-[#2E3863]" : "bg-slate-50 border-slate-200"}`}>
          <div className="text-[11px] font-extrabold text-slate-400">Gold Hari Ini</div>
          <div className="text-lg font-black text-amber-400 mt-0.5">+{totalGoldToday}</div>
        </div>

        <div className={`p-3 rounded-2xl border-2 ${darkMode ? "bg-[#14192E] border-[#2E3863]" : "bg-slate-50 border-slate-200"}`}>
          <div className="text-[11px] font-extrabold text-slate-400">Quest Selesai</div>
          <div className="text-lg font-black text-emerald-400 mt-0.5">{completedQuests.length} Quest</div>
        </div>

        <div className={`p-3 rounded-2xl border-2 ${darkMode ? "bg-[#14192E] border-[#2E3863]" : "bg-slate-50 border-slate-200"}`}>
          <div className="text-[11px] font-extrabold text-slate-400">Streak Aktif</div>
          <div className="text-lg font-black text-orange-400 mt-0.5 flex items-center gap-1">
            <Flame className="w-4 h-4 fill-amber-400" /> {hero.streakDays} Hari
          </div>
        </div>
      </div>

      {/* Daftar Otomatis Yang Telah Dicapai Hari Ini */}
      <div className="space-y-3">
        <div className={`p-3.5 rounded-2xl border-2 ${darkMode ? "bg-[#14192E] border-[#2E3863]" : "bg-emerald-50/60 border-emerald-200"}`}>
          <div className="flex items-center gap-1.5 text-xs font-black uppercase text-emerald-400 mb-2">
            <Trophy className="w-4 h-4" /> Daftar Pencapaian Otomatis ({completedQuests.length + completedHabits.length} Item)
          </div>

          {completedQuests.length === 0 && completedHabits.length === 0 ? (
            <p className="text-xs font-bold text-slate-400">Belum ada aktivitas selesai hari ini.</p>
          ) : (
            <ul className="space-y-1.5">
              {completedQuests.map((q) => (
                <li key={q.id} className="flex items-center justify-between text-xs font-extrabold gap-2">
                  <span className="flex items-center gap-1.5 truncate">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className="truncate">[Quest] {q.title}</span>
                  </span>
                  <span className="text-emerald-400 shrink-0">+{q.xp} XP</span>
                </li>
              ))}
              {completedHabits.map((h) => (
                <li key={h.id} className="flex items-center justify-between text-xs font-extrabold gap-2">
                  <span className="flex items-center gap-1.5 truncate">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span className="truncate">[Habit] {h.title}</span>
                  </span>
                  <span className="text-amber-400 shrink-0">+25 XP</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Cabang Skill Terlatih Hari Ini */}
        {sortedActiveSkills.length > 0 && (
          <div className={`p-3.5 rounded-2xl border-2 ${darkMode ? "bg-[#14192E] border-[#2E3863]" : "bg-sky-50/60 border-sky-200"}`}>
            <div className="flex items-center gap-1.5 text-xs font-black uppercase text-sky-400 mb-2">
              <Zap className="w-4 h-4" /> Cabang Skill yang Bertambah Hari Ini
            </div>
            <div className="flex flex-wrap gap-2">
              {sortedActiveSkills.map((s) => (
                <span key={s.code} className="px-2.5 py-1 rounded-xl text-xs font-black text-white" style={{ backgroundColor: s.color }}>
                  {s.code} • +{s.xp} XP
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
