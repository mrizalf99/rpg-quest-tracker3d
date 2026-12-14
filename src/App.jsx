import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import DailyAnalysisPanel from "./components/DailyAnalysisPanel";
import FocusTimerPanel from "./components/FocusTimerPanel";
import HabitPanel from "./components/HabitPanel";
import LevelUpModal from "./components/LevelUpModal";
import QuestLogPanel from "./components/QuestLogPanel";
import SkillTreePanel from "./components/SkillTreePanel";
import TopHudBar, { NAV_TABS } from "./components/TopHudBar";
import { INITIAL_STATE, STORAGE_KEY } from "./data/initialData";

const TAB_ORDER = NAV_TABS.map((t) => t.id);

export default function App() {
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_STATE;
    } catch {
      return INITIAL_STATE;
    }
  });

  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem("rpg_quest_tracker3d_dark") === "true";
    } catch {
      return false;
    }
  });

  const [activeTab, setActiveTab] = useState("quest");
  const [mascotMood, setMascotMood] = useState("happy");
  const [xpBanner, setXpBanner] = useState(null);
  const [levelUpInfo, setLevelUpInfo] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  useEffect(() => {
    localStorage.setItem("rpg_quest_tracker3d_dark", String(darkMode));
  }, [darkMode]);

  const triggerReaction = (mood, message) => {
    setMascotMood(mood);
    if (message) {
      setXpBanner(message);
      setTimeout(() => setXpBanner(null), 2200);
    }
    setTimeout(() => setMascotMood("happy"), 1800);
  };

  const applyXpChange = (prevState, deltaXp, deltaGold = 0, extraHero = {}) => {
    const oldLevel = Math.floor(prevState.hero.xp / 500) + 1;
    const nextXp = Math.max(0, prevState.hero.xp + deltaXp);
    const newLevel = Math.floor(nextXp / 500) + 1;
    const leveledUp = newLevel > oldLevel;
    const bonusGold = leveledUp ? 50 : 0;

    if (leveledUp) {
      setLevelUpInfo({ oldLevel, newLevel, bonusGold });
    }

    return {
      ...prevState.hero,
      ...extraHero,
      xp: nextXp,
      gold: Math.max(0, prevState.hero.gold + deltaGold + bonusGold),
    };
  };

  const handleToggleQuest = (questId) => {
    setState((prev) => {
      const target = prev.quests.find((q) => q.id === questId);
      if (!target) return prev;

      const nowCompleted = !target.completed;
      const deltaXp = nowCompleted ? target.xp : -target.xp;
      const deltaGold = nowCompleted ? target.gold : -target.gold;

      if (nowCompleted) {
        triggerReaction("celebrate", `+${target.xp} XP & +${target.gold} Gold!`);
      }

      return {
        ...prev,
        hero: applyXpChange(prev, deltaXp, deltaGold, {
          streakLitToday: nowCompleted ? true : prev.hero.streakLitToday,
        }),
        skills: prev.skills.map((s) => (s.code === target.skillCode ? { ...s, xp: Math.max(0, s.xp + deltaXp) } : s)),
        quests: prev.quests.map((q) => (q.id === questId ? { ...q, completed: nowCompleted } : q)),
      };
    });
  };

  const handleAddQuest = (newQuest) => {
    setState((prev) => ({ ...prev, quests: [newQuest, ...prev.quests] }));
    triggerReaction("excited", "Quest baru ditambahkan!");
  };

  const handleDeleteQuest = (questId) => {
    setState((prev) => ({
      ...prev,
      quests: prev.quests.filter((q) => q.id !== questId),
    }));
  };

  const handleAddSkill = (newSkill) => {
    setState((prev) => {
      if (prev.skills.some((s) => s.code === newSkill.code)) return prev;
      return { ...prev, skills: [...prev.skills, newSkill] };
    });
    triggerReaction("excited", `Cabang skill ${newSkill.code} aktif!`);
  };

  const handleToggleHabit = (habitId) => {
    setState((prev) => {
      const target = prev.habits.find((h) => h.id === habitId);
      if (!target) return prev;
      const nextDone = !target.doneToday;
      const deltaXp = nextDone ? 25 : -25;

      if (nextDone) {
        triggerReaction("celebrate", "Habit selesai! +25 XP");
      }

      return {
        ...prev,
        hero: applyXpChange(prev, deltaXp, 0, {
          streakLitToday: nextDone ? true : prev.hero.streakLitToday,
        }),
        skills: prev.skills.map((s) => (s.code === target.skillCode ? { ...s, xp: Math.max(0, s.xp + deltaXp) } : s)),
        habits: prev.habits.map((h) =>
          h.id === habitId
            ? {
                ...h,
                doneToday: nextDone,
                streak: nextDone ? h.streak + 1 : Math.max(0, h.streak - 1),
              }
            : h,
        ),
      };
    });
  };

  const handleAddHabit = (newHabit) => {
    setState((prev) => ({ ...prev, habits: [...prev.habits, newHabit] }));
  };

  const handleToggleStreakLit = () => {
    setState((prev) => ({
      ...prev,
      hero: { ...prev.hero, streakLitToday: !prev.hero.streakLitToday },
    }));
  };

  const handleIncrementStreak = () => {
    setState((prev) => ({
      ...prev,
      hero: {
        ...prev.hero,
        streakDays: prev.hero.streakDays + 1,
        streakLitToday: true,
      },
    }));
    triggerReaction("celebrate", "Streak menyala +1 hari!");
  };

  const handleResetDemo = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(INITIAL_STATE);
    setLevelUpInfo(null);
    triggerReaction("happy", "Data direset ke demo awal");
  };

  const handleDragEnd = (_event, info) => {
    const idx = TAB_ORDER.indexOf(activeTab);
    if (info.offset.x < -65 && idx < TAB_ORDER.length - 1) {
      setActiveTab(TAB_ORDER[idx + 1]);
    } else if (info.offset.x > 65 && idx > 0) {
      setActiveTab(TAB_ORDER[idx - 1]);
    }
  };

  return (
    <div className={`min-h-screen pb-10 transition-colors duration-300 ${darkMode ? "bg-gradient-to-b from-[#0F1324] via-[#151B33] to-[#1A2140] text-slate-100" : "bg-[#FFFDF7] text-slate-800"}`}>
      {/* Banner XP */}
      <AnimatePresence>
        {xpBanner && (
          <motion.div
            initial={{ opacity: 0, y: -24, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.9 }}
            className="fixed top-5 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-2xl bg-emerald-400 border-b-4 border-emerald-700 text-slate-950 font-display font-bold text-sm shadow-lg"
          >
            {xpBanner}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Pop-up Level Up */}
      <LevelUpModal levelUpInfo={levelUpInfo} darkMode={darkMode} streakLit={state.hero.streakLitToday} onClose={() => setLevelUpInfo(null)} />

      <div className="max-w-4xl mx-auto px-4 pt-4 space-y-4 overflow-x-clip">
        <TopHudBar
          hero={state.hero}
          quests={state.quests}
          mascotMood={mascotMood}
          darkMode={darkMode}
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          onToggleDarkMode={() => setDarkMode((d) => !d)}
          onToggleStreakLit={handleToggleStreakLit}
          onIncrementStreak={handleIncrementStreak}
          onResetDemo={handleResetDemo}
        />

        {/* 1 Tampilan = 1 Fitur (Geser kiri/kanan) */}
        <motion.div
          key={activeTab}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.18}
          onDragEnd={handleDragEnd}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: "spring", stiffness: 320, damping: 26 }}
        >
          {activeTab === "quest" && <QuestLogPanel quests={state.quests} skills={state.skills} darkMode={darkMode} onToggleQuest={handleToggleQuest} onAddQuest={handleAddQuest} onDeleteQuest={handleDeleteQuest} />}

          {activeTab === "habit" && <HabitPanel habits={state.habits} skills={state.skills} darkMode={darkMode} onToggleHabit={handleToggleHabit} onAddHabit={handleAddHabit} />}

          {activeTab === "skill" && <SkillTreePanel skills={state.skills} darkMode={darkMode} onAddSkill={handleAddSkill} />}

          {activeTab === "analysis" && <DailyAnalysisPanel hero={state.hero} quests={state.quests} habits={state.habits} skills={state.skills} darkMode={darkMode} />}

          {activeTab === "timer" && <FocusTimerPanel darkMode={darkMode} />}
        </motion.div>
      </div>
    </div>
  );
}
