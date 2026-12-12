import assert from 'node:assert/strict';
import { test } from 'node:test';
import { categories, sections, duration, score, evaluate, remainingTime, pauseClock, resumeClock } from '../rules.mjs';
import { packageIds, questions, questionBankFor, questionBankVersion } from '../questions.mjs';

test('paket mencakup setiap topik dengan komposisi dan bobot yang benar', () => {
  assert.equal(questions.length, 110);
  assert.equal(new Set(questions.map(q => q.prompt)).size, 110);
  for (const [section, { count, topics }] of Object.entries(sections)) {
    const group = questions.filter(q => q.section === section);
    assert.equal(group.length, count);
    assert.deepEqual(new Set(group.map(q => q.topic)), new Set(topics));
    for (const q of group) {
      assert.equal(q.options.length, 5);
      assert.equal(new Set(q.options).size, 5);
      assert.ok(q.explanation.length > 20);
      assert.deepEqual([...q.weights].sort((a,b) => a-b), section === 'TKP' ? [1,2,3,4,5] : [0,0,0,0,5]);
    }
  }
});

test('jawaban kosong bernilai nol dan skor maksimum 550', () => {
  assert.deepEqual(score(questions, {}), { TWK: 0, TIU: 0, TKP: 0, total: 0 });
  const answers = questions.map(q => q.weights.indexOf(5));
  assert.deepEqual(score(questions, answers), { TWK: 150, TIU: 175, TKP: 225, total: 550 });
  const tkp = questions.findIndex(q => q.section === 'TKP');
  assert.equal(score(questions, { [tkp]: questions[tkp].weights.indexOf(2) }).total, 2);
});

test('kebutuhan umum memenuhi semua ambang batas secara inklusif', () => {
  assert.equal(evaluate('umum', { TWK: 65, TIU: 80, TKP: 166 }), true);
  assert.equal(evaluate('umum', { TWK: 150, TIU: 175, TKP: 165 }), false);
});

test('kebutuhan khusus memakai TIU dan total atau memerlukan data kelompok', () => {
  for (const [category, tiu, total] of [['cumlaude',85,311], ['diaspora',85,311], ['disabilitas',60,286], ['papua',60,286]]) {
    assert.equal(evaluate(category, { TIU: tiu, total }), true);
    assert.equal(evaluate(category, { TIU: tiu - 5, total }), false);
    assert.equal(evaluate(category, { TIU: tiu, total: total - 1 }), false);
  }
  assert.equal(evaluate('olahragawan', { total: 550 }), null);
  assert.equal(Object.keys(categories).length, 6);
});

test('perpanjangan waktu hanya untuk disabilitas sensorik netra pada kebutuhan khusus disabilitas', () => {
  assert.equal(duration('umum', true), 100);
  assert.equal(duration('disabilitas', false), 100);
  assert.equal(duration('disabilitas', true), 130);
  assert.equal(remainingTime({ deadline: 1200 }, 201), 999);
  assert.equal(remainingTime({ deadline: 1200 }, 1200), 0);
  assert.equal(remainingTime({ deadline: 1200 }, 2000), 0);
});

function assertComparableOptions(packageQuestions, id) {
  for (const section of ['TWK', 'TKP']) {
    const group = packageQuestions.filter(question => question.section === section);
    for (const length of [option => option.length, option => option.split(/\s+/).length]) {
      const ranks = [0, 0, 0, 0, 0];
      let comparable = 0;
      for (const question of group) {
        const best = question.weights.indexOf(5);
        const sizes = question.options.map(length);
        const target = sizes[best];
        const shorter = sizes.filter(size => size < target).length;
        const equal = sizes.filter(size => size === target).length;
        for (let rank = shorter; rank < shorter + equal; rank++) ranks[rank] += 1 / equal;
        if (sizes.filter(size => Math.abs(size - target) <= Math.max(1, target * .35)).length >= 3) comparable++;
      }
      assert.ok(ranks.every(count => count <= group.length / 3), `Paket ${id}, ${section}: ${ranks.join(', ')}`);
      assert.ok(comparable >= group.length * .85, `Paket ${id}, ${section}: ${comparable} opsi terbaik sebanding`);
    }
  }
}

test('panjang opsi bukan petunjuk konsisten pada TWK dan TKP', () => {
  for (const id of packageIds) assertComparableOptions(questionBankFor(questionBankVersion, id), id);
});

