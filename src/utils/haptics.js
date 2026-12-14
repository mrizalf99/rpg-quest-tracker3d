const PATTERNS = {
  tap: 10, // Ketukan mikro tajam saat klik tombol / tab
  swipe: 8, // Getaran halus saat geser halaman
  toggle: 14, // Efek saklar saat ganti tema / streak
  success: [16, 38, 26], // Denyut ganda memuaskan saat quest / habit selesai
  levelUp: [28, 45, 28, 45, 70], // Selebrasi berirama saat naik level
  delete: [22, 30, 15], // Getaran tegas saat menghapus item
};

export function triggerHaptic(type = "tap") {
  try {
    if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
      navigator.vibrate(PATTERNS[type] ?? PATTERNS.tap);
    }
  } catch {
    // Abaikan pada browser desktop yang tidak memiliki motor getar
  }
}
