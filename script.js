const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const opened = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(opened));
});
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

const topicContent = document.getElementById('topicContent');
const propertyGrid = document.getElementById('lightProperties');
const topicTabs = document.querySelectorAll('.topic-tab');
const topicData = {
  bunyi: `<div class="topic-visual sound-visual">🔊<span>〰️ 〰️ 〰️</span></div>
    <div><h3>Apa itu bunyi?</h3><p>Bunyi merupakan gelombang yang dihasilkan oleh benda bergetar. Contohnya, senar gitar bergetar ketika dipetik, membran drum bergetar ketika dipukul, dan pita suara bergetar ketika manusia berbicara.</p><h4>Bunyi memerlukan medium</h4><p>Bunyi merambat melalui zat perantara atau medium, yaitu gas (udara), cair (air), dan padat (benang atau meja). Bunyi tidak dapat merambat di ruang hampa.</p><div class="example-row"><span>🎸 Senar gitar</span><span>🥁 Membran drum</span><span>📞 Telepon gelas</span></div></div>`,
  cahaya: `<div class="topic-visual light-visual">🌈<span>☀️ ━━━ ➜</span></div>
    <div><h3>Apa itu cahaya?</h3><p>Cahaya adalah bentuk energi yang memungkinkan mata melihat benda. Cahaya merambat lurus pada medium homogen, dapat dipantulkan oleh permukaan seperti cermin, dan dapat dibiaskan ketika melewati dua medium berbeda.</p><h4>Penerapan cahaya</h4><p>Sifat cahaya dimanfaatkan pada lampu, senter, cermin, kaca, kacamata, kamera, dan berbagai alat optik.</p><div class="example-row"><span>➡️ Merambat lurus</span><span>🪞 Pemantulan</span><span>🥛 Pembiasan</span></div></div>`
};
topicTabs.forEach(tab => tab.addEventListener('click', () => {
  topicTabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
  tab.classList.add('active'); tab.setAttribute('aria-selected', 'true');
  topicContent.innerHTML = topicData[tab.dataset.topic];
  propertyGrid.classList.toggle('visible', tab.dataset.topic === 'cahaya');
}));

const saveNotes = document.getElementById('saveNotes');
saveNotes.addEventListener('click', () => {
  const notes = { observation: document.getElementById('observation').value, conclusion: document.getElementById('conclusion').value };
  try {
    localStorage.setItem('ipaModuleNotes', JSON.stringify(notes));
    document.getElementById('saveStatus').textContent = 'Catatan berhasil disimpan di perangkat ini.';
  } catch {
    document.getElementById('saveStatus').textContent = 'Catatan belum dapat disimpan oleh browser.';
  }
});
try {
  const saved = JSON.parse(localStorage.getItem('ipaModuleNotes') || '{}');
  if (saved.observation) document.getElementById('observation').value = saved.observation;
  if (saved.conclusion) document.getElementById('conclusion').value = saved.conclusion;
} catch {}

const questions = [
  {q:'Apa yang menyebabkan senar gitar menghasilkan bunyi ketika dipetik?',a:['Senar berubah warna','Senar bergetar','Udara berubah menjadi cahaya','Senar menjadi panas'],correct:1,explain:'Getaran pada senar menghasilkan bunyi.'},
  {q:'Mengapa bunyi pada telepon gelas dapat diteruskan melalui benang?',a:['Benang menghasilkan cahaya','Benang menjadi sumber listrik','Getaran diteruskan melalui benang sebagai medium padat','Bunyi tidak membutuhkan medium'],correct:2,explain:'Getaran suara diteruskan melalui benang menuju gelas penerima.'},
  {q:'Apa yang dibuktikan ketika cahaya senter hanya terlihat melalui tiga lubang yang segaris?',a:['Cahaya merambat lurus','Cahaya selalu berbelok','Cahaya tidak dapat dipantulkan','Cahaya berasal dari bunyi'],correct:0,explain:'Cahaya bergerak dalam lintasan lurus pada medium homogen.'},
  {q:'Manakah contoh pemanfaatan pemantulan cahaya?',a:['Memetik gitar','Mendengar bel','Pensil di dalam air','Menggunakan cermin untuk bercermin'],correct:3,explain:'Cermin memantulkan cahaya sehingga bayangan dapat terlihat.'},
  {q:'Mengapa pensil tampak bengkok ketika sebagian dimasukkan ke dalam air?',a:['Pensil benar-benar patah','Cahaya mengalami pembiasan saat berpindah medium','Air menghasilkan bunyi','Cahaya berhenti merambat'],correct:1,explain:'Cahaya berubah arah ketika berpindah dari air ke udara.'}
];
let current = 0;
let answers = Array(questions.length).fill(null);
const quizArea = document.getElementById('quizArea');
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');
const result = document.getElementById('quizResult');
function renderQuestion() {
  const item = questions[current];
  document.getElementById('questionCount').textContent = `Soal ${current+1} dari ${questions.length}`;
  document.getElementById('progressFill').style.width = `${((current+1)/questions.length)*100}%`;
  quizArea.innerHTML = `<div class="question-title">${current+1}. ${item.q}</div><div class="answers">${item.a.map((answer,i)=>`<button class="answer-option ${answers[current]===i?'selected':''}" data-answer="${i}"><span class="answer-letter">${String.fromCharCode(65+i)}</span>${answer}</button>`).join('')}</div>`;
  quizArea.querySelectorAll('.answer-option').forEach(btn => btn.addEventListener('click', () => {
    answers[current] = Number(btn.dataset.answer); renderQuestion();
  }));
  prevBtn.disabled = current === 0;
  nextBtn.textContent = current === questions.length-1 ? 'Lihat Nilai' : 'Berikutnya →';
}
function showResult() {
  const score = answers.reduce((sum, answer, i) => sum + (answer === questions[i].correct ? 20 : 0), 0);
  quizArea.innerHTML = `<h3 class="question-title">Hasil Evaluasi</h3>${questions.map((q,i)=>`<p><b>${i+1}. ${answers[i]===q.correct?'✓ Benar':'✗ Belum tepat'}</b> — ${q.explain}</p>`).join('')}`;
  result.hidden = false;
  result.innerHTML = `<strong>${score}/100</strong>${score>=80?'Hebat! Pemahamanmu sangat baik.':score>=60?'Bagus! Pelajari kembali bagian yang belum tepat.':'Tetap semangat! Baca kembali materi lalu coba lagi.'}<br><button class="primary-btn" id="retryQuiz" style="margin-top:14px">Ulangi Kuis</button>`;
  document.getElementById('retryQuiz').addEventListener('click', () => {
    current = 0; answers = Array(questions.length).fill(null); result.hidden = true; renderQuestion();
  });
  nextBtn.hidden = true; prevBtn.hidden = true;
}
nextBtn.addEventListener('click', () => {
  if (answers[current] === null) { alert('Pilih salah satu jawaban terlebih dahulu.'); return; }
  if (current < questions.length-1) { current++; renderQuestion(); }
  else showResult();
});
prevBtn.addEventListener('click', () => { if (current > 0) { current--; renderQuestion(); } });
renderQuestion();
