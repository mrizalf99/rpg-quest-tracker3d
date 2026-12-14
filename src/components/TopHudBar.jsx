import { BarChart3, CheckCircle2, Coins, Download, Flame, GitBranch, Moon, RotateCcw, Sparkles, Sun, Swords, Timer } from "lucide-react";
import { useEffect, useRef } from "react";
import { triggerHaptic } from "../utils/haptics";
import MascotStage from "./MascotStage";

export const NAV_TABS = [
  { id: "quest", label: "Quest", icon: Swords },
  { id: "habit", label: "Habit", icon: CheckCircle2 },
  { id: "skill", label: "Skill Tree", icon: GitBranch },
  { id: "analysis", label: "Analisa", icon: BarChart3 },
  { id: "timer", label: "Timer", icon: Timer },
];

export default function TopHudBar({ hero, quests, mascotMood, darkMode, activeTab, canInstallPwa, onInstallPwa, onSelectTab, onToggleDarkMode, onToggleStreakLit, onIncrementStreak, onResetDemo }) {
  const tabRefs = useRef({});

  useEffect(() => {
    const activeEl = tabRefs.current[activeTab];
    if (activeEl && typeof activeEl.scrollIntoView === "function") {
      activeEl.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  }, [activeTab]);

  const level = Math.floor(hero.xp / 500) + 1;
  const currentLevelXp = hero.xp % 500;
  const xpPercent = Math.min(100, Math.round((currentLevelXp / 500) * 100));

  const completedTodayCount = quests.filter((q) => q.completed).length;
  const dailyTarget = 3;
  const dailyCleared = completedTodayCount >= dailyTarget;
  const dailyPercent = Math.min(100, Math.round((completedTodayCount / dailyTarget) * 100));

  return (
    <header className={`p-3.5 sm:p-5 transition-colors ${darkMode ? "duo-card-night" : "duo-card"}`}>
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3.5">
        {/* MY STAT */}
        <div className="flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <MascotStage mood={mascotMood} streakLit={hero.streakLitToday} size="sm" />

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="px-2 py-0.5 text-[10px] font-black uppercase tracking-wider rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">My Stat</span>
                <span className="px-2 py-0.5 text-xs font-extrabold rounded-full bg-amber-400/20 text-amber-400 border border-amber-400/40">LVL {level}</span>
                {dailyCleared && <span className="px-2 py-0.5 text-[10px] font-black rounded-full bg-emerald-400 text-slate-950">DAILY CLEAR!</span>}
              </div>

              <h1 className={`text-sm sm:text-lg font-bold truncate mt-0.5 ${darkMode ? "text-white" : "text-slate-800"}`}>{hero.name}</h1>

              <div className="flex items-center gap-2 mt-1">
                <span className={`text-[11px] font-extrabold ${darkMode ? "text-slate-300" : "text-slate-500"}`}>
                  Misi Harian:{" "}
                  <strong className="text-emerald-400">
                    {completedTodayCount}/{dailyTarget}
                  </strong>
                </span>
                <div className="w-20 h-2 bg-slate-400/25 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-400 rounded-full transition-all duration-300" style={{ width: `${dailyPercent}%` }} />
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {canInstallPwa && (
              <button
                type="button"
                onClick={() => {
                  triggerHaptic("success");
                  onInstallPwa();
                }}
                className="duo-btn flex items-center gap-1 px-2.5 py-2 rounded-2xl bg-emerald-400 border-emerald-700 text-slate-950 text-xs font-extrabold cursor-pointer"
                title="Install Aplikasi di Chrome"
              >
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">Install</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                triggerHaptic("toggle");
                onToggleDarkMode();
              }}
              className={`duo-btn p-2.5 rounded-2xl border-2 cursor-pointer ${darkMode ? "bg-indigo-950 border-indigo-500 text-amber-300" : "bg-amber-50 border-amber-300 text-amber-600"}`}
              title={darkMode ? "Mode Siang Ceria" : "Mode Malam Ceria"}
            >
              {darkMode ? <Sun className="w-4 h-4 sm:w-5 sm:h-5" /> : <Moon className="w-4 h-4 sm:w-5 sm:h-5" />}
            </button>
          </div>
        </div>

        {/* XP, Gold, Streak Menyala & Reset */}
        <div className="flex flex-wrap items-center gap-2">
          <div className={`flex-1 sm:flex-none min-w-[155px] rounded-2xl px-3 py-1.5 border-2 ${darkMode ? "bg-[#14192E] border-[#2E3863]" : "bg-slate-50 border-slate-200"}`}>
            <div className="flex items-center justify-between text-xs font-extrabold mb-1">
              <span className="flex items-center gap-1 text-sky-400">
                <Sparkles className="w-3.5 h-3.5" /> {hero.xp.toLocaleString()} XP
              </span>
              <span className="text-slate-400">{currentLevelXp}/500</span>
            </div>
            <div className="w-full h-2 bg-slate-400/20 rounded-full overflow-hidden">
              <div className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-teal-400 to-sky-400 transition-all duration-300" style={{ width: `${xpPercent}%` }} />
            </div>
          </div>

          <div className={`flex items-center gap-1.5 rounded-2xl px-3 py-1.5 border-2 border-b-4 ${darkMode ? "bg-amber-950/45 border-amber-500/40" : "bg-amber-50 border-amber-200"}`}>
            <Coins className="w-4 h-4 text-amber-400" />
            <div>
              <div className="text-[9px] font-extrabold uppercase text-amber-400">Gold</div>
              <div className={`text-xs sm:text-sm font-black ${darkMode ? "text-white" : "text-slate-800"}`}>{hero.gold.toLocaleString()}</div>
            </div>
          </div>

          <div
            className={`flex items-center gap-2 rounded-2xl px-2.5 py-1.5 border-2 border-b-4 transition-colors ${
              hero.streakLitToday
                ? darkMode
                  ? "bg-gradient-to-r from-orange-950/80 via-amber-950/70 to-rose-950/70 border-amber-400"
                  : "bg-gradient-to-r from-amber-50 via-orange-50 to-rose-50 border-orange-400"
                : darkMode
                  ? "bg-[#14192E] border-[#2E3863]"
                  : "bg-slate-100 border-slate-300"
            }`}
          >
            <button
              type="button"
              onClick={() => {
                triggerHaptic("toggle");
                onToggleStreakLit();
              }}
              className={`flex items-center justify-center w-8 h-8 rounded-xl border cursor-pointer ${darkMode ? "bg-[#1B213B] border-orange-500/40" : "bg-white border-orange-200"}`}
            >
              <Flame className={`w-5 h-5 ${hero.streakLitToday ? "text-orange-500 fill-amber-400 streak-flame-lit" : "text-slate-400 fill-slate-300"}`} />
            </button>
            <div>
              <div className="flex items-center gap-1">
                <span className={`text-xs font-black ${hero.streakLitToday ? "text-amber-400" : "text-slate-400"}`}>{hero.streakDays}h</span>
                <button
                  type="button"
                  onClick={() => {
                    triggerHaptic("success");
                    onIncrementStreak();
                  }}
                  className="px-1.5 py-0.5 text-[10px] font-extrabold rounded-md bg-orange-500 text-white active:scale-95 cursor-pointer"
                >
                  +1
                </button>
              </div>
              <div className={`text-[10px] font-bold ${darkMode ? "text-slate-300" : "text-slate-500"}`}>{hero.streakLitToday ? "Menyala!" : "Redup"}</div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              triggerHaptic("delete");
              onResetDemo();
            }}
            className={`duo-btn flex items-center gap-1 px-2.5 py-2 rounded-2xl border-2 text-xs font-extrabold cursor-pointer ${darkMode ? "bg-[#14192E] border-[#2E3863] text-slate-300" : "bg-slate-100 border-slate-300 text-slate-600"}`}
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Navigasi Baris ke Kanan */}
      <nav className="mt-3.5 pt-3 border-t border-slate-400/20 flex items-center gap-2 overflow-x-auto no-scrollbar">
        {NAV_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[tab.id] = el;
              }}
              type="button"
              onClick={() => {
                triggerHaptic("tap");
                onSelectTab(tab.id);
              }}
              className={`tactile-press flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-extrabold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isActive ? "bg-gradient-to-r from-emerald-400 to-teal-400 text-slate-950 shadow-xs" : darkMode ? "bg-[#14192E] text-slate-300 hover:bg-[#242D52]" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
