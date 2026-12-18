// Bank soal placement test (cadangan lokal; sumber utama kini tabel `questions` di Supabase).
// level = tingkat kesulitan 1..7 (Pre-Starter..Sky Learner). a = indeks jawaban benar.
// why = [penjelasan Indonesia, penjelasan Inggris].
export const QUESTIONS = [
  // Level 1: Pre-Starter (huruf, warna, benda, hewan)
  { level: 1, q: "Which word starts with the letter B?", o: ["apple", "ball", "cat"], a: 1, why: ["Ball dimulai dengan huruf B.", "Ball starts with the letter B."] },
  { level: 1, q: "What colour is a banana?", o: ["yellow", "blue", "red"], a: 0, why: ["Pisang berwarna kuning: yellow.", "A banana is yellow."] },
  { level: 1, q: "Which one is an animal?", o: ["chair", "book", "dog"], a: 2, why: ["Dog (anjing) adalah hewan.", "A dog is an animal."] },
  { level: 1, q: "How many legs does a cat have?", o: ["two", "four", "six"], a: 1, why: ["Kucing punya empat kaki: four.", "A cat has four legs."] },
  { level: 1, q: "🍎 This is an ___.", o: ["egg", "orange", "apple"], a: 2, why: ["Gambarnya apel: an apple.", "The picture shows an apple."] },
  { level: 1, q: "Which one is a number?", o: ["five", "green", "mouse"], a: 0, why: ["Five adalah angka lima.", "Five is a number."] },

  // Level 2: Starter (to be, jamak, preposisi sederhana)
  { level: 2, q: "My name ___ Sara.", o: ["am", "is", "are"], a: 1, why: ["Untuk my name (satu hal), kita pakai “is”.", "With my name (one thing) we use “is”."] },
  { level: 2, q: "I ___ ten years old.", o: ["am", "is", "are"], a: 0, why: ["Subjek “I” berpasangan dengan “am”.", "The subject “I” goes with “am”."] },
  { level: 2, q: "These are my ___.", o: ["book", "bookes", "books"], a: 2, why: ["These are menunjukkan jamak, jadi books.", "“These are” needs a plural: books."] },
  { level: 2, q: "I put my pencils ___ my bag.", o: ["in", "on", "at"], a: 0, why: ["Benda di dalam tas memakai “in”.", "Things inside a bag take “in”."] },
  { level: 2, q: "Do you like pizza? — Yes, I ___.", o: ["like", "am", "do"], a: 2, why: ["Pertanyaan dengan Do dijawab: Yes, I do.", "A “Do…?” question is answered: Yes, I do."] },
  { level: 2, q: "He ___ a red bag.", o: ["have", "has", "haves"], a: 1, why: ["Untuk he / she / it, have menjadi has.", "With he / she / it, have becomes has."] },

  // Level 3: Mover (present simple/continuous, can, there is/are)
  { level: 3, q: "I usually ___ up at 6 o’clock.", o: ["gets", "getting", "get"], a: 2, why: ["Subjek “I” memakai kata kerja dasar: get.", "The subject “I” takes the base verb: get."] },
  { level: 3, q: "She ___ breakfast every morning.", o: ["eat", "eats", "eating"], a: 1, why: ["Kebiasaan dengan she memakai verb + s: eats.", "A habit with she takes verb + s: eats."] },
  { level: 3, q: "Look! The children ___ in the garden now.", o: ["play", "plays", "are playing"], a: 2, why: ["Now / Look! menunjukkan sedang terjadi: are playing.", "“Now” / “Look!” signals something happening right now: are playing."] },
  { level: 3, q: "There ___ two books on the table.", o: ["is", "are", "be"], a: 1, why: ["Two books itu jamak, jadi “are”.", "Two books is plural, so we use “are”."] },
  { level: 3, q: "___ you swim? — Yes, I can.", o: ["Can", "Do", "Are"], a: 0, why: ["Pertanyaan kemampuan dimulai dengan Can.", "A question about ability starts with Can."] },
  { level: 3, q: "This is Anna’s bag. It is ___ bag.", o: ["she", "her", "hers"], a: 1, why: ["Sebelum kata benda kita pakai her (kepunyaan).", "Before a noun we use her (possessive)."] },

  // Level 4: Flyer (lampau, perbandingan, countable/uncountable)
  { level: 4, q: "Yesterday, we ___ to the zoo.", o: ["went", "go", "goes"], a: 0, why: ["Yesterday = lampau. Bentuk lampau go adalah went.", "Yesterday signals the past. The past form of go is went."] },
  { level: 4, q: "My brother is ___ than me.", o: ["tall", "tallest", "taller"], a: 2, why: ["Membandingkan dua orang memakai bentuk -er (taller).", "Comparing two people takes the -er form (taller)."] },
  { level: 4, q: "How ___ water do you drink every day?", o: ["many", "much", "few"], a: 1, why: ["Water tidak bisa dihitung, jadi “much”.", "Water is uncountable, so we use “much”."] },
  { level: 4, q: "I ___ see him yesterday.", o: ["don’t", "wasn’t", "didn’t"], a: 2, why: ["Negatif lampau: didn’t + kata kerja dasar.", "Past negative: didn’t + base verb."] },
  { level: 4, q: "He ___ football last Sunday.", o: ["played", "plays", "play"], a: 0, why: ["Last Sunday = lampau, jadi played.", "“Last Sunday” is past, so played."] },
  { level: 4, q: "I’m going to ___ my grandmother this weekend.", o: ["visiting", "visit", "visits"], a: 1, why: ["Setelah going to dipakai kata kerja dasar: visit.", "After “going to” we use the base verb: visit."] },

  // Level 5: Sprinter (rencana/prediksi, kondisional 1, present perfect dasar, modal)
  { level: 5, q: "If it rains tomorrow, I ___ at home.", o: ["stayed", "will stay", "staying"], a: 1, why: ["Pengandaian (if) untuk masa depan memakai will + kata kerja.", "A real future condition (if) takes will + verb."] },
  { level: 5, q: "Sara is the ___ student in our class.", o: ["smarter", "most smart", "smartest"], a: 2, why: ["Paling di antara banyak orang memakai the + -est.", "“The most …” among many uses the + -est: smartest."] },
  { level: 5, q: "You ___ wear a helmet when you ride a motorbike. It is the law.", o: ["must", "might", "can"], a: 0, why: ["Must dipakai untuk kewajiban atau aturan.", "Must is used for obligations and rules."] },
  { level: 5, q: "I have never ___ sushi.", o: ["eat", "ate", "eaten"], a: 2, why: ["Present perfect: have + past participle (eaten).", "Present perfect: have + past participle (eaten)."] },
  { level: 5, q: "Look at those black clouds! It ___ rain.", o: ["will", "is going to", "is"], a: 1, why: ["Prediksi dari bukti yang terlihat memakai going to.", "A prediction based on visible evidence uses going to."] },
  { level: 5, q: "She ___ to school by bus when she was ten.", o: ["goes", "used to go", "is going"], a: 1, why: ["Kebiasaan di masa lalu: used to + kata kerja dasar.", "A past habit: used to + base verb."] },

  // Level 6: Explorer (present perfect for/since, pasif, kondisional 2, relative clause)
  { level: 6, q: "I have lived here ___ 2020.", o: ["for", "since", "during"], a: 1, why: ["Since dipakai untuk titik waktu (2020). For dipakai untuk durasi.", "Since goes with a point in time (2020). For goes with a duration."] },
  { level: 6, q: "This song ___ by a famous singer in 1990.", o: ["wrote", "has writing", "was written"], a: 2, why: ["Kalimat pasif lampau: was/were + past participle.", "Past passive: was/were + past participle."] },
  { level: 6, q: "If I ___ more time, I would learn Spanish.", o: ["have", "had", "will have"], a: 1, why: ["Pengandaian yang tidak nyata memakai past simple di klausa if.", "An unreal condition uses the past simple in the if-clause."] },
  { level: 6, q: "The woman ___ lives next door is a doctor.", o: ["who", "which", "whose"], a: 0, why: ["Untuk orang sebagai subjek, kita pakai who.", "For a person as the subject, we use who."] },
  { level: 6, q: "He said that he ___ tired.", o: ["is", "was", "be"], a: 1, why: ["Kalimat tidak langsung: waktu bergeser mundur (is menjadi was).", "Reported speech shifts the tense back (is becomes was)."] },
  { level: 6, q: "I’m not used to ___ up early.", o: ["get", "got", "getting"], a: 2, why: ["Be used to diikuti bentuk -ing: getting.", "“Be used to” is followed by the -ing form: getting."] },

  // Level 7: Sky Learner (kondisional 3, wish, past perfect, inversi, klausa non-defining)
  { level: 7, q: "If she had studied harder, she ___ the exam.", o: ["would pass", "will pass", "would have passed"], a: 2, why: ["Pengandaian masa lalu: if + had + V3, would have + V3.", "Past unreal condition: if + had + V3, would have + V3."] },
  { level: 7, q: "I wish I ___ speak French fluently.", o: ["can", "could", "will"], a: 1, why: ["Wish tentang keadaan sekarang memakai bentuk lampau: could.", "A wish about the present uses a past form: could."] },
  { level: 7, q: "By the time we arrived, the film ___.", o: ["already started", "has already started", "had already started"], a: 2, why: ["Kejadian yang lebih dulu dari titik lampau memakai past perfect.", "An event before a past point uses the past perfect."] },
  { level: 7, q: "Not only ___ late, but he also forgot the documents.", o: ["he was", "was he", "he is"], a: 1, why: ["Setelah “Not only” di awal kalimat, subjek dan kata kerja bantu dibalik.", "After sentence-initial “Not only”, the subject and auxiliary invert."] },
  { level: 7, q: "The report, ___ was published last week, caused controversy.", o: ["that", "what", "which"], a: 2, why: ["Klausa tambahan di antara koma memakai which, bukan that.", "A non-defining clause set off by commas takes which, not that."] },
  { level: 7, q: "She suggested ___ a different approach.", o: ["to try", "trying", "try"], a: 1, why: ["Suggest diikuti bentuk -ing: suggested trying.", "“Suggest” is followed by the -ing form: suggested trying."] },
];

// Susunan 10 soal tiap tes: dua dari level 1-3, lalu naik bertahap sampai level 7.
// Skor 0-10 dipetakan ke level lewat levelFor() di data/levels.js.
export const PLACEMENT_PLAN = [1, 1, 2, 2, 3, 3, 4, 5, 6, 7];

// Acak urutan pilihan jawaban agar tidak ada pola, sambil melacak indeks jawaban benar.
function shuffleOptions(x) {
  const idx = x.o.map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  return { ...x, o: idx.map((i) => x.o[i]), a: idx.indexOf(x.a) };
}

export function pickPlacement(pool) {
  const used = new Set();
  return PLACEMENT_PLAN.map((lv) => {
    let cands = pool.filter((x) => x.level === lv && !used.has(x));
    if (!cands.length) cands = pool.filter((x) => !used.has(x)); // cadangan bila level kosong
    const c = cands[Math.floor(Math.random() * cands.length)];
    used.add(c);
    return shuffleOptions(c);
  });
}
