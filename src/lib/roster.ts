export const shifts = ['P', 'S', 'M', 'L'] as const;
export type Shift = (typeof shifts)[number];

export const shiftName: Record<Shift, string> = { P: 'Pagi', S: 'Siang', M: 'Malam', L: 'Libur' };
export const days = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];
export const dates = [14, 15, 16, 17, 18, 19, 20]; // Desember 2026

export const staff: { name: string; role: string; week: Shift[] }[] = [
  { name: 'dr. Raka', role: 'Dokter jaga', week: ['P', 'P', 'S', 'S', 'L', 'M', 'M'] },
  { name: 'Ns. Maya', role: 'Perawat', week: ['M', 'M', 'L', 'L', 'P', 'P', 'S'] },
  { name: 'Ns. Bagas', role: 'Perawat', week: ['S', 'S', 'L', 'M', 'M', 'L', 'L'] },
  { name: 'Ns. Intan', role: 'Perawat', week: ['P', 'P', 'P', 'S', 'S', 'L', 'L'] },
  { name: 'Ns. Yoga', role: 'Perawat', week: ['L', 'S', 'S', 'P', 'P', 'S', 'S'] },
  { name: 'Ns. Dewi', role: 'Perawat', week: ['S', 'L', 'M', 'M', 'L', 'P', 'P'] },
];

export const count = (weeks: Shift[][], day: number, shift: Shift) =>
  weeks.filter((w) => w[day] === shift).length;

/** Dinas pagi atau siang tepat setelah dinas malam: waktu istirahat kurang. */
export const isTired = (week: Shift[], day: number) =>
  day > 0 && week[day - 1] === 'M' && (week[day] === 'P' || week[day] === 'S');

export function review(weeks: Shift[][]) {
  const issues: string[] = [];
  weeks.forEach((w, i) =>
    w.forEach((_, d) => {
      if (isTired(w, d)) issues.push(`${staff[i].name} belum cukup istirahat: dinas ${days[d]} tepat setelah malam.`);
    }),
  );
  days.forEach((day, d) => {
    for (const s of ['P', 'S', 'M'] as const)
      if (!count(weeks, d, s)) issues.push(`Shift ${shiftName[s].toLowerCase()} hari ${day} belum terisi.`);
  });
  return issues;
}
export const summary = (issues: string[]) =>
  !issues.length
    ? 'Semua shift terisi dan jeda istirahat aman.'
    : issues[0] + (issues.length > 1 ? ` (+${issues.length - 1} peringatan lain)` : '');
