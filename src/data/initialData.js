export const STORAGE_KEY = "rpg_quest_tracker3d_state_v1";

export const RANK_REWARDS = {
  E: { xp: 20, gold: 10 },
  D: { xp: 50, gold: 25 },
  C: { xp: 120, gold: 60 },
  B: { xp: 300, gold: 150 },
  A: { xp: 600, gold: 300 },
};

export const INITIAL_SKILLS = [
  { code: "INT", name: "Software Engineering & Tech", xp: 900, color: "#0EA5E9", icon: "💻" },
  { code: "STR", name: "Physical & Stamina", xp: 740, color: "#22C55E", icon: "💪" },
  { code: "CHA", name: "Career & Execution", xp: 600, color: "#F97316", icon: "📣" },
  { code: "WIS", name: "Language & Communication (JP/EN)", xp: 420, color: "#8B5CF6", icon: "📘" },
  { code: "JPN", name: "Japanese Language & Kaiwa", xp: 650, color: "#EC4899", icon: "⛩️" },
  { code: "CHESS", name: "Catur London Opening", xp: 310, color: "#EAB308", icon: "♟️" },
];

export const INITIAL_QUESTS = [
  {
    id: "Q-008",
    title: "Bangun mini-project CRUD React + Node.js REST API",
    type: "Boss",
    skillCode: "INT",
    rank: "B",
    xp: 300,
    gold: 150,
    completed: false,
  },
  {
    id: "Q-006",
    title: "Perbarui CV Bahasa Inggris ATS-friendly",
    type: "Daily",
    skillCode: "CHA",
    rank: "D",
    xp: 50,
    gold: 25,
    completed: true,
  },
  {
    id: "Q-016",
    title: "Latihan 20 kanji & kosakata Irodori untuk JFT-Basic A2",
    type: "Daily",
    skillCode: "JPN",
    rank: "D",
    xp: 50,
    gold: 25,
    completed: false,
  },
  {
    id: "Q-020",
    title: "Tambahkan fitur album & playlist di RizTube",
    type: "Daily",
    skillCode: "INT",
    rank: "C",
    xp: 120,
    gold: 60,
    completed: false,
  },
  {
    id: "Q-023",
    title: "Latihan taktik catur London Opening (3 game analisis)",
    type: "Daily",
    skillCode: "CHESS",
    rank: "D",
    xp: 50,
    gold: 25,
    completed: false,
  },
];

export const INITIAL_HABITS = [
  { id: "H-1", title: "Push-up & stretching pagi 30 repetisi", skillCode: "STR", streak: 7, doneToday: true },
  { id: "H-2", title: "Review Anki Kanji & Kosakata Jepang (15 menit)", skillCode: "JPN", streak: 12, doneToday: true },
  { id: "H-3", title: "Coding / Refactor proyek pribadi minimal 45 menit", skillCode: "INT", streak: 5, doneToday: false },
  { id: "H-4", title: "Membaca buku / dokumentasi teknis 20 halaman", skillCode: "WIS", streak: 4, doneToday: false },
];

export const INITIAL_STATE = {
  hero: {
    name: "Muhamad Rizal Fahlefi",
    title: "Code & Kanji Crafter",
    xp: 2400,
    gold: 1215,
    streakDays: 7,
    streakLitToday: true,
  },
  skills: INITIAL_SKILLS,
  quests: INITIAL_QUESTS,
  habits: INITIAL_HABITS,
  dailyLog: {
    date: new Date().toLocaleDateString("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }),
    workedOnToday: "Merombak tampilan rpg-quest-tracker3d ke gaya kartun ceria, latihan kosakata Irodori, dan menjaga rutinitas push-up pagi.",
    achievedToday: "Menyelesaikan Q-006 (CV ATS-friendly), menyalakan Streak Hari ke-7, dan menyelesaikan 2 dari 4 habit harian.",
  },
};
