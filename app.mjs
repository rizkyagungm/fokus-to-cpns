import { categories, sections, duration, evaluate, questionCount, score, remainingTime, pauseClock, resumeClock } from './rules.mjs';
import { packageIds, questionBankFor, questionBankVersion } from './questions.mjs';

const setup = document.querySelector('#setup');
const workspace = document.querySelector('#workspace');
const category = document.querySelector('#category');
const packageSelect = document.querySelector('#package');
const vision = document.querySelector('#vision');
const confirm = document.querySelector('#confirm');
const storageKey = 'fokus-tryout.skd-2026.v1';
const letters = 'ABCDE';
const figuralLabels = {
  '↑': 'panah ke atas', '→': 'panah ke kanan', '↓': 'panah ke bawah', '←': 'panah ke kiri',
  '↗': 'panah ke kanan atas', '↘': 'panah ke kanan bawah', '↙': 'panah ke kiri bawah',
  '●': 'lingkaran isi', '○': 'lingkaran kosong', '■': 'persegi isi', '□': 'persegi kosong',
  '▲': 'segitiga isi', '△': 'segitiga kosong', '?': 'sel yang harus diisi',
};
let session = load();
let questions = questionBankFor(session?.questionBankVersion, session?.packageId);
let tick;

function load() {
  let stored;
  try {
    stored = JSON.parse(localStorage.getItem(storageKey));
  } catch {
    return null;
  }
  if (!stored || !Object.hasOwn(categories, stored.category) || !Number.isFinite(stored.deadline) ||
      (stored.packageId !== undefined && !packageIds.includes(stored.packageId)) ||
      (stored.pausedMs != null && (!Number.isFinite(stored.pausedMs) || stored.pausedMs <= 0)) ||
      !Number.isInteger(stored.index) || stored.index < 0 || stored.index >= questionCount ||
      !Array.isArray(stored.answers) || stored.answers.length !== questionCount ||
      !stored.answers.every(answer => answer === null || Number.isInteger(answer) && answer >= 0 && answer < 5) ||
      !Array.isArray(stored.flags) || stored.flags.length !== questionCount ||
      !stored.flags.every(flag => typeof flag === 'boolean')) return null;
  return stored;
}

function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(session));
  } catch {
    document.querySelector('#storage-notice').hidden = false;
  }
}

function thresholdText(selected) {
  const minimum = categories[selected].minimum;
  return minimum
    ? Object.entries(minimum).map(([section, points]) => `${section === 'total' ? 'Total' : section} ≥ ${points}`).join(', ')
    : 'Ditentukan dari nilai terendah kelompok pelamar.';
}

function updateSetup() {
  document.querySelector('#vision-row').hidden = category.value !== 'disabilitas';
  document.querySelector('#hero-duration').textContent = duration(category.value, vision.checked);
  document.querySelector('#threshold-values').textContent = thresholdText(category.value);
}

function showWorkspace(content) {
  setup.hidden = true;
  workspace.hidden = false;
  workspace.innerHTML = content;
}

function figureLabel(text) {
  return [...text].map(symbol => figuralLabels[symbol]).join(', ');
}

function escapeText(text) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function renderFigure(question) {
  if (!question.figure) return '';
  const columns = question.figure.length === 9 ? 3 : question.figure.length;
  return `<div class="figures" role="list" aria-label="Pola gambar ${question.figure.length / columns} baris, ${columns} kolom" style="--columns: ${columns}">
    ${question.figure.map((cell, index) => `<div class="figure-cell" role="listitem" aria-label="Sel ${index + 1}, ${figureLabel(cell)}"><span aria-hidden="true">${cell}</span></div>`).join('')}
  </div>`;
}

function renderOption(question, option) {
  return question.figure ? `<span aria-label="${figureLabel(option)}" role="img">${option}</span>` : escapeText(option);
}