test('jeda menyimpan sisa waktu persis dan bisa dilanjutkan setelah muat ulang', () => {
  const clock = { deadline: 10_500 };
  assert.equal(remainingTime(clock, 3_250), 7_250);
  const paused = JSON.parse(JSON.stringify({ ...clock, ...pauseClock(clock, 3_250) }));
  assert.equal(remainingTime(paused, 60_000), 7_250);
  assert.equal(remainingTime(resumeClock(paused, 60_000), 61_200), 6_050);
  assert.equal(remainingTime(resumeClock(paused, 60_000), 67_250), 0);
});

test('jam kedaluwarsa tidak bisa dijeda atau dihidupkan kembali', () => {
  const clock = { deadline: 10_000 };
  assert.equal(pauseClock(clock, 10_000), null);
  assert.equal(resumeClock(clock, 10_500), null);
});

function assertBalancedPositions(packageQuestions, id) {
  const positions = packageQuestions.slice(0, 65).map(question => question.weights.indexOf(5));
  assert.notDeepEqual(positions.slice(25), positions.slice(0, 40));
  const tkp = packageQuestions.slice(65);
  assert.ok(new Set(tkp.map(question => question.weights.join(''))).size >= 30);
  for (const section of ['TWK', 'TIU', 'TKP']) {
    const counts = [0, 0, 0, 0, 0];
    const group = packageQuestions.filter(question => question.section === section);
    for (const question of group) counts[question.weights.indexOf(5)]++;
    assert.ok(counts.every(count => count >= 3 && count <= group.length / 3), `Paket ${id}, ${section}: ${counts}`);
  }
}

test('paket tidak mengulang posisi kunci atau membatasi bobot TKP pada rotasi tetap', () => {
  for (const id of packageIds) assertBalancedPositions(questionBankFor(questionBankVersion, id), id);
});

test('serial figural memberi bukti arah berikutnya dan analogi menguji pola yang unik', () => {
  const serial = questions[58];
  assert.deepEqual(serial.figure, ['■□□', '□■□', '□□■', '□■□', '?']);
  assert.equal(serial.options[serial.weights.indexOf(5)], '■□□');
  const analogy = questions[60];
  assert.deepEqual(analogy.figure, ['■□●', '●□■', '■■○□', '?']);
  assert.equal(analogy.options[analogy.weights.indexOf(5)], '□○■■');
});

test('sesi tanpa versi tetap memakai soal dan pemetaan jawaban lama', () => {
  const previous = questionBankFor(undefined);
  assert.equal(previous.length, questions.length);
  assert.equal(previous[58].figure.length, 4);
  assert.deepEqual(previous[98].weights, [5, 4, 3, 2, 1]);
  assert.equal(score(previous, { 58: 0, 98: 0 }).total, 10);
  assert.equal(questionBankFor(questionBankVersion), questions);
  assert.deepEqual(questions.map(question => [question.section, question.topic]),
    previous.map(question => [question.section, question.topic]));
});

test('lima paket memiliki 550 butir unik, subtopik lengkap, dan bobot yang benar', () => {
  const prompts = new Set();
  assert.deepEqual(packageIds, [1, 2, 3, 4, 5]);
  for (const id of packageIds) {
    const packageQuestions = questionBankFor(questionBankVersion, id);
    assert.equal(packageQuestions.length, 110);
    for (const [section, { count, topics }] of Object.entries(sections)) {
      const group = packageQuestions.filter(question => question.section === section);
      assert.equal(group.length, count, `Paket ${id}, ${section}`);
      assert.deepEqual(new Set(group.map(question => question.topic)), new Set(topics));
    }
    for (const question of packageQuestions) {
      const stem = question.prompt.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
      const normalized = [stem, question.figure?.join(' ')].join('|');
      assert.ok(!prompts.has(normalized), `Paket ${id}, soal ganda: ${question.prompt}`);
      prompts.add(normalized);
      assert.equal(question.options.length, 5);
      assert.equal(new Set(question.options).size, 5);
      assert.ok(question.explanation.length > 20);
      assert.deepEqual([...question.weights].sort((a,b) => a-b),
        question.section === 'TKP' ? [1,2,3,4,5] : [0,0,0,0,5]);
      if (question.figure) {
        assert.ok([4, 5, 9].includes(question.figure.length));
        assert.equal(question.figure.filter(cell => cell === '?').length, 1);
        assert.ok([...question.figure, ...question.options].every(cell => /^[↑→↓←↗↘↙●○■□▲△?]{1,6}$/u.test(cell)));
      }
    }
    const correct = packageQuestions.map(question => question.weights.indexOf(5));
    assert.deepEqual(score(packageQuestions, correct), { TWK: 150, TIU: 175, TKP: 225, total: 550 });
  }
  assert.equal(prompts.size, 550);
});
