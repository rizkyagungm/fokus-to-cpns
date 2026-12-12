export const source = 'https://data-jdih.menpan.go.id/dokumen/2026kepmenpanrb674.pdf';

export const sections = {
  TWK: { name: 'Wawasan Kebangsaan', count: 30, topics: [
    'Nasionalisme', 'Integritas', 'Bela negara', 'Empat konsensus kebangsaan', 'Bahasa Indonesia',
  ] },
  TIU: { name: 'Intelegensia Umum', count: 35, topics: [
    'Silogisme', 'Penalaran induktif', 'Analitis', 'Berhitung', 'Deret angka', 'Perbandingan kuantitatif',
    'Soal cerita', 'Serial figural', 'Analogi figural', 'Penalaran matriks',
  ] },
  TKP: { name: 'Karakteristik Pribadi', count: 45, topics: [
    'Pelayanan publik', 'Jejaring kerja', 'Sosial budaya', 'Adaptasi TIK', 'Profesionalisme', 'Anti radikalisme',
  ] },
};

export const categories = {
  umum: { name: 'Kebutuhan umum', minimum: { TWK: 65, TIU: 80, TKP: 166 } },
  cumlaude: { name: 'Khusus cum laude', minimum: { TIU: 85, total: 311 } },
  diaspora: { name: 'Khusus diaspora', minimum: { TIU: 85, total: 311 } },
  disabilitas: { name: 'Khusus penyandang disabilitas', minimum: { TIU: 60, total: 286 } },
  papua: { name: 'Khusus putra/putri Papua', minimum: { TIU: 60, total: 286 } },
  olahragawan: { name: 'Khusus olahragawan berprestasi', minimum: null },
};

export const questionCount = Object.values(sections).reduce((total, section) => total + section.count, 0);

export function duration(category, sensoryVision) {
  return category === 'disabilitas' && sensoryVision ? 130 : 100;
}

export function score(questions, answers) {
  const scores = { TWK: 0, TIU: 0, TKP: 0, total: 0 };
  for (const [index, question] of questions.entries()) {
    const points = question.weights[answers[index]] ?? 0;
    scores[question.section] += points;
    scores.total += points;
  }
  return scores;
}

export function evaluate(category, scores) {
  const minimum = categories[category].minimum;
  return minimum && Object.entries(minimum).every(([section, threshold]) => scores[section] >= threshold);
}

export function remainingTime({ deadline, pausedMs }, now = Date.now()) {
  return pausedMs ?? Math.max(0, deadline - now);
}

export function pauseClock(clock, now = Date.now()) {
  const remaining = remainingTime(clock, now);
  return clock.pausedMs == null && remaining > 0 ? { pausedMs: remaining } : null;
}

export function resumeClock({ pausedMs }, now = Date.now()) {
  return pausedMs > 0 ? { deadline: now + pausedMs, pausedMs: null } : null;
}
