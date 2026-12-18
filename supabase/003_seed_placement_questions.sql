-- Englizilla: isi awal bank soal placement test (42 soal, 6 per level).
-- Jalankan sekali di Supabase SQL Editor. Aman diulang: tidak menambah bila soal placement sudah ada.
do $$
begin
  if exists (select 1 from public.questions where kind = 'placement') then
    raise notice 'Soal placement sudah ada, dilewati.';
    return;
  end if;
  insert into public.questions (kind, level_n, skill, prompt, options, answer_index, explanation_id, explanation_en, published) values
    ('placement', 1, null, 'Which word starts with the letter B?', '["apple","ball","cat"]'::jsonb, 1, 'Ball dimulai dengan huruf B.', 'Ball starts with the letter B.', true),
    ('placement', 1, null, 'What colour is a banana?', '["yellow","blue","red"]'::jsonb, 0, 'Pisang berwarna kuning: yellow.', 'A banana is yellow.', true),
    ('placement', 1, null, 'Which one is an animal?', '["chair","book","dog"]'::jsonb, 2, 'Dog (anjing) adalah hewan.', 'A dog is an animal.', true),
    ('placement', 1, null, 'How many legs does a cat have?', '["two","four","six"]'::jsonb, 1, 'Kucing punya empat kaki: four.', 'A cat has four legs.', true),
    ('placement', 1, null, '🍎 This is an ___.', '["egg","orange","apple"]'::jsonb, 2, 'Gambarnya apel: an apple.', 'The picture shows an apple.', true),
    ('placement', 1, null, 'Which one is a number?', '["five","green","mouse"]'::jsonb, 0, 'Five adalah angka lima.', 'Five is a number.', true),
    ('placement', 2, 'grammar', 'My name ___ Sara.', '["am","is","are"]'::jsonb, 1, 'Untuk my name (satu hal), kita pakai “is”.', 'With my name (one thing) we use “is”.', true),
    ('placement', 2, 'grammar', 'I ___ ten years old.', '["am","is","are"]'::jsonb, 0, 'Subjek “I” berpasangan dengan “am”.', 'The subject “I” goes with “am”.', true),
    ('placement', 2, 'grammar', 'These are my ___.', '["book","bookes","books"]'::jsonb, 2, 'These are menunjukkan jamak, jadi books.', '“These are” needs a plural: books.', true),
    ('placement', 2, 'grammar', 'I put my pencils ___ my bag.', '["in","on","at"]'::jsonb, 0, 'Benda di dalam tas memakai “in”.', 'Things inside a bag take “in”.', true),
    ('placement', 2, 'grammar', 'Do you like pizza? — Yes, I ___.', '["like","am","do"]'::jsonb, 2, 'Pertanyaan dengan Do dijawab: Yes, I do.', 'A “Do…?” question is answered: Yes, I do.', true),
    ('placement', 2, 'grammar', 'He ___ a red bag.', '["have","has","haves"]'::jsonb, 1, 'Untuk he / she / it, have menjadi has.', 'With he / she / it, have becomes has.', true),
    ('placement', 3, 'grammar', 'I usually ___ up at 6 o’clock.', '["gets","getting","get"]'::jsonb, 2, 'Subjek “I” memakai kata kerja dasar: get.', 'The subject “I” takes the base verb: get.', true),
    ('placement', 3, 'grammar', 'She ___ breakfast every morning.', '["eat","eats","eating"]'::jsonb, 1, 'Kebiasaan dengan she memakai verb + s: eats.', 'A habit with she takes verb + s: eats.', true),
    ('placement', 3, 'grammar', 'Look! The children ___ in the garden now.', '["play","plays","are playing"]'::jsonb, 2, 'Now / Look! menunjukkan sedang terjadi: are playing.', '“Now” / “Look!” signals something happening right now: are playing.', true),
    ('placement', 3, 'grammar', 'There ___ two books on the table.', '["is","are","be"]'::jsonb, 1, 'Two books itu jamak, jadi “are”.', 'Two books is plural, so we use “are”.', true),
    ('placement', 3, 'grammar', '___ you swim? — Yes, I can.', '["Can","Do","Are"]'::jsonb, 0, 'Pertanyaan kemampuan dimulai dengan Can.', 'A question about ability starts with Can.', true),
    ('placement', 3, 'grammar', 'This is Anna’s bag. It is ___ bag.', '["she","her","hers"]'::jsonb, 1, 'Sebelum kata benda kita pakai her (kepunyaan).', 'Before a noun we use her (possessive).', true),
    ('placement', 4, 'grammar', 'Yesterday, we ___ to the zoo.', '["went","go","goes"]'::jsonb, 0, 'Yesterday = lampau. Bentuk lampau go adalah went.', 'Yesterday signals the past. The past form of go is went.', true),
    ('placement', 4, 'grammar', 'My brother is ___ than me.', '["tall","tallest","taller"]'::jsonb, 2, 'Membandingkan dua orang memakai bentuk -er (taller).', 'Comparing two people takes the -er form (taller).', true),
    ('placement', 4, 'grammar', 'How ___ water do you drink every day?', '["many","much","few"]'::jsonb, 1, 'Water tidak bisa dihitung, jadi “much”.', 'Water is uncountable, so we use “much”.', true),
    ('placement', 4, 'grammar', 'I ___ see him yesterday.', '["don’t","wasn’t","didn’t"]'::jsonb, 2, 'Negatif lampau: didn’t + kata kerja dasar.', 'Past negative: didn’t + base verb.', true),
    ('placement', 4, 'grammar', 'He ___ football last Sunday.', '["played","plays","play"]'::jsonb, 0, 'Last Sunday = lampau, jadi played.', '“Last Sunday” is past, so played.', true),
    ('placement', 4, 'grammar', 'I’m going to ___ my grandmother this weekend.', '["visiting","visit","visits"]'::jsonb, 1, 'Setelah going to dipakai kata kerja dasar: visit.', 'After “going to” we use the base verb: visit.', true),
    ('placement', 5, 'grammar', 'If it rains tomorrow, I ___ at home.', '["stayed","will stay","staying"]'::jsonb, 1, 'Pengandaian (if) untuk masa depan memakai will + kata kerja.', 'A real future condition (if) takes will + verb.', true),
    ('placement', 5, 'grammar', 'Sara is the ___ student in our class.', '["smarter","most smart","smartest"]'::jsonb, 2, 'Paling di antara banyak orang memakai the + -est.', '“The most …” among many uses the + -est: smartest.', true),
    ('placement', 5, 'grammar', 'You ___ wear a helmet when you ride a motorbike. It is the law.', '["must","might","can"]'::jsonb, 0, 'Must dipakai untuk kewajiban atau aturan.', 'Must is used for obligations and rules.', true),
    ('placement', 5, 'grammar', 'I have never ___ sushi.', '["eat","ate","eaten"]'::jsonb, 2, 'Present perfect: have + past participle (eaten).', 'Present perfect: have + past participle (eaten).', true),
    ('placement', 5, 'grammar', 'Look at those black clouds! It ___ rain.', '["will","is going to","is"]'::jsonb, 1, 'Prediksi dari bukti yang terlihat memakai going to.', 'A prediction based on visible evidence uses going to.', true),
    ('placement', 5, 'grammar', 'She ___ to school by bus when she was ten.', '["goes","used to go","is going"]'::jsonb, 1, 'Kebiasaan di masa lalu: used to + kata kerja dasar.', 'A past habit: used to + base verb.', true),
    ('placement', 6, 'grammar', 'I have lived here ___ 2020.', '["for","since","during"]'::jsonb, 1, 'Since dipakai untuk titik waktu (2020). For dipakai untuk durasi.', 'Since goes with a point in time (2020). For goes with a duration.', true),
    ('placement', 6, 'grammar', 'This song ___ by a famous singer in 1990.', '["wrote","has writing","was written"]'::jsonb, 2, 'Kalimat pasif lampau: was/were + past participle.', 'Past passive: was/were + past participle.', true),
    ('placement', 6, 'grammar', 'If I ___ more time, I would learn Spanish.', '["have","had","will have"]'::jsonb, 1, 'Pengandaian yang tidak nyata memakai past simple di klausa if.', 'An unreal condition uses the past simple in the if-clause.', true),
    ('placement', 6, 'grammar', 'The woman ___ lives next door is a doctor.', '["who","which","whose"]'::jsonb, 0, 'Untuk orang sebagai subjek, kita pakai who.', 'For a person as the subject, we use who.', true),
    ('placement', 6, 'grammar', 'He said that he ___ tired.', '["is","was","be"]'::jsonb, 1, 'Kalimat tidak langsung: waktu bergeser mundur (is menjadi was).', 'Reported speech shifts the tense back (is becomes was).', true),
    ('placement', 6, 'grammar', 'I’m not used to ___ up early.', '["get","got","getting"]'::jsonb, 2, 'Be used to diikuti bentuk -ing: getting.', '“Be used to” is followed by the -ing form: getting.', true),
    ('placement', 7, 'grammar', 'If she had studied harder, she ___ the exam.', '["would pass","will pass","would have passed"]'::jsonb, 2, 'Pengandaian masa lalu: if + had + V3, would have + V3.', 'Past unreal condition: if + had + V3, would have + V3.', true),
    ('placement', 7, 'grammar', 'I wish I ___ speak French fluently.', '["can","could","will"]'::jsonb, 1, 'Wish tentang keadaan sekarang memakai bentuk lampau: could.', 'A wish about the present uses a past form: could.', true),
    ('placement', 7, 'grammar', 'By the time we arrived, the film ___.', '["already started","has already started","had already started"]'::jsonb, 2, 'Kejadian yang lebih dulu dari titik lampau memakai past perfect.', 'An event before a past point uses the past perfect.', true),
    ('placement', 7, 'grammar', 'Not only ___ late, but he also forgot the documents.', '["he was","was he","he is"]'::jsonb, 1, 'Setelah “Not only” di awal kalimat, subjek dan kata kerja bantu dibalik.', 'After sentence-initial “Not only”, the subject and auxiliary invert.', true),
    ('placement', 7, 'grammar', 'The report, ___ was published last week, caused controversy.', '["that","what","which"]'::jsonb, 2, 'Klausa tambahan di antara koma memakai which, bukan that.', 'A non-defining clause set off by commas takes which, not that.', true),
    ('placement', 7, 'grammar', 'She suggested ___ a different approach.', '["to try","trying","try"]'::jsonb, 1, 'Suggest diikuti bentuk -ing: suggested trying.', '“Suggest” is followed by the -ing form: suggested trying.', true);
end $$;