function showExam(moveFocus = false) {
  if (expire()) return;
  showWorkspace(`
    <div class="exam-header">
      <div><h1>Ruang ujian</h1><p>Paket ${session.packageId ?? 1}, ${categories[session.category].name}</p></div>
      <div class="exam-clock">
        <div class="timer" id="timer" role="timer" aria-labelledby="time-label"><small id="time-label">Sisa waktu</small><strong id="time"></strong></div>
        <button type="button" class="button secondary" id="pause-button" data-action="clock">Jeda waktu</button>
      </div>
    </div>
    <section class="panel pause-panel" id="pause-panel" aria-labelledby="pause-title" hidden>
      <h2 id="pause-title" tabindex="-1">Tryout dijeda</h2>
      <p>Hitung mundur berhenti. Pilih Lanjutkan untuk kembali ke soal terakhir.</p>
    </section>
    <div class="exam-grid" id="exam-grid">
      <section class="panel question" id="question" aria-label="Soal aktif"></section>
      <aside class="panel navigator" aria-labelledby="navigation-title">
        <h2 id="navigation-title">Navigasi soal</h2>
        <label class="progress-label" for="progress" id="progress-label"></label>
        <progress id="progress" max="${questionCount}"></progress>
        ${Object.keys(sections).map(section => `
          <section class="number-section" aria-label="Nomor ${section}">
            <h3>${section}</h3>
            <div class="number-grid">${questions.map((q, index) => q.section === section
              ? `<button type="button" data-jump="${index}">${index + 1}</button>` : '').join('')}</div>
          </section>`).join('')}
        <div class="legend" aria-label="Keterangan nomor">
          <span><i class="legend-key current"></i> Aktif</span><span><i class="legend-key answered"></i> Terjawab</span>
          <span><i class="legend-key"></i> Kosong</span><span><i class="legend-key flagged"></i> Ditandai</span>
        </div>
        <button type="button" class="button secondary finish" data-action="finish">Akhiri tryout</button>
      </aside>
    </div>`);
  paintQuestion(moveFocus);
  updateProgress();
  updatePauseView();
}

function paintQuestion(moveFocus = false) {
  const { index, answers, flags } = session;
  const question = questions[index];
  document.querySelector('#question').innerHTML = `
    <div class="question-head">
      <div class="question-meta"><span class="section-tag" data-section="${question.section}">${question.section}</span>
        <strong>Soal ${index + 1} dari ${questionCount}</strong></div>
      <button type="button" class="button secondary flag" data-action="flag" aria-pressed="${flags[index]}">Tandai soal</button>
    </div>
    <fieldset>
      <legend id="prompt" tabindex="-1">${escapeText(question.prompt)}</legend>
      ${renderFigure(question)}
      <div class="options">
        ${question.options.map((option, position) => `
          <label class="option"><input type="radio" name="answer" value="${position}" ${answers[index] === position ? 'checked' : ''}>
            <span class="option-letter">${letters[position]}.</span><span>${renderOption(question, option)}</span></label>`).join('')}
      </div>
    </fieldset>
    <div class="question-actions">
      <button type="button" class="button secondary" data-action="previous" ${index === 0 ? 'disabled' : ''}>Sebelumnya</button>
      <button type="button" class="link-button" data-action="clear" ${answers[index] === null ? 'disabled' : ''}>Kosongkan</button>
      ${index + 1 === questionCount
        ? '<button type="button" class="button primary" data-action="finish">Akhiri tryout</button>'
        : '<button type="button" class="button primary" data-action="next">Selanjutnya</button>'}
    </div>`;
  if (moveFocus) document.querySelector('#prompt').focus();
}

function updateProgress() {
  const count = session.answers.filter(answer => answer !== null).length;
  document.querySelector('#progress-label').textContent = `${count} dari ${questionCount} terjawab`;
  document.querySelector('#progress').value = count;
  for (const button of workspace.querySelectorAll('[data-jump]')) {
    const index = Number(button.dataset.jump);
    const answered = session.answers[index] !== null;
    const flagged = session.flags[index];
    button.dataset.answered = answered;
    button.dataset.flag = flagged;
    button.setAttribute('aria-label', `Soal ${index + 1}, ${answered ? 'terjawab' : 'kosong'}${flagged ? ', ditandai' : ''}`);
    if (index === session.index) button.setAttribute('aria-current', 'step');
    else button.removeAttribute('aria-current');
  }
}

