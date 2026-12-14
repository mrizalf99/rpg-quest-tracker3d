import { motion } from "framer-motion";
import { GitBranch, Plus } from "lucide-react";
import { useState } from "react";

export default function SkillTreePanel({ skills, darkMode, onAddSkill }) {
  const [showSkillForm, setShowSkillForm] = useState(false);
  const [newCode, setNewCode] = useState("");
  const [newName, setNewName] = useState("");
  const [newColor, setNewColor] = useState("#10B981");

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
    <section className={`p-5 transition-colors ${darkMode ? "duo-card-night" : "duo-card"}`}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <span className="text-xs font-black uppercase tracking-wider text-sky-400">Progression</span>
          <h2 className={`text-xl font-bold flex items-center gap-2 ${darkMode ? "text-white" : "text-slate-800"}`}>
            <GitBranch className="w-5 h-5 text-sky-400" /> Skill Tree
          </h2>
        </div>

        <button type="button" onClick={() => setShowSkillForm((v) => !v)} className="duo-btn flex items-center gap-1 px-3.5 py-2 rounded-2xl bg-sky-400 hover:bg-sky-500 border-sky-700 text-slate-950 text-xs font-extrabold cursor-pointer">
          <Plus className="w-4 h-4" /> Cabang Baru
        </button>
      </div>

      {showSkillForm && (
        <form onSubmit={handleCreateSkill} className={`mb-4 p-4 rounded-2xl border-2 space-y-2.5 ${darkMode ? "bg-[#14192E] border-sky-500/40" : "bg-slate-50 border-slate-200"}`}>
          <div className="grid grid-cols-3 gap-2">
            <input
              type="text"
              maxLength={8}
              placeholder="Kode (ART)"
              value={newCode}
              onChange={(e) => setNewCode(e.target.value)}
              className={`col-span-1 px-3 py-2 rounded-xl border-2 text-xs font-extrabold uppercase focus:outline-none ${darkMode ? "bg-[#0F1324] border-[#2E3863] text-white" : "bg-white border-slate-200 text-slate-800"}`}
              required
            />
            <input
              type="text"
              placeholder="Nama Cabang Skill Lengkap"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className={`col-span-2 px-3 py-2 rounded-xl border-2 text-xs font-bold focus:outline-none ${darkMode ? "bg-[#0F1324] border-[#2E3863] text-white" : "bg-white border-slate-200 text-slate-800"}`}
              required
            />
          </div>
          <div className="flex items-center justify-between">
            <label className={`flex items-center gap-2 text-xs font-bold ${darkMode ? "text-slate-300" : "text-slate-600"}`}>
              Warna Lencana:
              <input type="color" value={newColor} onChange={(e) => setNewColor(e.target.value)} className="w-7 h-7 rounded cursor-pointer border-0" />
            </label>
            <button type="submit" className="duo-btn px-3.5 py-1.5 rounded-xl bg-emerald-400 border-emerald-700 text-slate-950 text-xs font-extrabold cursor-pointer">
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
            <div key={skill.code} className={`p-3.5 rounded-2xl border-2 ${darkMode ? "bg-[#14192E] border-[#2E3863]" : "bg-slate-50/90 border-slate-100"}`}>
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-base">{skill.icon}</span>
                  <span className="px-2 py-0.5 rounded-lg text-[11px] font-black text-white shrink-0" style={{ backgroundColor: skill.color }}>
                    {skill.code}
                  </span>
                  <span className={`text-xs sm:text-sm font-extrabold truncate ${darkMode ? "text-white" : "text-slate-700"}`}>{skill.name}</span>
                </div>
                <span className="text-xs font-black text-slate-400 shrink-0">
                  Lv.{skillLevel} ({skill.xp} XP)
                </span>
              </div>
              <div className="w-full h-2.5 bg-slate-400/20 rounded-full overflow-hidden">
                <motion.div className="h-full rounded-full" style={{ backgroundColor: skill.color }} animate={{ width: `${progress}%` }} transition={{ type: "spring", stiffness: 220, damping: 20 }} />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
