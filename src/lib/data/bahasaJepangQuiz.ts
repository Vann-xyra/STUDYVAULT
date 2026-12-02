export type JapaneseQuizOption = {
	key: 'A' | 'B' | 'C' | 'D' | 'E';
	text: string;
	explanation: string;
};

export type JapaneseQuizTopic =
	| 'chapter-1'
	| 'chapter-2'
	| 'chapter-3'
	| 'chapter-4'
	| 'chapter-5'
	| 'chapter-6';

export type JapaneseQuizQuestion = {
	id: number;
	topic: JapaneseQuizTopic;
	topicLabel: string;
	question: string;
	options: JapaneseQuizOption[];
	correctAnswer: JapaneseQuizOption['key'];
	solution: string[];
	conclusion: string;
};

type OptionEntry = [JapaneseQuizOption['key'], string, string];

function createOptions(entries: OptionEntry[]): JapaneseQuizOption[] {
	return entries.map(([key, text, explanation]) => ({
		key,
		text,
		explanation
	}));
}

export const bahasaJepangQuiz: JapaneseQuizQuestion[] = [
	// =========================================================
	// BAB 1 — はじめまして
	// =========================================================
	{
		id: 1,
		topic: 'chapter-1',
		topicLabel: 'Bab 1 · はじめまして',
		question:
			'Ketika bertemu guru pada pagi hari, ungkapan salam sopan yang paling tepat adalah ....',
		options: createOptions([
			['A', 'おはようございます — Ohayou gozaimasu — Selamat pagi', 'Benar. Ini merupakan salam pagi dalam bentuk sopan.'],
			['B', 'こんばんは — Konbanwa — Selamat malam', 'Salah. こんばんは digunakan untuk menyapa pada malam hari.'],
			['C', 'さようなら — Sayounara — Selamat tinggal', 'Salah. Ungkapan ini digunakan untuk berpamitan.'],
			['D', 'ありがとう — Arigatou — Terima kasih', 'Salah. Ungkapan ini digunakan untuk berterima kasih.'],
			['E', 'おやすみなさい — Oyasuminasai — Selamat tidur', 'Salah. Ungkapan ini digunakan ketika seseorang akan tidur.']
		]),
		correctAnswer: 'A',
		solution: [
			'Perhatikan situasinya: kamu bertemu guru pada pagi hari.',
			'おはようございます (Ohayou gozaimasu) berarti selamat pagi.',
			'Bentuk ini lebih sopan daripada おはよう (Ohayou) dan cocok digunakan kepada guru.'
		],
		conclusion: 'Jawabannya おはようございます (Ohayou gozaimasu) karena merupakan salam pagi yang sopan.'
	},
	{
		id: 2,
		topic: 'chapter-1',
		topicLabel: 'Bab 1 · はじめまして',
		question:
			'Kalimat 「わたしは SMK Negeri 8 Semarang の がくせいです。」 memiliki arti ....',
		options: createOptions([
			['A', 'Saya guru di SMK Negeri 8 Semarang.', 'Salah. Guru dalam bahasa Jepang adalah せんせい (Sensei).'],
			['B', 'Saya siswa SMK Negeri 8 Semarang.', 'Benar. わたし (Watashi) berarti saya, がくせい (Gakusei) berarti siswa, dan です (Desu) merupakan bentuk sopan.'],
			['C', 'Saya tinggal di Semarang.', 'Salah. Kalimat ini tidak menyatakan tempat tinggal.'],
			['D', 'Saya berasal dari Jepang.', 'Salah. Kalimat ini tidak menyebutkan asal negara.'],
			['E', 'Sekolah saya berada di Jepang.', 'Salah. Kalimat ini memperkenalkan diri sebagai siswa, bukan menjelaskan lokasi sekolah.']
		]),
		correctAnswer: 'B',
		solution: [
			'わたし (Watashi) = saya.',
			'がくせい (Gakusei) = siswa atau pelajar.',
			'の (No) menghubungkan nama sekolah dengan kata がくせい.',
			'です (Desu) membuat kalimat menjadi bentuk sopan.'
		],
		conclusion: 'Kalimat tersebut berarti saya adalah siswa SMK Negeri 8 Semarang.'
	},
	{
		id: 3,
		topic: 'chapter-1',
		topicLabel: 'Bab 1 · はじめまして',
		question:
			'Kata tanya yang digunakan untuk menanyakan tingkat kelas atau kelas berapa seseorang adalah ....',
		options: createOptions([
			['A', 'なんさい — Nansai — Berapa umur', 'Salah. なんさい digunakan untuk menanyakan usia.'],
			['B', 'どこ — Doko — Di mana', 'Salah. どこ digunakan untuk menanyakan tempat.'],
			['C', 'なんねんせい — Nannensei — Kelas berapa', 'Benar. なんねんせい digunakan untuk menanyakan tingkat kelas seseorang.'],
			['D', 'だれ — Dare — Siapa', 'Salah. だれ digunakan untuk menanyakan orang.'],
			['E', 'いつ — Itsu — Kapan', 'Salah. いつ digunakan untuk menanyakan waktu.']
		]),
		correctAnswer: 'C',
		solution: [
			'Pertanyaan menanyakan tingkat kelas, bukan usia, tempat, orang, atau waktu.',
			'なんねんせい (Nannensei) berarti kelas atau tingkat berapa.',
			'Contoh: なんねんせいですか (Nannensei desu ka) = Kamu kelas berapa?'
		],
		conclusion: 'Gunakan なんねんせい (Nannensei) untuk menanyakan tingkat kelas.'
	},
	{
		id: 4,
		topic: 'chapter-1',
		topicLabel: 'Bab 1 · はじめまして',
		question: 'Bilangan 18 dalam bahasa Jepang adalah ....',
		options: createOptions([
			['A', 'じゅうはち — Juuhachi — Delapan belas', 'Benar. じゅう berarti sepuluh dan はち berarti delapan, sehingga menjadi delapan belas.'],
			['B', 'はちじゅう — Hachijuu — Delapan puluh', 'Salah. はちじゅう berarti delapan puluh.'],
			['C', 'じゅうろく — Juuroku — Enam belas', 'Salah. じゅうろく berarti enam belas.'],
			['D', 'にじゅうはち — Nijuuhachi — Dua puluh delapan', 'Salah. にじゅうはち berarti dua puluh delapan.'],
			['E', 'じゅうきゅう — Juukyuu — Sembilan belas', 'Salah. じゅうきゅう berarti sembilan belas.']
		]),
		correctAnswer: 'A',
		solution: [
			'Angka 10 dalam bahasa Jepang adalah じゅう (Juu).',
			'Angka 8 adalah はち (Hachi).',
			'Untuk membentuk 18, gabungkan じゅう + はち menjadi じゅうはち (Juuhachi).'
		],
		conclusion: '18 dibaca じゅうはち (Juuhachi).'
	},
	{
		id: 5,
		topic: 'chapter-1',
		topicLabel: 'Bab 1 · はじめまして',
		question:
			'Lengkapilah perkenalan berikut dengan ungkapan yang tepat.\n\n「はじめまして。わたしは エヴァン ____。どうぞよろしくおねがいします。」',
		options: createOptions([
			['A', 'です — Desu — Adalah', 'Benar. です digunakan untuk mengakhiri pernyataan sopan, termasuk ketika memperkenalkan nama.'],
			['B', 'どこ — Doko — Di mana', 'Salah. どこ merupakan kata tanya tempat.'],
			['C', 'だれ — Dare — Siapa', 'Salah. だれ merupakan kata tanya orang.'],
			['D', 'いつ — Itsu — Kapan', 'Salah. いつ merupakan kata tanya waktu.'],
			['E', 'ください — Kudasai — Tolong atau silakan', 'Salah. ください digunakan untuk meminta sesuatu dengan sopan.']
		]),
		correctAnswer: 'A',
		solution: [
			'Kalimat tersebut merupakan perkenalan diri.',
			'Pola sederhana untuk menyebutkan nama adalah わたしは [nama] です.',
			'わたし (Watashi) berarti saya, sedangkan です (Desu) menjadi penutup kalimat sopan.',
			'Karena itu, bagian yang kosong diisi dengan です.'
		],
		conclusion: 'Gunakan pola わたしは [nama] です untuk memperkenalkan diri.'
	},
	{
		id: 6,
		topic: 'chapter-1',
		topicLabel: 'Bab 1 · はじめまして',
		question:
			'Guru menyapa murid pada pagi hari. Murid harus menjawab dengan bentuk salam yang sopan. Ungkapan yang tepat adalah ....',
		options: createOptions([
			['A', 'おはよう — Ohayou — Selamat pagi', 'Salah. おはよう merupakan bentuk santai yang lebih cocok untuk teman atau keluarga.'],
			['B', 'おはようございます — Ohayou gozaimasu — Selamat pagi', 'Benar. Bentuk ini merupakan salam pagi yang sopan untuk guru.'],
			['C', 'じゃあね — Jaa ne — Sampai jumpa', 'Salah. じゃあね merupakan ungkapan perpisahan santai.'],
			['D', 'またね — Mata ne — Sampai jumpa lagi', 'Salah. またね merupakan ungkapan perpisahan santai.'],
			['E', 'おやすみ — Oyasumi — Selamat tidur', 'Salah. おやすみ merupakan ungkapan selamat tidur secara santai.']
		]),
		correctAnswer: 'B',
		solution: [
			'Hubungan pembicara adalah murid kepada guru.',
			'Kepada orang yang dihormati, gunakan bentuk bahasa yang sopan.',
			'おはようございます (Ohayou gozaimasu) merupakan bentuk sopan dari おはよう (Ohayou).'
		],
		conclusion: 'Saat menyapa guru pada pagi hari, gunakan おはようございます (Ohayou gozaimasu).'
	},

	// =========================================================
	// BAB 2 — ありがとう
	// =========================================================
	{
		id: 7,
		topic: 'chapter-2',
		topicLabel: 'Bab 2 · ありがとう',
		question: 'Bilangan 35 dalam bahasa Jepang adalah ....',
		options: createOptions([
			['A', 'さんじゅうご — Sanjuugo — Tiga puluh lima', 'Benar. さんじゅう berarti tiga puluh dan ご berarti lima.'],
			['B', 'ごじゅうさん — Gojuusan — Lima puluh tiga', 'Salah. ごじゅうさん berarti lima puluh tiga.'],
			['C', 'さんじゅうよん — Sanjuuyon — Tiga puluh empat', 'Salah. さんじゅうよん berarti tiga puluh empat.'],
			['D', 'にじゅうご — Nijuugo — Dua puluh lima', 'Salah. にじゅうご berarti dua puluh lima.'],
			['E', 'さんじゅうろく — Sanjuuroku — Tiga puluh enam', 'Salah. さんじゅうろく berarti tiga puluh enam.']
		]),
		correctAnswer: 'A',
		solution: [
			'Angka 30 adalah さんじゅう (Sanjuu).',
			'Angka 5 adalah ご (Go).',
			'Gabungkan keduanya: さんじゅう + ご = さんじゅうご (Sanjuugo).'
		],
		conclusion: '35 dibaca さんじゅうご (Sanjuugo).'
	},
	{
		id: 8,
		topic: 'chapter-2',
		topicLabel: 'Bab 2 · ありがとう',
		question:
			'Kalimat 「わたしは SMK Negeri 8 Semarang の にねんせいです。」 memiliki arti ....',
		options: createOptions([
			['A', 'Saya siswa kelas satu.', 'Salah. Kelas satu adalah いちねんせい (Ichinensei).'],
			['B', 'Saya siswa kelas tiga.', 'Salah. Kelas tiga adalah さんねんせい (Sannensei).'],
			['C', 'Saya siswa kelas dua di SMK Negeri 8 Semarang.', 'Benar. にねんせい (Ninensei) berarti siswa tingkat atau kelas dua.'],
			['D', 'Saya guru di SMK Negeri 8 Semarang.', 'Salah. Guru adalah せんせい (Sensei), bukan にねんせい.'],
			['E', 'Saya tinggal di SMK Negeri 8 Semarang.', 'Salah. Kalimat ini menjelaskan tingkat kelas, bukan tempat tinggal.']
		]),
		correctAnswer: 'C',
		solution: [
			'わたしは (Watashi wa) berarti saya sebagai topik kalimat.',
			'にねんせい (Ninensei) berarti siswa tingkat kedua atau kelas dua.',
			'の (No) menghubungkan nama sekolah dengan keterangan siswa.',
			'です (Desu) menutup kalimat dalam bentuk sopan.'
		],
		conclusion: 'にねんせい (Ninensei) berarti siswa kelas dua.'
	},
	{
		id: 9,
		topic: 'chapter-2',
		topicLabel: 'Bab 2 · ありがとう',
		question:
			'Seorang murid ingin meminta izin bertanya kepada guru. Ungkapan pembuka yang tepat adalah ....',
		options: createOptions([
			['A', 'すみません、しつもんしてもいいですか。 — Sumimasen, shitsumon shite mo ii desu ka — Permisi, bolehkah saya bertanya?', 'Benar. Ungkapan ini digunakan untuk meminta izin bertanya dengan sopan.'],
			['B', 'さようなら、せんせい。 — Sayounara, sensei — Selamat tinggal, Guru', 'Salah. Ini merupakan ungkapan berpamitan kepada guru.'],
			['C', 'おやすみなさい。 — Oyasuminasai — Selamat tidur', 'Salah. Ungkapan ini berarti selamat tidur.'],
			['D', 'いただきます。 — Itadakimasu — Ungkapan sebelum makan', 'Salah. Ungkapan ini digunakan sebelum makan.'],
			['E', 'おめでとうございます。 — Omedetou gozaimasu — Selamat', 'Salah. Ungkapan ini digunakan untuk mengucapkan selamat.']
		]),
		correctAnswer: 'A',
		solution: [
			'Untuk meminta izin, awali dengan すみません (Sumimasen) yang berarti permisi.',
			'しつもんしてもいいですか (Shitsumon shite mo ii desu ka) berarti bolehkah saya bertanya?',
			'Gabungan keduanya menjadi ungkapan izin bertanya yang sopan.'
		],
		conclusion: 'Gunakan すみません、しつもんしてもいいですか untuk meminta izin bertanya.'
	},
	{
		id: 10,
		topic: 'chapter-2',
		topicLabel: 'Bab 2 · ありがとう',
		question:
			'Guru meminta siswa membuka halaman lima buku. Ungkapan yang tepat adalah ....',
		options: createOptions([
			['A', '５ページをひらいてください。 — Go-pēji o hiraite kudasai — Silakan buka halaman lima.', 'Benar. ５ページ berarti halaman lima, sedangkan ひらいてください berarti silakan buka.'],
			['B', '５ページをよんでください。 — Go-pēji o yonde kudasai — Silakan baca halaman lima.', 'Salah. よんでください berarti silakan baca, bukan buka.'],
			['C', '５ページをかいてください。 — Go-pēji o kaite kudasai — Silakan tulis halaman lima.', 'Salah. かいてください berarti silakan tulis.'],
			['D', '５ページをみてください。 — Go-pēji o mite kudasai — Silakan lihat halaman lima.', 'Salah. みてください berarti silakan lihat.'],
			['E', '５ページをきいてください。 — Go-pēji o kiite kudasai — Silakan dengarkan halaman lima.', 'Salah. きいてください berarti silakan dengarkan.']
		]),
		correctAnswer: 'A',
		solution: [
			'Perintahnya adalah membuka halaman buku.',
			'５ページ (Go-pēji) berarti halaman lima.',
			'ひらいてください (Hiraite kudasai) berarti silakan buka.',
			'よんでください berarti silakan baca, sedangkan みてください berarti silakan lihat.',
			'Jadi, ungkapan yang tepat adalah ５ページをひらいてください。'
		],
		conclusion: 'Untuk meminta siswa membuka halaman lima, gunakan ５ページをひらいてください。'
	},
	{
		id: 11,
		topic: 'chapter-2',
		topicLabel: 'Bab 2 · ありがとう',
		question:
			'Temanmu meminjamkan alat tulis. Ungkapan yang paling tepat untuk mengucapkan terima kasih adalah ....',
		options: createOptions([
			['A', 'ありがとう — Arigatou — Terima kasih', 'Benar. ありがとう merupakan ungkapan terima kasih yang cocok digunakan kepada teman.'],
			['B', 'ごめんなさい — Gomennasai — Maaf', 'Salah. ごめんなさい digunakan untuk meminta maaf.'],
			['C', 'おはよう — Ohayou — Selamat pagi', 'Salah. おはよう merupakan salam pagi santai.'],
			['D', 'いってきます — Ittekimasu — Saya berangkat dulu', 'Salah. Ungkapan ini diucapkan ketika seseorang berangkat dan akan kembali.'],
			['E', 'ただいま — Tadaima — Saya sudah pulang', 'Salah. Ungkapan ini diucapkan ketika kembali ke rumah atau tempat asal.']
		]),
		correctAnswer: 'A',
		solution: [
			'Situasinya adalah menerima bantuan dari teman.',
			'Ungkapan terima kasih dalam bahasa Jepang adalah ありがとう (Arigatou).',
			'Untuk situasi yang lebih formal, dapat menggunakan ありがとうございます (Arigatou gozaimasu).'
		],
		conclusion: 'Kepada teman, ありがとう (Arigatou) merupakan ungkapan terima kasih yang sesuai.'
	},
	{
		id: 12,
		topic: 'chapter-2',
		topicLabel: 'Bab 2 · ありがとう',
		question: 'Kalimat untuk menanyakan tanggal ulang tahun seseorang adalah ....',
		options: createOptions([
			['A', 'たんじょうびはいつですか。 — Tanjoubi wa itsu desu ka — Kapan ulang tahunmu?', 'Benar. たんじょうび berarti ulang tahun dan いつ berarti kapan.'],
			['B', 'なんねんせいですか。 — Nannensei desu ka — Kamu kelas berapa?', 'Salah. Kalimat ini menanyakan tingkat kelas.'],
			['C', 'どこにすんでいますか。 — Doko ni sunde imasu ka — Kamu tinggal di mana?', 'Salah. Kalimat ini menanyakan tempat tinggal.'],
			['D', 'だれですか。 — Dare desu ka — Siapa?', 'Salah. Kalimat ini menanyakan identitas seseorang.'],
			['E', 'なにがすきですか。 — Nani ga suki desu ka — Apa yang kamu sukai?', 'Salah. Kalimat ini menanyakan kesukaan.']
		]),
		correctAnswer: 'A',
		solution: [
			'たんじょうび (Tanjoubi) berarti ulang tahun.',
			'いつ (Itsu) berarti kapan.',
			'ですか (Desu ka) membentuk pertanyaan sopan.',
			'Jadi, たんじょうびはいつですか berarti kapan ulang tahunmu?'
		],
		conclusion: 'Untuk menanyakan ulang tahun, gunakan たんじょうびはいつですか。'
	},
	{
		id: 13,
		topic: 'chapter-2',
		topicLabel: 'Bab 2 · ありがとう',
		question:
			'Sapaan yang umum digunakan setelah nama seseorang untuk menunjukkan panggilan sopan adalah ....',
		options: createOptions([
			['A', 'さん — San — Sapaan sopan', 'Benar. さん merupakan sapaan sopan yang umum digunakan setelah nama seseorang.'],
			['B', 'の — No — Partikel kepemilikan atau penghubung', 'Salah. の merupakan partikel yang menunjukkan kepemilikan atau hubungan antarkata benda.'],
			['C', 'が — Ga — Partikel penanda subjek', 'Salah. が merupakan partikel penanda subjek atau hal yang menjadi fokus.'],
			['D', 'を — O — Partikel penanda objek', 'Salah. を merupakan partikel penanda objek langsung.'],
			['E', 'か — Ka — Penanda pertanyaan', 'Salah. か dapat digunakan sebagai penanda kalimat tanya.']
		]),
		correctAnswer: 'A',
		solution: [
			'さん (San) bukan partikel tata bahasa, melainkan sapaan kehormatan.',
			'Sapaan ini diletakkan setelah nama, misalnya たなかさん (Tanaka-san).',
			'Untuk menyapa guru, sapaan yang umum adalah せんせい (Sensei).'
		],
		conclusion: 'さん (San) digunakan sebagai sapaan sopan setelah nama seseorang.'
	},
	{
		id: 14,
		topic: 'chapter-2',
		topicLabel: 'Bab 2 · ありがとう',
		question:
			'Guru menunjuk buku dan meminta siswa melihatnya. Perintah yang sesuai adalah ....',
		options: createOptions([
			['A', 'みてください。 — Mite kudasai — Silakan lihat', 'Benar. みてください merupakan bentuk permintaan sopan dari kata kerja melihat.'],
			['B', 'きいてください。 — Kiite kudasai — Silakan dengarkan', 'Salah. きいてください digunakan untuk meminta seseorang mendengarkan.'],
			['C', 'かいてください。 — Kaite kudasai — Silakan tulis', 'Salah. かいてください digunakan untuk meminta seseorang menulis.'],
			['D', 'よんでください。 — Yonde kudasai — Silakan baca', 'Salah. よんでください digunakan untuk meminta seseorang membaca.'],
			['E', 'いってください。 — Itte kudasai — Silakan katakan atau pergi', 'Salah. Maknanya bergantung konteks, tetapi bukan perintah untuk melihat.']
		]),
		correctAnswer: 'A',
		solution: [
			'Kata kerja yang diminta adalah melihat.',
			'みる (Miru) berarti melihat.',
			'Bentuk permintaan sopannya adalah みてください (Mite kudasai).'
		],
		conclusion: 'Perintah silakan lihat dinyatakan dengan みてください。'
	},
	{
		id: 15,
		topic: 'chapter-2',
		topicLabel: 'Bab 2 · ありがとう',
		question:
			'Kamu tidak mendengar penjelasan guru dengan jelas dan ingin meminta guru mengulanginya. Ungkapan yang tepat adalah ....',
		options: createOptions([
			['A', 'もういちどおねがいします。 — Mou ichido onegaishimasu — Sekali lagi, mohon.', 'Benar. Ungkapan ini digunakan untuk meminta sesuatu diulangi.'],
			['B', 'どういたしまして。 — Dou itashimashite — Sama-sama', 'Salah. Ungkapan ini merupakan jawaban atas ucapan terima kasih.'],
			['C', 'おめでとうございます。 — Omedetou gozaimasu — Selamat', 'Salah. Ungkapan ini digunakan untuk mengucapkan selamat.'],
			['D', 'いってらっしゃい。 — Itterasshai — Hati-hati di jalan', 'Salah. Ungkapan ini diucapkan kepada orang yang akan berangkat.'],
			['E', 'おかえりなさい。 — Okaerinasai — Selamat datang kembali', 'Salah. Ungkapan ini digunakan untuk menyambut orang yang pulang.']
		]),
		correctAnswer: 'A',
		solution: [
			'Kamu ingin meminta guru mengulangi penjelasan.',
			'もういちど (Mou ichido) berarti sekali lagi.',
			'おねがいします (Onegaishimasu) berarti mohon atau tolong.',
			'Gabungannya menjadi permintaan pengulangan yang sopan.'
		],
		conclusion: 'Gunakan もういちどおねがいします untuk meminta pengulangan.'
	},
    	// =========================================================
	// BAB 3 — わたしのゆめはかしゅです
	// =========================================================
	{
		id: 16,
		topic: 'chapter-3',
		topicLabel: 'Bab 3 · わたしのゆめはかしゅです',
		question: 'Kata tanya yang tepat untuk menanyakan cita-cita seseorang adalah ....',
		options: createOptions([
			['A', 'ゆめはなんですか。 — Yume wa nan desu ka — Apa cita-citamu?', 'Benar. なん digunakan untuk menanyakan apa, sehingga kalimat ini berarti apa cita-citamu?'],
			['B', 'ゆめはどこですか。 — Yume wa doko desu ka — Di mana cita-citamu?', 'Salah. どこ digunakan untuk menanyakan tempat.'],
			['C', 'ゆめはいつですか。 — Yume wa itsu desu ka — Kapan cita-citamu?', 'Salah. いつ digunakan untuk menanyakan waktu.'],
			['D', 'ゆめはだれですか。 — Yume wa dare desu ka — Siapa cita-citamu?', 'Salah. だれ digunakan untuk menanyakan orang.'],
			['E', 'ゆめはなんさいですか。 — Yume wa nansai desu ka — Berapa umur cita-citamu?', 'Salah. なんさい digunakan untuk menanyakan usia.']
		]),
		correctAnswer: 'A',
		solution: [
			'ゆめ (Yume) berarti mimpi atau cita-cita.',
			'なん (Nan) berarti apa.',
			'ゆめはなんですか (Yume wa nan desu ka) berarti apa cita-citamu?'
		],
		conclusion: 'Untuk menanyakan cita-cita, gunakan ゆめはなんですか。'
	},
	{
		id: 17,
		topic: 'chapter-3',
		topicLabel: 'Bab 3 · わたしのゆめはかしゅです',
		question:
			'Petunjuk gambar: seseorang sedang memeriksa pasien menggunakan stetoskop. Profesi tersebut dalam Hiragana adalah ....',
		options: createOptions([
			['A', 'いしゃ — Isha — Dokter', 'Benar. いしゃ berarti dokter.'],
			['B', 'かしゅ — Kashu — Penyanyi', 'Salah. かしゅ berarti penyanyi.'],
			['C', 'きょうし — Kyoushi — Guru atau pengajar', 'Salah. きょうし berarti guru atau pengajar.'],
			['D', 'かんごし — Kangoshi — Perawat', 'Salah. かんごし berarti perawat.'],
			['E', 'こうむいん — Koumuin — Pegawai negeri', 'Salah. こうむいん berarti pegawai negeri.']
		]),
		correctAnswer: 'A',
		solution: [
			'Stetoskop dan pemeriksaan pasien menunjukkan profesi dokter.',
			'Kosakata dokter dalam bahasa Jepang adalah いしゃ (Isha).',
			'Penulisannya menggunakan Hiragana: い・し・ゃ.'
		],
		conclusion: 'Dokter dalam bahasa Jepang adalah いしゃ (Isha).'
	},
	{
		id: 18,
		topic: 'chapter-3',
		topicLabel: 'Bab 3 · わたしのゆめはかしゅです',
		question:
			'Susunlah kata berikut menjadi kalimat yang benar: 「です / わたしのゆめは / かしゅ」.',
		options: createOptions([
			['A', 'かしゅです わたしのゆめは。', 'Salah. Urutan ini menempatkan predikat sebelum topik kalimat.'],
			['B', 'わたしのゆめは かしゅです。', 'Benar. Polanya adalah topik + cita-cita atau profesi + です.'],
			['C', 'です かしゅ わたしのゆめは。', 'Salah. です tidak diletakkan di awal kalimat.'],
			['D', 'わたしは かしゅのゆめです。', 'Salah. Susunan ini mengubah hubungan makna kata.'],
			['E', 'かしゅ わたしのゆめですは。', 'Salah. Partikel は diletakkan setelah topik, bukan setelah です.']
		]),
		correctAnswer: 'B',
		solution: [
			'わたしのゆめ (Watashi no yume) berarti cita-cita saya.',
			'は (Wa) menandai topik kalimat.',
			'かしゅ (Kashu) berarti penyanyi.',
			'です (Desu) diletakkan di akhir sebagai penutup kalimat sopan.'
		],
		conclusion: 'Susunan yang benar adalah わたしのゆめは かしゅです。'
	},
	{
		id: 19,
		topic: 'chapter-3',
		topicLabel: 'Bab 3 · わたしのゆめはかしゅです',
		question: 'Kosakata 「あに」 dalam bahasa Indonesia berarti ....',
		options: createOptions([
			['A', 'Kakak laki-laki', 'Benar. あに (Ani) berarti kakak laki-laki.'],
			['B', 'Kakak perempuan', 'Salah. Kakak perempuan adalah あね (Ane).'],
			['C', 'Adik laki-laki', 'Salah. Adik laki-laki adalah おとうと (Otouto).'],
			['D', 'Adik perempuan', 'Salah. Adik perempuan adalah いもうと (Imouto).'],
			['E', 'Ayah', 'Salah. Ayah adalah ちち (Chichi).']
		]),
		correctAnswer: 'A',
		solution: [
			'あに (Ani) merupakan kosakata anggota keluarga.',
			'Artinya adalah kakak laki-laki.',
			'Perhatikan perbedaannya dengan あね (Ane) yang berarti kakak perempuan.'
		],
		conclusion: 'あに (Ani) berarti kakak laki-laki.'
	},
	{
		id: 20,
		topic: 'chapter-3',
		topicLabel: 'Bab 3 · わたしのゆめはかしゅです',
		question:
			'Kata tanya yang digunakan untuk menanyakan seperti apa sifat atau karakter seseorang adalah ....',
		options: createOptions([
			['A', 'どんな — Donna — Seperti apa', 'Benar. どんな digunakan untuk menanyakan jenis, sifat, atau seperti apa sesuatu atau seseorang.'],
			['B', 'いつ — Itsu — Kapan', 'Salah. いつ digunakan untuk menanyakan waktu.'],
			['C', 'どこ — Doko — Di mana', 'Salah. どこ digunakan untuk menanyakan tempat.'],
			['D', 'なんさい — Nansai — Berapa umur', 'Salah. なんさい digunakan untuk menanyakan usia.'],
			['E', 'いくら — Ikura — Berapa harga', 'Salah. いくら digunakan untuk menanyakan harga atau jumlah uang.']
		]),
		correctAnswer: 'A',
		solution: [
			'Pertanyaan berfokus pada sifat atau karakter seseorang.',
			'どんな (Donna) berarti seperti apa atau jenis apa.',
			'Contoh: どんなひとですか (Donna hito desu ka) berarti orangnya seperti apa?'
		],
		conclusion: 'Gunakan どんな (Donna) untuk menanyakan sifat atau karakter seseorang.'
	},

	// =========================================================
	// BAB 4 — ちちはスポーツがすきです
	// =========================================================
	{
		id: 21,
		topic: 'chapter-4',
		topicLabel: 'Bab 4 · ちちはスポーツがすきです',
		question:
			'Partikel yang tepat untuk melengkapi kalimat 「わたしは おんがく ____ すきです。」 adalah ....',
		options: createOptions([
			['A', 'が — Ga', 'Benar. Pola dasar untuk menyatakan kesukaan adalah kata benda + が + すきです.'],
			['B', 'を — O', 'Salah. を umumnya menandai objek langsung, bukan pola dasar すきです.'],
			['C', 'に — Ni', 'Salah. に dapat menandai tujuan atau waktu, tetapi bukan partikel pada pola dasar ini.'],
			['D', 'で — De', 'Salah. で dapat menandai tempat atau alat, bukan pola kesukaan ini.'],
			['E', 'へ — E', 'Salah. へ menunjukkan arah atau tujuan.']
		]),
		correctAnswer: 'A',
		solution: [
			'すきです (Suki desu) berarti suka.',
			'Pola dasar untuk menyatakan kesukaan adalah kata benda + が + すきです.',
			'おんがく (Ongaku) berarti musik.',
			'Kalimat lengkapnya adalah わたしは おんがくが すきです (Watashi wa ongaku ga suki desu).'
		],
		conclusion: 'Partikel yang digunakan sebelum すきです adalah が (Ga).'
	},
	{
		id: 22,
		topic: 'chapter-4',
		topicLabel: 'Bab 4 · ちちはスポーツがすきです',
		question: 'Bulan September dalam bahasa Jepang adalah ....',
		options: createOptions([
			['A', 'くがつ — Kugatsu — September', 'Benar. September disebut くがつ.'],
			['B', 'しがつ — Shigatsu — April', 'Salah. しがつ berarti April.'],
			['C', 'ごがつ — Gogatsu — Mei', 'Salah. ごがつ berarti Mei.'],
			['D', 'しちがつ — Shichigatsu — Juli', 'Salah. しちがつ berarti Juli.'],
			['E', 'はちがつ — Hachigatsu — Agustus', 'Salah. はちがつ berarti Agustus.']
		]),
		correctAnswer: 'A',
		solution: [
			'Nama bulan umumnya dibentuk dari angka + がつ (Gatsu).',
			'Angka sembilan adalah きゅう (Kyuu), tetapi nama bulan September memiliki bacaan khusus くがつ (Kugatsu).',
			'Jadi, September adalah くがつ.'
		],
		conclusion: 'September dalam bahasa Jepang adalah くがつ (Kugatsu).'
	},
	{
		id: 23,
		topic: 'chapter-4',
		topicLabel: 'Bab 4 · ちちはスポーツがすきです',
		question: 'Tanggal 20 dalam bahasa Jepang dibaca ....',
		options: createOptions([
			['A', 'はつか — Hatsuka — Tanggal 20', 'Benar. Tanggal 20 memiliki bacaan khusus はつか.'],
			['B', 'にじゅうにち — Nijuu-nichi — Bentuk yang bukan bacaan khusus tanggal 20', 'Salah. Tanggal 20 menggunakan bacaan khusus はつか.'],
			['C', 'ふつか — Futsuka — Tanggal 2', 'Salah. ふつか berarti tanggal 2.'],
			['D', 'とおか — Tooka — Tanggal 10', 'Salah. とおか berarti tanggal 10.'],
			['E', 'にじゅうよっか — Nijuuyokka — Tanggal 24', 'Salah. にじゅうよっか berarti tanggal 24.']
		]),
		correctAnswer: 'A',
		solution: [
			'Beberapa tanggal dalam bahasa Jepang memiliki bacaan khusus.',
			'Tanggal 20 tidak dibaca dengan pola angka biasa.',
			'Bacaan khusus untuk tanggal 20 adalah はつか (Hatsuka).'
		],
		conclusion: 'Tanggal 20 dibaca はつか (Hatsuka).'
	},
	{
		id: 24,
		topic: 'chapter-4',
		topicLabel: 'Bab 4 · ちちはスポーツがすきです',
		question:
			'Kalimat 「わたしのたんじょうびは ごがつ みっかです。」 memiliki arti ....',
		options: createOptions([
			['A', 'Ulang tahun saya tanggal 3 Mei.', 'Benar. ごがつ (Gogatsu) berarti Mei dan みっか (Mikka) berarti tanggal 3.'],
			['B', 'Ulang tahun saya tanggal 5 Maret.', 'Salah. ごがつ adalah Mei, bukan Maret.'],
			['C', 'Ulang tahun saya tanggal 3 Juni.', 'Salah. Juni adalah ろくがつ (Rokugatsu).'],
			['D', 'Ulang tahun saya tanggal 5 Mei.', 'Salah. みっか berarti tanggal 3, bukan tanggal 5.'],
			['E', 'Ulang tahun saya tanggal 30 Mei.', 'Salah. Tanggal 30 adalah さんじゅうにち (Sanjuu-nichi).']
		]),
		correctAnswer: 'A',
		solution: [
			'わたしのたんじょうび (Watashi no tanjoubi) berarti ulang tahun saya.',
			'ごがつ (Gogatsu) berarti bulan Mei.',
			'みっか (Mikka) merupakan bacaan khusus untuk tanggal 3.',
			'Jadi, tanggal yang dimaksud adalah 3 Mei.'
		],
		conclusion: 'Kalimat tersebut berarti ulang tahun saya tanggal 3 Mei.'
	},
	{
	id: 25,
	topic: 'chapter-4',
	topicLabel: 'Bab 4 · ちちはスポーツがすきです',
	question:
		'Susunlah kata berikut menjadi pertanyaan yang benar: 「おとうさんの / たんじょうびは / いつ / ですか」.',
	options: createOptions([
		['A', 'おとうさんのたんじょうびはいつですか。', 'Benar. Artinya kapan ulang tahun ayah? Urutannya topik, kata tanya, lalu penutup pertanyaan.'],
		['B', 'いつですか おとうさんのたんじょうび。', 'Salah. Susunannya tidak mengikuti urutan kalimat tanya dasar.'],
		['C', 'おとうさんはいつのたんじょうびですか。', 'Salah. Partikel dan susunan kata membuat hubungan maknanya tidak tepat.'],
		['D', 'たんじょうびいつのおとうさんですか。', 'Salah. Urutan kata dan partikel tidak tepat.'],
		['E', 'ですか おとうさんのいつたんじょうびは。', 'Salah. ですか tidak diletakkan di awal kalimat.']
	]),
	correctAnswer: 'A',
	solution: [
		'おとうさん (Otousan) berarti ayah.',
		'の (No) menghubungkan ayah dengan ulang tahunnya.',
		'たんじょうび (Tanjoubi) berarti ulang tahun.',
		'は (Wa) menandai topik pembicaraan.',
		'いつ (Itsu) berarti kapan.',
		'ですか (Desu ka) membentuk pertanyaan sopan.'
	],
	conclusion: 'Susunan yang benar adalah おとうさんのたんじょうびはいつですか。'
},
	{
	id: 26,
	topic: 'chapter-4',
	topicLabel: 'Bab 4 · ちちはスポーツがすきです',
	question:
		'Kalimat 「わたしは りょうりが すきです。」 memiliki arti ....',
	options: createOptions([
		['A', 'Saya suka memasak.', 'Benar. Dalam konteks hobi atau kegiatan, りょうり berarti memasak dan すきです berarti suka.'],
		['B', 'Saya bisa memasak.', 'Salah. Kemampuan melakukan sesuatu dapat dinyatakan dengan できます (Dekimasu).'],
		['C', 'Saya tidak suka memasak.', 'Salah. Kalimat negatif menggunakan bentuk seperti すきではありません (Suki dewa arimasen).'],
		['D', 'Saya sedang memasak.', 'Salah. Kalimat ini tidak menggunakan bentuk yang menyatakan kegiatan sedang berlangsung.'],
		['E', 'Saya mengajar memasak.', 'Salah. Tidak ada kata yang berarti mengajar dalam kalimat tersebut.']
	]),
	correctAnswer: 'A',
	solution: [
		'わたしは (Watashi wa) berarti saya sebagai topik kalimat.',
		'りょうり (Ryouri) berarti masakan atau kegiatan memasak.',
		'が (Ga) digunakan pada pola dasar untuk menyatakan kesukaan.',
		'すきです (Suki desu) berarti suka.',
		'Dalam konteks hobi, kalimat tersebut berarti saya suka memasak.'
	],
	conclusion: 'わたしは りょうりが すきです berarti saya suka memasak.'
},
	{
		id: 27,
		topic: 'chapter-4',
		topicLabel: 'Bab 4 · ちちはスポーツがすきです',
		question:
			'Partikel yang digunakan untuk menyatakan kepemilikan dalam kalimat 「わたし ____ ほん」 adalah ....',
		options: createOptions([
			['A', 'の — No', 'Benar. の menghubungkan dua kata benda dan dapat menunjukkan kepemilikan: わたしのほん berarti buku saya.'],
			['B', 'が — Ga', 'Salah. が menandai subjek atau hal yang menjadi fokus.'],
			['C', 'を — O', 'Salah. を menandai objek langsung.'],
			['D', 'へ — E', 'Salah. へ menunjukkan arah atau tujuan.'],
			['E', 'で — De', 'Salah. で dapat menunjukkan tempat berlangsungnya kegiatan atau alat.']
		]),
		correctAnswer: 'A',
		solution: [
			'わたし (Watashi) berarti saya.',
			'ほん (Hon) berarti buku.',
			'Partikel の (No) menghubungkan dua kata benda untuk menunjukkan kepemilikan.',
			'わたしのほん (Watashi no hon) berarti buku saya.'
		],
		conclusion: 'Partikel kepemilikan yang tepat adalah の (No).'
	},

	// =========================================================
	// BAB 5 — りょうりができます
	// =========================================================
	{
		id: 28,
		topic: 'chapter-5',
		topicLabel: 'Bab 5 · りょうりができます',
		question:
			'Petunjuk gambar: sebuah buku dengan halaman yang terbuka. Kosakata Hiragana yang tepat untuk "buku" adalah ....',
		options: createOptions([
			['A', 'ほん — Hon — Buku', 'Benar. ほん berarti buku dan ditulis dengan Hiragana ほ・ん.'],
			['B', 'はな — Hana — Bunga atau hidung', 'Salah. はな dapat berarti bunga atau hidung, bergantung konteks.'],
			['C', 'とり — Tori — Burung', 'Salah. とり berarti burung.'],
			['D', 'そら — Sora — Langit', 'Salah. そら berarti langit.'],
			['E', 'みず — Mizu — Air', 'Salah. みず berarti air.']
		]),
		correctAnswer: 'A',
		solution: [
			'Petunjuk menunjukkan benda yang digunakan untuk membaca.',
			'Kosakata bahasa Jepang untuk buku adalah ほん (Hon).',
			'Penulisannya menggunakan dua karakter Hiragana: ほ dan ん.'
		],
		conclusion: 'Buku dalam bahasa Jepang adalah ほん (Hon).'
	},
	{
		id: 29,
		topic: 'chapter-5',
		topicLabel: 'Bab 5 · りょうりができます',
		question:
			'Manakah penulisan Hiragana yang benar untuk kalimat "Saya suka musik"?',
		options: createOptions([
			['A', 'わたしは おんがくが すきです。', 'Benar. Penulisannya tepat dan mengikuti pola kesukaan: kata benda + が + すきです.'],
			['B', 'わたしは おんがくを すきです。', 'Salah. Dalam pola dasar すきです, partikel yang digunakan adalah が, bukan を.'],
			['C', 'わたしが おんがくは すきです。', 'Salah. Susunan topik dan partikel tidak sesuai dengan pola dasar yang dipelajari.'],
			['D', 'わたしは おんかくが すきです。', 'Salah. おんかく merupakan penulisan yang keliru; musik ditulis おんがく.'],
			['E', 'わたしは おんがくが きらいです。', 'Salah. きらいです berarti tidak suka, bukan suka.']
		]),
		correctAnswer: 'A',
		solution: [
			'わたしは (Watashi wa) berarti saya sebagai topik kalimat.',
			'おんがく (Ongaku) berarti musik.',
			'Partikel が (Ga) digunakan sebelum すきです.',
			'すきです (Suki desu) berarti suka.',
			'Pastikan おんがく memakai が, bukan か.'
		],
		conclusion: 'Penulisan yang benar adalah わたしは おんがくが すきです。'
	},
	{
		id: 30,
		topic: 'chapter-5',
		topicLabel: 'Bab 5 · りょうりができます',
		question:
			'Petunjuk gambar: seseorang sedang membaca buku sebagai kegiatan waktu luang. Lengkapilah kalimat berikut.\n\n「しゅみは ____ です。」',
		options: createOptions([
			['A', 'どくしょ — Dokusho — Membaca buku', 'Benar. どくしょ berarti membaca buku atau kegiatan membaca.'],
			['B', 'りょうり — Ryouri — Memasak atau masakan', 'Salah. りょうり berarti memasak atau masakan.'],
			['C', 'スポーツ — Supootsu — Olahraga', 'Salah. スポーツ berarti olahraga.'],
			['D', 'おんがく — Ongaku — Musik', 'Salah. おんがく berarti musik.'],
			['E', 'ダンス — Dansu — Tarian atau menari', 'Salah. ダンス berarti tarian atau menari.']
		]),
		correctAnswer: 'A',
		solution: [
			'しゅみ (Shumi) berarti hobi.',
			'Petunjuknya adalah seseorang sedang membaca buku.',
			'Kegiatan membaca buku sebagai hobi disebut どくしょ (Dokusho).',
			'Kalimat lengkapnya adalah しゅみは どくしょです (Shumi wa dokusho desu).'
		],
		conclusion: 'Hobi membaca buku disebut どくしょ (Dokusho).'
	},
    	{
		id: 31,
		topic: 'chapter-5',
		topicLabel: 'Bab 5 · りょうりができます',
		question:
			'Temanmu mengajak melakukan kegiatan bersama pada kesempatan berikutnya. Susunlah kata berikut menjadi kalimat ajakan yang benar: 「いっしょに / しましょう / こんど」.',
		options: createOptions([
			['A', 'こんどいっしょにしましょう。', 'Benar. Artinya lain kali mari kita lakukan bersama.'],
			['B', 'しましょうこんどいっしょに。', 'Salah. Urutan kata tidak mengikuti susunan kalimat yang wajar.'],
			['C', 'いっしょにこんどしましょうか。', 'Salah. Bentuk ini menambahkan か sehingga menjadi pertanyaan ajakan.'],
			['D', 'こんどしましょういっしょに。', 'Salah. Susunan kata tidak tepat.'],
			['E', 'いっしょにですこんど。', 'Salah. です tidak digunakan seperti itu dalam kalimat ajakan ini.']
		]),
		correctAnswer: 'A',
		solution: [
			'こんど (Kondo) berarti lain kali.',
			'いっしょに (Issho ni) berarti bersama-sama.',
			'しましょう (Shimashou) merupakan bentuk ajakan yang berarti mari kita lakukan.',
			'Urutan yang tepat adalah こんど + いっしょに + しましょう.'
		],
		conclusion: 'Kalimat ajakan yang benar adalah こんどいっしょにしましょう。'
	},
	{
		id: 32,
		topic: 'chapter-5',
		topicLabel: 'Bab 5 · りょうりができます',
		question:
			'Lengkapilah kalimat Hiragana dan Katakana berikut dengan partikel yang tepat.\n\n「わたしは バドミントン ____ できます。」',
		options: createOptions([
			['A', 'が — Ga', 'Benar. Pola kemampuan dasar yang dipelajari adalah kata benda + が + できます.'],
			['B', 'を — O', 'Salah. Dalam pola kemampuan dasar ini, partikel yang digunakan adalah が.'],
			['C', 'の — No', 'Salah. の menunjukkan hubungan atau kepemilikan, bukan penanda kemampuan pada pola ini.'],
			['D', 'へ — E', 'Salah. へ menunjukkan arah atau tujuan.'],
			['E', 'で — De', 'Salah. で dapat menunjukkan alat atau tempat, tetapi bukan partikel pada pola kemampuan ini.']
		]),
		correctAnswer: 'A',
		solution: [
			'できます (Dekimasu) berarti bisa atau mampu melakukan sesuatu.',
			'Pola dasar yang dipelajari adalah kata benda + が + できます.',
			'バドミントン (Badominton) berarti bulu tangkis.',
			'Kalimat lengkapnya: わたしは バドミントンが できます (Watashi wa badominton ga dekimasu).'
		],
		conclusion: 'Partikel yang tepat sebelum できます adalah が (Ga).'
	},
	{
		id: 33,
		topic: 'chapter-5',
		topicLabel: 'Bab 5 · りょうりができます',
		question:
			'Petunjuk gambar: seseorang sedang memainkan alat musik yang dipetik. Kosakata yang tepat adalah ....',
		options: createOptions([
			['A', 'ギター — Gitaa — Gitar', 'Benar. ギター berarti gitar dan ditulis menggunakan Katakana karena merupakan kata serapan.'],
			['B', 'バドミントン — Badominton — Bulu tangkis', 'Salah. バドミントン berarti bulu tangkis.'],
			['C', 'りょうり — Ryouri — Masakan atau memasak', 'Salah. りょうり berarti masakan atau kegiatan memasak.'],
			['D', 'おりがみ — Origami — Seni melipat kertas', 'Salah. おりがみ berarti seni melipat kertas.'],
			['E', 'ダンス — Dansu — Tarian atau menari', 'Salah. ダンス berarti tarian atau menari.']
		]),
		correctAnswer: 'A',
		solution: [
			'Petunjuknya adalah alat musik yang dimainkan dengan cara dipetik.',
			'Nama alat musik tersebut adalah gitar.',
			'Dalam bahasa Jepang, gitar disebut ギター (Gitaa).',
			'Kata ini ditulis dengan Katakana karena merupakan kata serapan.'
		],
		conclusion: 'Gitar dalam bahasa Jepang adalah ギター (Gitaa).'
	},

	// =========================================================
	// BAB 6 — ここはとしょしつです
	// =========================================================
	{
		id: 34,
		topic: 'chapter-6',
		topicLabel: 'Bab 6 · ここはとしょしつです',
		question:
			'Petunjuk gambar: ruangan berisi banyak buku dan rak buku. Lengkapilah kalimat berikut.\n\n「ここは ____ です。」',
		options: createOptions([
			['A', 'としょしつ — Toshoshitsu — Perpustakaan', 'Benar. としょしつ berarti perpustakaan.'],
			['B', 'きょうしつ — Kyoushitsu — Ruang kelas', 'Salah. きょうしつ berarti ruang kelas.'],
			['C', 'ほけんしつ — Hokenshitsu — Ruang kesehatan atau UKS', 'Salah. ほけんしつ berarti ruang kesehatan atau UKS.'],
			['D', 'じむしつ — Jimushitsu — Ruang administrasi atau tata usaha', 'Salah. じむしつ berarti ruang administrasi atau tata usaha.'],
			['E', 'こうてい — Koutei — Lapangan atau halaman sekolah', 'Salah. こうてい berarti lapangan atau halaman sekolah.']
		]),
		correctAnswer: 'A',
		solution: [
			'ここは (Koko wa) berarti di sini adalah ....',
			'Petunjuk rak dan kumpulan buku menunjukkan perpustakaan.',
			'Kosakata perpustakaan dalam bahasa Jepang adalah としょしつ (Toshoshitsu).'
		],
		conclusion: 'Perpustakaan dalam bahasa Jepang adalah としょしつ (Toshoshitsu).'
	},
	{
		id: 35,
		topic: 'chapter-6',
		topicLabel: 'Bab 6 · ここはとしょしつです',
		question: 'Arti kosakata 「きょうしつ」 adalah ....',
		options: createOptions([
			['A', 'Ruang kelas', 'Benar. きょうしつ (Kyoushitsu) berarti ruang kelas.'],
			['B', 'Ruang guru', 'Salah. Ruang guru adalah しょくいんしつ (Shokuinshitsu).'],
			['C', 'Perpustakaan', 'Salah. Perpustakaan adalah としょしつ (Toshoshitsu).'],
			['D', 'Ruang kepala sekolah', 'Salah. Ruang kepala sekolah adalah こうちょうしつ (Kouchoushitsu).'],
			['E', 'Kantin', 'Salah. Kantin bukan arti きょうしつ.']
		]),
		correctAnswer: 'A',
		solution: [
			'きょうしつ (Kyoushitsu) merupakan kosakata tempat di lingkungan sekolah.',
			'Artinya adalah ruang kelas, yaitu tempat siswa mengikuti pelajaran.',
			'Jangan tertukar dengan としょしつ (Toshoshitsu) yang berarti perpustakaan.'
		],
		conclusion: 'きょうしつ (Kyoushitsu) berarti ruang kelas.'
	},
	{
		id: 36,
		topic: 'chapter-6',
		topicLabel: 'Bab 6 · ここはとしょしつです',
		question: 'Kata tanya untuk menanyakan lokasi atau tempat adalah ....',
		options: createOptions([
			['A', 'どこ — Doko — Di mana', 'Benar. どこ digunakan untuk menanyakan lokasi atau tempat.'],
			['B', 'だれ — Dare — Siapa', 'Salah. だれ digunakan untuk menanyakan orang.'],
			['C', 'いつ — Itsu — Kapan', 'Salah. いつ digunakan untuk menanyakan waktu.'],
			['D', 'なに — Nani — Apa', 'Salah. なに digunakan untuk menanyakan benda atau hal.'],
			['E', 'どうして — Doushite — Mengapa', 'Salah. どうして digunakan untuk menanyakan alasan.']
		]),
		correctAnswer: 'A',
		solution: [
			'Pertanyaan menanyakan lokasi atau tempat.',
			'どこ (Doko) merupakan kata tanya untuk menanyakan di mana.',
			'Contoh: トイレはどこですか (Toire wa doko desu ka) berarti toilet ada di mana?'
		],
		conclusion: 'Gunakan どこ (Doko) untuk menanyakan lokasi.'
	},
	{
	id: 37,
	topic: 'chapter-6',
	topicLabel: 'Bab 6 · ここはとしょしつです',
	question:
		'Kalimat 「きょうしつは とても きれいです。」 memiliki arti ....',
	options: createOptions([
		['A', 'Ruang kelas sangat bersih atau rapi.', 'Benar. きょうしつ berarti ruang kelas, とても berarti sangat, dan きれい berarti bersih atau rapi dalam konteks ruangan.'],
		['B', 'Ruang kelas sedikit kotor.', 'Salah. すこし berarti sedikit dan きたない berarti kotor.'],
		['C', 'Ruang kelas sangat besar.', 'Salah. Kata besar bukan きれい (Kirei).'],
		['D', 'Ruang kelas berada di sini.', 'Salah. Kalimat ini tidak menyatakan lokasi dengan ここ (Koko).'],
		['E', 'Ruang kelas sangat ramai.', 'Salah. Kalimat ini tidak menggunakan kosakata yang berarti ramai.']
	]),
	correctAnswer: 'A',
	solution: [
		'きょうしつ (Kyoushitsu) berarti ruang kelas.',
		'とても (Totemo) berarti sangat.',
		'きれい (Kirei) dapat berarti bersih, rapi, atau indah bergantung konteks.',
		'Karena membicarakan kondisi ruang kelas, arti yang paling sesuai adalah bersih atau rapi.'
	],
	conclusion: 'きょうしつは とても きれいです berarti ruang kelas sangat bersih atau rapi.'
},
	{
		id: 38,
		topic: 'chapter-6',
		topicLabel: 'Bab 6 · ここはとしょしつです',
		question:
			'Petunjuk gambar: ruangan tempat siswa memeriksakan kesehatan atau mendapatkan pertolongan pertama di sekolah. Kosakata Hiragana yang tepat adalah ....',
		options: createOptions([
			['A', 'ほけんしつ — Hokenshitsu — Ruang kesehatan atau UKS', 'Benar. ほけんしつ berarti ruang kesehatan atau UKS.'],
			['B', 'じむしつ — Jimushitsu — Ruang administrasi atau tata usaha', 'Salah. じむしつ berarti ruang administrasi atau tata usaha.'],
			['C', 'としょしつ — Toshoshitsu — Perpustakaan', 'Salah. としょしつ berarti perpustakaan.'],
			['D', 'こうちょうしつ — Kouchoushitsu — Ruang kepala sekolah', 'Salah. こうちょうしつ berarti ruang kepala sekolah.'],
			['E', 'ろうか — Rouka — Lorong atau koridor', 'Salah. ろうか berarti lorong atau koridor.']
		]),
		correctAnswer: 'A',
		solution: [
			'Petunjuknya adalah ruangan untuk kebutuhan kesehatan siswa.',
			'Ruang kesehatan sekolah dalam bahasa Jepang disebut ほけんしつ (Hokenshitsu).',
			'Kata tersebut ditulis dengan Hiragana: ほ・け・ん・し・つ.'
		],
		conclusion: 'Ruang kesehatan atau UKS dalam bahasa Jepang adalah ほけんしつ (Hokenshitsu).'
	},
	{
		id: 39,
		topic: 'chapter-6',
		topicLabel: 'Bab 6 · ここはとしょしつです',
		question:
			'Kata yang tepat untuk melengkapi pertanyaan 「トイレは ____ ですか。」 adalah ....',
		options: createOptions([
			['A', 'どこ — Doko — Di mana', 'Benar. どこ digunakan untuk menanyakan lokasi toilet.'],
			['B', 'だれ — Dare — Siapa', 'Salah. だれ menanyakan siapa, bukan lokasi.'],
			['C', 'なん — Nan — Apa', 'Salah. なん digunakan untuk menanyakan apa atau benda tertentu.'],
			['D', 'いつ — Itsu — Kapan', 'Salah. いつ digunakan untuk menanyakan waktu.'],
			['E', 'どんな — Donna — Seperti apa', 'Salah. どんな digunakan untuk menanyakan seperti apa atau jenis apa.']
		]),
		correctAnswer: 'A',
		solution: [
			'トイレ (Toire) berarti toilet.',
			'Pertanyaan menanyakan lokasi toilet.',
			'どこ (Doko) berarti di mana.',
			'Kalimat lengkapnya adalah トイレはどこですか (Toire wa doko desu ka).'
		],
		conclusion: 'Kalimat untuk menanyakan lokasi toilet adalah トイレはどこですか。'
	},
	{
		id: 40,
		topic: 'chapter-6',
		topicLabel: 'Bab 6 · ここはとしょしつです',
		question: 'Lantai tiga dalam bahasa Jepang adalah ....',
		options: createOptions([
			['A', 'さんがい — Sangai — Lantai tiga', 'Benar. Lantai tiga dibaca さんがい.'],
			['B', 'いっかい — Ikkai — Lantai satu', 'Salah. いっかい berarti lantai satu.'],
			['C', 'にかい — Nikai — Lantai dua', 'Salah. にかい berarti lantai dua.'],
			['D', 'よんかい — Yonkai — Lantai empat', 'Salah. よんかい berarti lantai empat.'],
			['E', 'ごかい — Gokai — Lantai lima', 'Salah. ごかい berarti lantai lima.']
		]),
		correctAnswer: 'A',
		solution: [
			'いっかい (Ikkai) berarti lantai satu.',
			'にかい (Nikai) berarti lantai dua.',
			'Untuk lantai tiga, さん (San) mengalami perubahan bunyi menjadi さんがい (Sangai).',
			'Jadi, lantai tiga dibaca さんがい.'
		],
		conclusion: 'Lantai tiga dalam bahasa Jepang adalah さんがい (Sangai).'
	}
];

// Alias agar kompatibel dengan komponen bahasaJepangQuiz.svelte
export type QuizOption = JapaneseQuizOption;