function navigate(index) {
  if (index < 0 || index >= questionCount) return;
  session.index = index;
  save();
  paintQuestion(true);
  updateProgress();
}

function setAnswer(answer) {
  session.answers[session.index] = answer;
  const clear = workspace.querySelector('[data-action="clear"]');
  if (answer === null) {
    const checked = workspace.querySelector('[name="answer"]:checked');
    if (checked) checked.checked = false;
    workspace.querySelector('[name="answer"]').focus();
  }
  clear.disabled = answer === null;
  save();
  updateProgress();
}

function expire() {
  if (remainingTime(session) > 0) return false;
  finish('expired');
  return true;
}

function updateTimer() {
  if (expire()) return;
  const left = Math.ceil(remainingTime(session) / 1000);
  const minutes = String(Math.floor(left / 60)).padStart(2, '0');
  const seconds = String(left % 60).padStart(2, '0');
  document.querySelector('#time').textContent = `${minutes}:${seconds}`;
  document.querySelector('#timer').classList.toggle('urgent', session.pausedMs == null && left <= 300);
}

function updatePauseView() {
  const paused = session.pausedMs != null;
  document.querySelector('#exam-grid').hidden = paused;
  document.querySelector('#pause-panel').hidden = !paused;
  document.querySelector('#pause-button').textContent = paused ? 'Lanjutkan' : 'Jeda waktu';
  document.querySelector('#time-label').textContent = paused ? 'Sisa waktu dijeda' : 'Sisa waktu';
  clearInterval(tick);
  updateTimer();
  if (!paused && !session.reason) tick = setInterval(updateTimer, 250);
}

function finish(reason) {
  clearInterval(tick);
  if (confirm.open) confirm.close();
  session.reason = reason;
  save();
  showResults(true);
}

function showResults(moveFocus = false) {
  const scores = score(questions, session.answers);
  const result = evaluate(session.category, scores);
  const status = result === null ? 'Ambang batas mengikuti hasil kelompok'
    : result ? 'Memenuhi ambang batas' : 'Belum memenuhi ambang batas';
  const answered = session.answers.filter(answer => answer !== null).length;
  showWorkspace(`
    <div class="result-header">
      <div><h1 id="results-title" tabindex="-1">Hasil tryout</h1><p>Paket ${session.packageId ?? 1}, ${categories[session.category].name} (${answered} dari ${questionCount} terjawab)</p></div>
      <button type="button" class="button secondary" data-action="retry">Tryout ulang</button>
    </div>
    <section class="panel score-panel" aria-label="Rincian skor">
      <div class="score-summary">
        <p class="score-total">${scores.total}<span> / ${questionCount * 5} poin</span></p>
        <div class="status ${result === null ? '' : result ? 'met' : 'unmet'}">${status}</div>
      </div>
      <div class="score-grid">${Object.entries(sections).map(([section, data]) => `
        <div class="score-item"><span class="section-tag" data-section="${section}">${section}</span>
          <strong>${scores[section]} <small>/ ${data.count * 5}</small></strong></div>`).join('')}</div>
      <p class="result-note"><strong>Ambang batas</strong> (${thresholdText(session.category)})</p>
      <p class="result-note">${session.reason === 'expired' ? 'Waktu habis. Jawaban dikumpulkan otomatis. ' : ''}Pada seleksi resmi, peserta yang melanjutkan ke SKB juga ditentukan berdasarkan peringkat sesuai ketentuan.</p>
    </section>
    <section class="panel review" aria-labelledby="review-title">
      <div class="review-header">
        <h2 id="review-title">Pembahasan</h2>
        <div><label class="filter-label" for="review-filter">Tampilkan materi</label>
          <select id="review-filter"><option value="">Semua materi</option>
            ${Object.keys(sections).map(section => `<option>${section}</option>`).join('')}
          </select></div>
      </div>
      <div class="review-list" id="review-list"></div>
    </section>`);
  renderReview('');
  if (moveFocus) document.querySelector('#results-title').focus();
}

