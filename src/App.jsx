import { useEffect, useRef, useState } from "react";
import DailyAnalysisPanel from "./components/DailyAnalysisPanel";
import FocusTimerPanel from "./components/FocusTimerPanel";
import HabitPanel from "./components/HabitPanel";
import LevelUpModal from "./components/LevelUpModal";
import QuestLogPanel from "./components/QuestLogPanel";
import SkillTreePanel from "./components/SkillTreePanel";
import TopHudBar, { NAV_TABS } from "./components/TopHudBar";
import { INITIAL_STATE, STORAGE_KEY } from "./data/initialData";
import { triggerHaptic } from "./utils/haptics";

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
  const [slideDir, setSlideDir] = useState("right");
  const [mascotMood, setMascotMood] = useState("happy");
  const [xpBanner, setXpBanner] = useState(null);
  const [levelUpInfo, setLevelUpInfo] = useState(null);
  const [deferredPrompt, setDeferredPrompt] = useState(null);

  const mainRef = useRef(null);
  const dragState = useRef({ active: false, startX: 0, startY: 0, deltaX: 0, lockedAxis: null });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  useEffect(() => {
    localStorage.setItem("rpg_quest_tracker3d_dark", String(darkMode));
  }, [darkMode]);

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleInstallPwa = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === "accepted") {
      setDeferredPrompt(null);
    }
  };

  const triggerReaction = (mood, message) => {
    setMascotMood(mood);
    if (message) {
      setXpBanner(message);
      setTimeout(() => setXpBanner(null), 2000);
    }
    setTimeout(() => setMascotMood("happy"), 1400);
  };

  const applyXpChange = (prevState, deltaXp, deltaGold = 0, extraHero = {}) => {
    const oldLevel = Math.floor(prevState.hero.xp / 500) + 1;
    const nextXp = Math.max(0, prevState.hero.xp + deltaXp);
    const newLevel = Math.floor(nextXp / 500) + 1;
    const leveledUp = newLevel > oldLevel;
    const bonusGold = leveledUp ? 50 : 0;

    if (leveledUp) {
      triggerHaptic("levelUp");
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

  const switchTabByIndex = (nextIdx) => {
    const currentIdx = TAB_ORDER.indexOf(activeTab);
    if (nextIdx < 0 || nextIdx >= TAB_ORDER.length || nextIdx === currentIdx) return;
    setSlideDir(nextIdx > currentIdx ? "right" : "left");
    triggerHaptic("swipe");
    setActiveTab(TAB_ORDER[nextIdx]);
  };

  const handleSelectTab = (tabId) => {
    const nextIdx = TAB_ORDER.indexOf(tabId);
    const currentIdx = TAB_ORDER.indexOf(activeTab);
    if (nextIdx !== currentIdx) {
      setSlideDir(nextIdx > currentIdx ? "right" : "left");
      setActiveTab(tabId);
    }
  };

  // Pointer & Touch Swipe langsung lewat DOM transform (0 re-render saat menggeser)
  const handlePointerDown = (e) => {
    if (e.target.closest("input, textarea, select, nav")) return;
    dragState.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      deltaX: 0,
      lockedAxis: null,
    };
  };

  const handlePointerMove = (e) => {
    const ds = dragState.current;
    if (!ds.active) return;

    const dx = e.clientX - ds.startX;
    const dy = e.clientY - ds.startY;

    if (!ds.lockedAxis) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      ds.lockedAxis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
    }

    if (ds.lockedAxis === "x" && mainRef.current) {
      ds.deltaX = dx;
      const damped = Math.max(-75, Math.min(75, dx * 0.45));
      mainRef.current.style.transform = `translate3d(${damped}px, 0, 0)`;
    }
  };

  const handlePointerEnd = () => {
    const ds = dragState.current;
    if (!ds.active) return;

    if (mainRef.current) {
      mainRef.current.style.transform = "";
    }

    if (ds.lockedAxis === "x" && Math.abs(ds.deltaX) > 48) {
      const idx = TAB_ORDER.indexOf(activeTab);
      if (ds.deltaX < 0) {
        switchTabByIndex(idx + 1); // Geser ke kiri -> buka tab di sebelah kanan
      } else {
        switchTabByIndex(idx - 1); // Geser ke kanan -> kembali ke tab di sebelah kiri
      }
    }

    dragState.current.active = false;
  };

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      className={`swipe-zone min-h-screen pb-8 overflow-x-clip transition-colors duration-200 ${darkMode ? "bg-gradient-to-b from-[#0F1324] via-[#151B33] to-[#1A2140] text-slate-100" : "bg-[#FFFDF7] text-slate-800"}`}
    >
      {xpBanner && (
        <div className="slide-from-right fixed top-4 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-2xl bg-emerald-400 border-b-4 border-emerald-700 text-slate-950 font-display font-bold text-xs sm:text-sm shadow-lg whitespace-nowrap">
          {xpBanner}
        </div>
      )}

      <LevelUpModal levelUpInfo={levelUpInfo} darkMode={darkMode} streakLit={state.hero.streakLitToday} onClose={() => setLevelUpInfo(null)} />

      <div className="max-w-4xl mx-auto px-3.5 sm:px-4 pt-3.5 space-y-3.5">
        <TopHudBar
          hero={state.hero}
          quests={state.quests}
          mascotMood={mascotMood}
          darkMode={darkMode}
          activeTab={activeTab}
          canInstallPwa={Boolean(deferredPrompt)}
          onInstallPwa={handleInstallPwa}
          onSelectTab={handleSelectTab}
          onToggleDarkMode={() => setDarkMode((d) => !d)}
          onToggleStreakLit={handleToggleStreakLit}
          onIncrementStreak={handleIncrementStreak}
          onResetDemo={handleResetDemo}
        />

        <main ref={mainRef} key={activeTab} className={slideDir === "right" ? "slide-from-right" : "slide-from-left"}>
          {activeTab === "quest" && <QuestLogPanel quests={state.quests} skills={state.skills} darkMode={darkMode} onToggleQuest={handleToggleQuest} onAddQuest={handleAddQuest} onDeleteQuest={handleDeleteQuest} />}

          {activeTab === "habit" && <HabitPanel habits={state.habits} skills={state.skills} darkMode={darkMode} onToggleHabit={handleToggleHabit} onAddHabit={handleAddHabit} />}

          {activeTab === "skill" && <SkillTreePanel skills={state.skills} darkMode={darkMode} onAddSkill={handleAddSkill} />}

          {activeTab === "analysis" && <DailyAnalysisPanel hero={state.hero} quests={state.quests} habits={state.habits} skills={state.skills} darkMode={darkMode} />}

          {activeTab === "timer" && <FocusTimerPanel darkMode={darkMode} />}
        </main>
      </div>
    </div>
  );
}
