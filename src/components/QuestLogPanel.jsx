import { AnimatePresence, motion } from "framer-motion";
import { Check, Plus, Swords, Trash2 } from "lucide-react";
import { useState } from "react";
import { RANK_REWARDS } from "../data/initialData";

export default function QuestLogPanel({ quests, skills, darkMode, onToggleQuest, onAddQuest, onDeleteQuest }) {
  const [filter, setFilter] = useState("All");
  const [showAddForm, setShowAddForm] = useState(false);
  const [title, setTitle] = useState("");
  const [skillCode, setSkillCode] = useState(skills[0]?.code || "INT");
  const [type, setType] = useState("Daily");
  const [rank, setRank] = useState("D");

  const skillMap = Object.fromEntries(skills.map((s) => [s.code, s]));

  const filteredQuests = quests.filter((q) => {
    if (filter === "Daily") return q.type === "Daily" && !q.completed;
    if (filter === "Boss") return q.type === "Boss" && !q.completed;
    if (filter === "Cleared") return q.completed;
    return true;
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    const reward = RANK_REWARDS[rank] || RANK_REWARDS.D;

    onAddQuest({
      id: `Q-${String(Date.now()).slice(-3)}`,
      title: title.trim(),
      type,
      skillCode,
      rank,
      xp: reward.xp,
      gold: reward.gold,
      completed: false,
    });

    setTitle("");
    setShowAddForm(false);
  };

  return (
    <section className={`p-5 transition-colors ${darkMode ? "duo-card-night" : "duo-card"}`}>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <span className="text-xs font-black uppercase tracking-wider text-emerald-400">Quest Log</span>
          <h2 className={`text-xl font-bold flex items-center gap-2 ${darkMode ? "text-white" : "text-slate-800"}`}>
            <Swords className="w-5 h-5 text-sky-400" /> Today&apos;s Quests
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setShowAddForm((v) => !v)}
          className="duo-btn flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-emerald-400 hover:bg-emerald-500 border-emerald-700 text-slate-950 text-xs sm:text-sm font-extrabold cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Add New Quest
        </button>
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2 mb-4">
        {["All", "Daily", "Boss", "Cleared"].map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setFilter(tab)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${
              filter === tab ? "bg-sky-400 text-slate-950" : darkMode ? "bg-[#14192E] text-slate-300 hover:bg-[#242D52]" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Form Tambah Quest */}
      {showAddForm && (
        <form onSubmit={handleSubmit} className={`mb-5 p-4 rounded-2xl border-2 space-y-3 ${darkMode ? "bg-[#14192E] border-sky-500/40" : "bg-sky-50/70 border-sky-200"}`}>
          <input
            type="text"
            placeholder="Tulis nama misi / tugas hari ini..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={`w-full px-3.5 py-2.5 rounded-xl border-2 text-sm font-bold focus:outline-none ${
              darkMode ? "bg-[#0F1324] border-[#2E3863] text-white placeholder-slate-400 focus:border-sky-400" : "bg-white border-slate-200 text-slate-800 focus:border-sky-400"
            }`}
            required
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <select
              value={skillCode}
              onChange={(e) => setSkillCode(e.target.value)}
              className={`px-3 py-2 rounded-xl border-2 text-xs font-extrabold ${darkMode ? "bg-[#0F1324] border-[#2E3863] text-white" : "bg-white border-slate-200 text-slate-800"}`}
            >
              {skills.map((s) => (
                <option key={s.code} value={s.code}>
                  {s.code} — {s.name}
                </option>
              ))}
            </select>

            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className={`px-3 py-2 rounded-xl border-2 text-xs font-extrabold ${darkMode ? "bg-[#0F1324] border-[#2E3863] text-white" : "bg-white border-slate-200 text-slate-800"}`}
            >
              <option value="Daily">Daily Quest</option>
              <option value="Boss">Boss Quest</option>
            </select>

            <select
              value={rank}
              onChange={(e) => setRank(e.target.value)}
              className={`px-3 py-2 rounded-xl border-2 text-xs font-extrabold ${darkMode ? "bg-[#0F1324] border-[#2E3863] text-white" : "bg-white border-slate-200 text-slate-800"}`}
            >
              <option value="E">Rank E (+20 XP)</option>
              <option value="D">Rank D (+50 XP)</option>
              <option value="C">Rank C (+120 XP)</option>
              <option value="B">Rank B (+300 XP)</option>
              <option value="A">Rank A (+600 XP)</option>
            </select>
          </div>

          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setShowAddForm(false)} className={`px-3.5 py-2 rounded-xl text-xs font-extrabold cursor-pointer ${darkMode ? "text-slate-300 hover:bg-[#242D52]" : "text-slate-500 hover:bg-slate-200"}`}>
              Batal
            </button>
            <button type="submit" className="duo-btn px-4 py-2 rounded-xl bg-sky-400 border-sky-700 text-slate-950 text-xs font-extrabold cursor-pointer">
              Simpan Quest
            </button>
          </div>
        </form>
      )}

      {/* Daftar Quest */}
      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {filteredQuests.map((quest) => {
            const skill = skillMap[quest.skillCode] || {
              code: quest.skillCode,
              name: quest.skillCode,
              color: "#64748B",
            };

            return (
              <motion.div
                key={quest.id}
                layout
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className={`p-4 rounded-2xl border-2 border-b-4 transition-colors flex items-center justify-between gap-3 ${
                  quest.completed
                    ? darkMode
                      ? "bg-emerald-950/45 border-emerald-500/50"
                      : "bg-emerald-50/80 border-emerald-300"
                    : darkMode
                      ? "bg-[#14192E] border-[#2E3863] hover:border-sky-400/60"
                      : "bg-white border-slate-200 hover:border-sky-300"
                }`}
              >
                <div className="flex items-start gap-3 min-w-0">
                  <button
                    type="button"
                    onClick={() => onToggleQuest(quest.id)}
                    className={`mt-0.5 w-7 h-7 rounded-xl border-2 flex items-center justify-center shrink-0 cursor-pointer transition-all ${
                      quest.completed ? "bg-emerald-400 border-emerald-600 text-slate-950" : darkMode ? "bg-[#0F1324] border-[#3B477D] hover:border-emerald-400" : "bg-slate-50 border-slate-300 hover:border-emerald-400"
                    }`}
                  >
                    {quest.completed && <Check className="w-4 h-4 stroke-[3]" />}
                  </button>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5 mb-1">
                      <span className="text-[11px] font-black text-slate-400">{quest.id}</span>
                      <span className="px-2 py-0.5 rounded-lg text-[11px] font-black text-white" style={{ backgroundColor: skill.color }}>
                        {skill.code} • {skill.name}
                      </span>
                      {quest.type === "Boss" && <span className="px-2 py-0.5 rounded-lg text-[11px] font-black bg-rose-500/20 text-rose-400 border border-rose-500/30">BOSS</span>}
                      <span className="px-2 py-0.5 rounded-lg text-[11px] font-black bg-amber-400/20 text-amber-400 border border-amber-400/30">
                        Rank {quest.rank} • +{quest.xp} XP
                      </span>
                    </div>

                    <p className={`text-sm sm:text-base font-extrabold ${quest.completed ? "line-through text-slate-400" : darkMode ? "text-white" : "text-slate-800"}`}>{quest.title}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {quest.completed && <span className="hidden sm:inline-block px-2.5 py-1 rounded-xl border-2 border-emerald-400 text-emerald-400 font-display text-xs font-bold -rotate-3">CLEARED!</span>}
                  <button type="button" onClick={() => onDeleteQuest(quest.id)} className="p-2 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-rose-500/15 cursor-pointer" title="Hapus Quest">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {filteredQuests.length === 0 && <div className="text-center py-8 text-sm font-bold text-slate-400">Belum ada quest di kategori ini.</div>}
      </div>
    </section>
  );
}