function renderReview(section) {
  document.querySelector('#review-list').innerHTML = questions.map((question, index) => {
    if (section && question.section !== section) return '';
    const answer = session.answers[index];
    const points = question.weights[answer] ?? 0;
    const best = question.weights.indexOf(5);
    return `<details>
      <summary><strong>Soal ${index + 1}</strong>, ${question.section} / ${question.topic} (${answer === null ? 'kosong' : `${points}/5 poin`})</summary>
      <div class="review-content">
        <p>${escapeText(question.prompt)}</p>
        ${renderFigure(question)}
        <ol type="A">${question.options.map((option, i) => `<li class="${i === best ? 'best' : ''}">${renderOption(question, option)}${question.section === 'TKP' ? ` (${question.weights[i]} poin)` : ''}</li>`).join('')}</ol>
        <p><strong>Jawaban Anda</strong> (${answer === null ? 'kosong' : letters[answer]})</p>
        <p><strong>${question.section === 'TKP' ? 'Opsi bernilai tertinggi' : 'Kunci jawaban'}</strong> (${letters[best]})</p>
        <p>${escapeText(question.explanation)}</p>
      </div>
    </details>`;
  }).join('');
}

category.replaceChildren(...Object.entries(categories).map(([key, data]) => new Option(data.name, key)));
packageSelect.replaceChildren(...packageIds.map(id => new Option(`Paket ${id}`, id)));
category.addEventListener('change', updateSetup);
vision.addEventListener('change', updateSetup);
document.querySelector('#setup-form').addEventListener('submit', event => {
  event.preventDefault();
  session = {
    category: category.value, sensoryVision: vision.checked, index: 0,
    questionBankVersion, packageId: Number(packageSelect.value),
    deadline: Date.now() + duration(category.value, vision.checked) * 60_000,
    answers: Array(questionCount).fill(null), flags: Array(questionCount).fill(false),
    reason: null,
  };
  questions = questionBankFor(session.questionBankVersion, session.packageId);
  save();
  showExam(true);
});

workspace.addEventListener('change', event => {
  if (event.target.id === 'review-filter') renderReview(event.target.value);
  if (event.target.name === 'answer' && session.pausedMs == null && !expire()) setAnswer(Number(event.target.value));
});

workspace.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  const { action, jump } = button.dataset;
  if (action === 'retry') {
    setup.hidden = false;
    workspace.hidden = true;
    packageSelect.focus();
    return;
  }
  if (session.reason || expire()) return;
  if (action === 'clock') {
    const update = session.pausedMs == null ? pauseClock(session) : resumeClock(session);
    if (!update) {
      expire();
      return;
    }
    Object.assign(session, update);
    save();
    updatePauseView();
    document.querySelector(session.pausedMs == null ? '#prompt' : '#pause-title')?.focus();
    return;
  }
  if (session.pausedMs != null) return;
  if (jump !== undefined) navigate(Number(jump));
  if (action === 'previous') navigate(session.index - 1);
  if (action === 'next') navigate(session.index + 1);
  if (action === 'clear') setAnswer(null);
  if (action === 'flag') {
    session.flags[session.index] = !session.flags[session.index];
    button.setAttribute('aria-pressed', session.flags[session.index]);
    save();
    updateProgress();
  }
  if (action === 'finish') {
    const empty = session.answers.filter(answer => answer === null).length;
    document.querySelector('#confirm-note').textContent = empty
      ? `Masih ada ${empty} soal kosong. Kirim jawaban dan lihat hasil?`
      : 'Semua soal sudah terjawab. Kirim jawaban dan lihat hasil?';
    confirm.showModal();
  }
});

confirm.addEventListener('close', () => {
  const choice = confirm.returnValue;
  confirm.returnValue = '';
  if (choice === 'finish' && !session.reason && !expire()) finish('submitted');
});

document.querySelector('#start').disabled = false;
if (session) {
  category.value = session.category;
  packageSelect.value = session.packageId ?? 1;
  vision.checked = session.sensoryVision === true;
  if (session.reason) showResults();
  else showExam();
}
updateSetup();
