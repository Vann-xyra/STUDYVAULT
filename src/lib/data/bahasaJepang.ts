export type MaterialExample = {
	question: string;
	steps: string[];
	answer: string;
};

export type MaterialLesson = {
	title: string;
	explanation: string[];
	formulas?: string[];
	example?: MaterialExample;
};

export type MaterialTopic = {
	key: string;
	lessons: MaterialLesson[];
};

export const bahasaJepangMaterials: MaterialTopic[] = [
	{
		key: 'hiragana',
		lessons: [
			{
				title: 'Pengenalan Hiragana',
				explanation: [
					'Hiragana (ひらがな) adalah salah satu sistem penulisan bahasa Jepang. Hiragana digunakan untuk menulis kata asli Jepang, akhiran kata, dan unsur tata bahasa.',
					'Hiragana dasar terdiri dari 46 karakter. Setiap karakter umumnya mewakili satu bunyi, seperti あ (a), い (i), う (u), え (e), dan お (o).',
					'Pelajari bentuk huruf, cara membaca, dan urutannya secara bertahap. Membaca dengan suara keras dapat membantu mengingat bunyi setiap karakter.'
				],
				formulas: [
					'あ — a — bunyi a',
					'い — i — bunyi i',
					'う — u — bunyi u',
					'え — e — bunyi e',
					'お — o — bunyi o'
				],
				example: {
					question: 'Bagaimana cara membaca karakter さくら?',
					steps: [
						'さ dibaca sa.',
						'く dibaca ku.',
						'ら dibaca ra.',
						'Gabungkan bunyinya sesuai urutan: sa-ku-ra.'
					],
					answer: 'さくら — Sakura — Bunga sakura.'
				}
			},
			{
				title: '46 Huruf Hiragana Dasar',
				explanation: [
					'Huruf hiragana dasar disusun berdasarkan lima bunyi vokal: a, i, u, e, dan o. Setiap baris berikutnya menggabungkan bunyi konsonan dengan kelima vokal tersebut.',
					'Perhatikan bahwa beberapa bunyi memiliki pengecualian. Contohnya, baris し dibaca shi, ち dibaca chi, つ dibaca tsu, ふ dibaca fu, dan ん dibaca n.'
				],
				formulas: [
					'あ い う え お — a i u e o',
					'か き く け こ — ka ki ku ke ko',
					'さ し す せ そ — sa shi su se so',
					'た ち つ て と — ta chi tsu te to',
					'な に ぬ ね の — na ni nu ne no',
					'は ひ ふ へ ほ — ha hi fu he ho',
					'ま み む め も — ma mi mu me mo',
					'や ゆ よ — ya yu yo',
					'ら り る れ ろ — ra ri ru re ro',
					'わ を — wa wo',
					'ん — n'
				],
				example: {
					question: 'Bagaimana membaca kata にほん?',
					steps: [
						'に dibaca ni.',
						'ほ dibaca ho.',
						'ん dibaca n.',
						'Gabungkan menjadi ni-ho-n.'
					],
					answer: 'にほん — Nihon — Jepang.'
				}
			},
			{
				title: 'Dakuten dan Handakuten',
				explanation: [
					'Dakuten adalah dua tanda kecil (゛) yang ditambahkan pada huruf tertentu untuk mengubah bunyinya. Contohnya, か (ka) berubah menjadi が (ga).',
					'Handakuten adalah tanda lingkaran kecil (゜) yang mengubah baris は menjadi bunyi p, seperti は (ha) menjadi ぱ (pa).',
					'Perhatikan cara baca ぢ dan づ. Dalam romanisasi yang umum dipakai di kelas, keduanya dibaca ji dan zu.'
				],
				formulas: [
					'か き く け こ → が ぎ ぐ げ ご — ka ki ku ke ko → ga gi gu ge go',
					'さ し す せ そ → ざ じ ず ぜ ぞ — sa shi su se so → za ji zu ze zo',
					'た ち つ て と → だ ぢ づ で ど — ta chi tsu te to → da ji zu de do',
					'は ひ ふ へ ほ → ば び ぶ べ ぼ — ha hi fu he ho → ba bi bu be bo',
					'は ひ ふ へ ほ → ぱ ぴ ぷ ぺ ぽ — ha hi fu he ho → pa pi pu pe po'
				],
				example: {
					question: 'Apa perbedaan か dan が?',
					steps: [
						'か dibaca ka tanpa dakuten.',
						'が dibaca ga dengan dakuten.',
						'Tanda dakuten mengubah bunyi k menjadi g.'
					],
					answer: 'か — ka, sedangkan が — ga.'
				}
			},
			{
				title: 'Kombinasi Youon',
				explanation: [
					'Youon (拗音) adalah gabungan huruf berakhiran bunyi i dengan huruf kecil や (ya), ゆ (yu), atau よ (yo). Gabungan ini dibaca sebagai satu kesatuan bunyi.',
					'Ukuran や, ゆ, dan よ harus lebih kecil. Jangan tertukar dengan huruf berukuran normal karena cara membacanya berbeda.'
				],
				formulas: [
					'きゃ — kya',
					'きゅ — kyu',
					'きょ — kyo',
					'しゃ — sha',
					'しゅ — shu',
					'しょ — sho',
					'ちゃ — cha',
					'ちゅ — chu',
					'ちょ — cho',
					'にゃ — nya',
					'にゅ — nyu',
					'にょ — nyo',
					'りゃ — rya',
					'りゅ — ryu',
					'りょ — ryo'
				],
				example: {
					question: 'Bagaimana membaca きょう?',
					steps: [
						'きょ merupakan gabungan き dan よ kecil, dibaca kyo.',
						'う dibaca u dan memanjangkan bunyi vokal sebelumnya.',
						'Gabungkan menjadi kyoo.'
					],
					answer: 'きょう — Kyou — Hari ini.'
				}
			},
			{
				title: 'Huruf Kecil っ dan Bunyi Panjang',
				explanation: [
					'Huruf kecil っ disebut sokuon. Fungsinya memberikan jeda singkat atau menggandakan konsonan berikutnya saat membaca.',
					'Bunyi vokal panjang ditulis dengan vokal tambahan. Dalam romaji, bunyi panjang sering ditandai dengan garis di atas vokal atau ditulis sebagai vokal ganda.',
					'Perhatikan perbedaan ukuran huruf つ biasa dan っ kecil karena keduanya memiliki fungsi berbeda.'
				],
				formulas: [
					'きって — kitte — Perangko',
					'がっこう — gakkou — Sekolah',
					'ざっし — zasshi — Majalah',
					'おかあさん — okaasan — Ibu',
					'おにいさん — oniisan — Kakak laki-laki',
					'せんせい — sensei — Guru',
					'こうこう — koukou — SMA'
				],
				example: {
					question: 'Bagaimana membaca がっこう?',
					steps: [
						'が dibaca ga.',
						'っ kecil membuat konsonan berikutnya, yaitu k, menjadi rangkap.',
						'こ dibaca ko dan う memanjangkan bunyi o.',
						'Gabungkan menjadi gak-kou.'
					],
					answer: 'がっこう — Gakkou — Sekolah.'
				}
			}
		]
	},
	{
		key: 'chapter-1',
		lessons: [
			{
				title: 'Salam dalam Bahasa Jepang',
				explanation: [
					'Salam digunakan untuk menyapa orang sesuai waktu dan situasi. Bahasa Jepang memiliki ungkapan yang berbeda untuk pagi, siang, dan malam.',
					'Gunakan bentuk sopan ketika berbicara dengan guru, orang yang lebih tua, atau orang yang belum akrab.'
				],
				formulas: [
					'おはようございます — Ohayou gozaimasu — Selamat pagi',
					'こんにちは — Konnichiwa — Selamat siang/halo',
					'こんばんは — Konbanwa — Selamat malam',
					'おやすみなさい — Oyasuminasai — Selamat tidur',
					'さようなら — Sayounara — Selamat tinggal',
					'またあした — Mata ashita — Sampai besok',
					'ありがとうございます — Arigatou gozaimasu — Terima kasih',
					'すみません — Sumimasen — Permisi/maaf'
				],
				example: {
					question: 'Apa salam yang tepat ketika bertemu guru pada pagi hari?',
					steps: [
						'Perhatikan waktu pertemuan, yaitu pagi hari.',
						'Gunakan salam pagi dalam bentuk sopan.'
					],
					answer: 'おはようございます — Ohayou gozaimasu — Selamat pagi.'
				}
			},
			{
				title: 'Memperkenalkan Diri',
				explanation: [
					'Perkenalan diri dalam bahasa Jepang disebut jikoshoukai (自己紹介). Perkenalan sederhana biasanya berisi nama, asal, status sebagai pelajar, dan ungkapan penutup.',
					'Pola はじめまして digunakan ketika pertama kali berkenalan. Nama dapat disebutkan dengan pola わたしは ... です.'
				],
				formulas: [
					'はじめまして — Hajimemashite — Salam kenal',
					'わたし — Watashi — Saya',
					'わたしは ... です — Watashi wa ... desu — Saya adalah ...',
					'がくせい — Gakusei — Pelajar',
					'こうこうせい — Koukou-sei — Siswa SMA',
					'にねんせい — Ni-nensei — Siswa kelas dua',
					'インドネシア — Indonesia — Indonesia',
					'よろしくおねがいします — Yoroshiku onegaishimasu — Senang berkenalan dengan Anda'
				],
				example: {
					question: 'Bagaimana memperkenalkan diri sebagai siswa kelas dua?',
					steps: [
						'Mulai dengan はじめまして untuk menyapa saat pertama kali bertemu.',
						'Sebutkan nama menggunakan わたしは ... です.',
						'Sebutkan status sebagai pelajar kelas dua.',
						'Akhiri dengan よろしくおねがいします.'
					],
					answer: 'はじめまして。わたしはアリです。こうこうにねんせいです。よろしくおねがいします。\nHajimemashite. Watashi wa Ari desu. Koukou ni-nensei desu. Yoroshiku onegaishimasu.\nSalam kenal. Saya Ari. Saya siswa SMA kelas dua. Senang berkenalan dengan Anda.'
				}
			},
			{
				title: 'Pengenalan Katakana',
				explanation: [
					'Katakana (カタカナ) merupakan sistem penulisan bahasa Jepang yang sering digunakan untuk kata serapan dari bahasa asing, nama asing, dan beberapa istilah khusus.',
				'Untuk materi ini, fokuslah mengenali kata serapan yang muncul dalam kosakata dan latihan, bukan menghafalkan seluruh tabel katakana.'
				],
				formulas: [
					'ギター — Gitaa — Gitar',
					'バドミントン — Badominton — Bulu tangkis',
					'ページ — Peeji — Halaman',
					'インドネシア — Indoneshia — Indonesia'
				],
				example: {
					question: 'Tulisan katakana untuk kata “gitar” adalah?',
					steps: [
						'Gitar merupakan kata serapan.',
						'Kata serapan tersebut ditulis menggunakan katakana.'
					],
					answer: 'ギター — Gitaa — Gitar.'
				}
			}
		]
	},
    	{
		key: 'chapter-2',
		lessons: [
			{
				title: 'Ungkapan Terima Kasih dan Salam',
				explanation: [
					'Dalam percakapan sehari-hari, kita perlu menggunakan ungkapan yang sesuai dengan situasi dan lawan bicara.',
					'Bentuk sopan lebih tepat digunakan kepada guru atau orang yang belum akrab. Setelah seseorang mengucapkan terima kasih, kita dapat menjawab dengan どういたしまして.'
				],
				formulas: [
					'ありがとうございます — Arigatou gozaimasu — Terima kasih',
					'どういたしまして — Dou itashimashite — Sama-sama',
					'すみません — Sumimasen — Permisi/maaf',
					'ごめんなさい — Gomennasai — Maaf',
					'おはようございます — Ohayou gozaimasu — Selamat pagi',
					'こんにちは — Konnichiwa — Selamat siang/halo',
					'こんばんは — Konbanwa — Selamat malam'
				],
				example: {
					question: 'Bagaimana menjawab ucapan ありがとうございます?',
					steps: [
						'ありがとうございます berarti terima kasih.',
						'Jawaban yang sesuai untuk membalasnya adalah どういたしまして.'
					],
					answer: 'どういたしまして — Dou itashimashite — Sama-sama.'
				}
			},
			{
				title: 'Memahami Instruksi di Kelas',
				explanation: [
					'Guru sering menggunakan ungkapan perintah atau instruksi ketika kegiatan belajar berlangsung.',
					'Pola ～てください digunakan untuk meminta seseorang melakukan sesuatu dengan sopan. Kata kerja perlu diubah ke bentuk て sebelum ditambahkan ください.'
				],
				formulas: [
					'きいてください — Kiite kudasai — Silakan dengarkan',
					'みてください — Mite kudasai — Silakan lihat',
					'よんでください — Yonde kudasai — Silakan baca',
					'かいてください — Kaite kudasai — Silakan tulis',
					'たってください — Tatte kudasai — Silakan berdiri',
					'すわってください — Suwatte kudasai — Silakan duduk',
					'５ページをひらいてください — Go-pēji o hiraite kudasai — Silakan buka halaman 5',
					'ほんをあけてください — Hon o akete kudasai — Silakan buka buku'
				],
				example: {
					question: 'Bagaimana mengatakan “Silakan buka halaman 5” dalam bahasa Jepang?',
					steps: [
						'Halaman 5 ditulis ５ページ.',
						'Partikel を menandai objek yang dikenai tindakan.',
						'ひらいてください berarti silakan buka.'
					],
					answer: '５ページをひらいてください。\nGo-pēji o hiraite kudasai.\nSilakan buka halaman 5.'
				}
			},
			{
				title: 'Meminta Izin kepada Guru',
				explanation: [
					'Untuk meminta izin kepada guru, gunakan ungkapan yang sopan. Salah satu pola yang umum adalah ～てもいいですか.',
					'Pola tersebut digunakan untuk menanyakan apakah suatu tindakan diperbolehkan. Kata kerja diubah ke bentuk て sebelum ditambahkan もいいですか.'
				],
				formulas: [
					'トイレ — Toire — Toilet',
					'いってもいいですか — Itte mo ii desu ka — Apakah boleh pergi?',
					'はい、いいですよ — Hai, ii desu yo — Ya, boleh',
					'いいえ、だめです — Iie, dame desu — Tidak, tidak boleh',
					'まど — Mado — Jendela',
					'あけてもいいですか — Akete mo ii desu ka — Apakah boleh membuka?',
					'はい、どうぞ — Hai, douzo — Ya, silakan'
				],
				example: {
					question: 'Bagaimana meminta izin kepada guru untuk pergi ke toilet?',
					steps: [
						'トイレ berarti toilet.',
						'いってもいいですか digunakan untuk meminta izin pergi.',
						'Gunakan intonasi bertanya dengan sopan.'
					],
					answer: 'トイレにいってもいいですか。\nToire ni itte mo ii desu ka.\nApakah saya boleh pergi ke toilet?'
				}
			},
			{
				title: 'Meminta Izin kepada Teman',
				explanation: [
					'Ketika berbicara dengan teman, ungkapan izin dapat dibuat lebih santai, tetapi tetap harus jelas dan sopan.',
					'Pola ～てもいい digunakan untuk menanyakan atau menyatakan bahwa suatu tindakan diperbolehkan. Dalam percakapan, jawaban dapat berupa いいよ untuk “boleh”.'
				],
				formulas: [
					'ペン — Pen — Pulpen',
					'かりてもいいですか — Karite mo ii desu ka — Apakah boleh meminjam?',
					'いいよ — Ii yo — Boleh',
					'ちょっとまって — Chotto matte — Tunggu sebentar',
					'つかってもいいですか — Tsukatte mo ii desu ka — Apakah boleh menggunakan?',
					'もちろん — Mochiron — Tentu saja'
				],
				example: {
					question: 'Bagaimana meminta izin meminjam pulpen teman?',
					steps: [
						'ペン berarti pulpen.',
						'かりて berarti meminjam dalam bentuk て.',
						'Tambahkan もいいですか untuk meminta izin.'
					],
					answer: 'ペンをかりてもいいですか。\nPen o karite mo ii desu ka.\nApakah boleh meminjam pulpen?'
				}
			},
			{
				title: 'Meminta Pengulangan dan Penjelasan',
				explanation: [
					'Jika tidak memahami ucapan orang lain, kita dapat meminta lawan bicara mengulang atau menjelaskan kembali.',
					'Gunakan ungkapan yang sopan, terutama ketika berbicara dengan guru atau orang yang belum akrab.'
				],
				formulas: [
					'もういちど — Mou ichido — Sekali lagi',
					'もういちどいってください — Mou ichido itte kudasai — Tolong katakan sekali lagi',
					'ゆっくり — Yukkuri — Dengan pelan-pelan',
					'ゆっくりはなしてください — Yukkuri hanashite kudasai — Tolong berbicara pelan-pelan',
					'わかりません — Wakarimasen — Saya tidak mengerti',
					'どういういみですか — Dou iu imi desu ka — Apa artinya?',
					'すみません — Sumimasen — Permisi/maaf'
				],
				example: {
					question: 'Bagaimana meminta guru mengulang ucapan sekali lagi?',
					steps: [
						'もういちど berarti sekali lagi.',
						'いってください berarti tolong katakan.',
						'Gabungkan keduanya untuk meminta pengulangan dengan sopan.'
					],
					answer: 'もういちどいってください。\nMou ichido itte kudasai.\nTolong katakan sekali lagi.'
				}
			}
		]
	},
	{
		key: 'chapter-3',
		lessons: [
			{
				title: 'Nama-Nama Bulan',
				explanation: [
					'Nama bulan dalam bahasa Jepang dibentuk dari angka ditambah 月 (がつ / gatsu). Sebagian besar bulan mengikuti pola tersebut.',
					'Perhatikan dua pengecualian pelafalan yang sering muncul: April dibaca しがつ (shigatsu), bukan yon-gatsu, dan September dibaca くがつ (kugatsu), bukan kyuu-gatsu.'
				],
				formulas: [
					'１月 — Ichigatsu — Januari',
					'２月 — Nigatsu — Februari',
					'３月 — Sangatsu — Maret',
					'４月 — Shigatsu — April',
					'５月 — Gogatsu — Mei',
					'６月 — Rokugatsu — Juni',
					'７月 — Shichigatsu — Juli',
					'８月 — Hachigatsu — Agustus',
					'９月 — Kugatsu — September',
					'１０月 — Juugatsu — Oktober',
					'１１月 — Juuichigatsu — November',
					'１２月 — Juunigatsu — Desember'
				],
				example: {
					question: 'Bagaimana membaca ４月 dalam bahasa Jepang?',
					steps: [
						'４ berarti empat.',
						'月 pada nama bulan dibaca gatsu.',
						'April merupakan pengecualian dan dibaca shigatsu.'
					],
					answer: '４月 — Shigatsu — April.'
				}
			},
			{
				title: 'Tanggal dalam Bahasa Jepang',
				explanation: [
					'Tanggal dalam bahasa Jepang menggunakan angka diikuti 日 (にち / nichi). Namun, tanggal 1 sampai 10 memiliki cara baca khusus yang perlu dihafalkan.',
					'Tanggal 14, 20, dan 24 juga memiliki pelafalan khusus. Untuk tanggal lainnya, umumnya angka diikuti nichi.'
				],
				formulas: [
					'１日 — Tsuitachi — Tanggal 1',
					'２日 — Futsuka — Tanggal 2',
					'３日 — Mikka — Tanggal 3',
					'４日 — Yokka — Tanggal 4',
					'５日 — Itsuka — Tanggal 5',
					'６日 — Muika — Tanggal 6',
					'７日 — Nanoka — Tanggal 7',
					'８日 — Youka — Tanggal 8',
					'９日 — Kokonoka — Tanggal 9',
					'１０日 — Tooka — Tanggal 10',
					'１４日 — Juuyokka — Tanggal 14',
					'２０日 — Hatsuka — Tanggal 20',
					'２４日 — Nijuuyokka — Tanggal 24',
					'１５日 — Juugonichi — Tanggal 15'
				],
				example: {
					question: 'Bagaimana membaca tanggal 20?',
					steps: [
						'Tanggal 20 memiliki pelafalan khusus.',
						'Jangan membaca 20日 sebagai nijuu-nichi.',
						'Gunakan bacaan hatsuka.'
					],
					answer: '２０日 — Hatsuka — Tanggal 20.'
				}
			},
			{
				title: 'Menanyakan dan Menyebutkan Ulang Tahun',
				explanation: [
					'Untuk menanyakan ulang tahun seseorang, kita dapat menggunakan pola たんじょうびはいつですか.',
					'Jawaban dapat menggunakan pola ～月～日です. Ingat bahwa nama bulan dan beberapa tanggal memiliki pelafalan khusus.'
				],
				formulas: [
					'たんじょうび — Tanjoubi — Ulang tahun',
					'いつ — Itsu — Kapan',
					'たんじょうびはいつですか — Tanjoubi wa itsu desu ka — Kapan ulang tahunmu?',
					'わたしのたんじょうび — Watashi no tanjoubi — Ulang tahun saya',
					'５月１０日 — Gogatsu tooka — 10 Mei',
					'１２月２４日 — Juunigatsu nijuuyokka — 24 Desember'
				],
				example: {
					question: 'Bagaimana menjawab pertanyaan tentang ulang tahun jika lahir pada 10 Mei?',
					steps: [
						'Bulan Mei adalah ５月 (gogatsu).',
						'Tanggal 10 adalah １０日 (tooka).',
						'Gabungkan bulan dan tanggal, lalu tambahkan です.'
					],
					answer: '５月１０日です。\nGogatsu tooka desu.\nUlang tahun saya tanggal 10 Mei.'
				}
			},
			{
				title: 'Menyampaikan Cita-Cita',
				explanation: [
					'Untuk menyampaikan cita-cita, kita dapat menggunakan kata kerja atau nama profesi yang diinginkan.',
					'Pola ～になりたいです berarti ingin menjadi .... Tambahkan nama profesi sebelum pola tersebut.'
				],
				formulas: [
					'ゆめ — Yume — Mimpi/cita-cita',
					'いしゃ — Isha — Dokter',
					'せんせい — Sensei — Guru',
					'かんごし — Kangoshi — Perawat',
					'かいしゃいん — Kaishain — Karyawan perusahaan',
					'エンジニア — Enjinia — Insinyur',
					'なりたいです — Naritai desu — Ingin menjadi',
					'わたしは いしゃ になりたいです — Watashi wa isha ni naritai desu — Saya ingin menjadi dokter'
				],
				example: {
					question: 'Bagaimana mengatakan “Saya ingin menjadi dokter”?',
					steps: [
						'いしゃ berarti dokter.',
						'になりたいです berarti ingin menjadi.',
						'Gabungkan dengan わたしは untuk menyatakan cita-cita diri sendiri.'
					],
					answer: 'わたしはいしゃになりたいです。\nWatashi wa isha ni naritai desu.\nSaya ingin menjadi dokter.'
				}
			},
			{
				title: 'Presentasi Perkenalan Singkat',
				explanation: [
					'Perkenalan singkat dapat menggabungkan nama, kelas, asal, tanggal ulang tahun, dan cita-cita.',
					'Gunakan kalimat sederhana dan susun informasi secara berurutan agar mudah dipahami pendengar.'
				],
				formulas: [
					'わたしは ... です — Watashi wa ... desu — Saya adalah ...',
					'こうこう ... ねんせいです — Koukou ... nensei desu — Saya siswa SMA kelas ...',
					'... からきました — ... kara kimashita — Saya berasal dari ...',
					'たんじょうびは ... です — Tanjoubi wa ... desu — Ulang tahun saya ...',
					'ゆめは ... になることです — Yume wa ... ni naru koto desu — Cita-cita saya adalah menjadi ...'
				],
				example: {
					question: 'Buatlah perkenalan singkat yang memuat nama, kelas, dan cita-cita.',
					steps: [
						'Mulai dengan salam perkenalan はじめまして.',
						'Sebutkan nama dan kelas.',
						'Sampaikan cita-cita menggunakan pola ～になりたいです.',
						'Akhiri dengan よろしくおねがいします.'
					],
					answer: 'はじめまして。わたしはアリです。こうこうにねんせいです。いしゃになりたいです。よろしくおねがいします。\nHajimemashite. Watashi wa Ari desu. Koukou ni-nensei desu. Isha ni naritai desu. Yoroshiku onegaishimasu.\nSalam kenal. Saya Ari. Saya siswa SMA kelas dua. Saya ingin menjadi dokter. Senang berkenalan dengan Anda.'
				}
			}
		]
	},
    	{
		key: 'chapter-4',
		lessons: [
			{
				title: 'Kosakata Anggota Keluarga',
				explanation: [
					'Untuk membicarakan keluarga, bahasa Jepang memiliki kosakata khusus. Beberapa kata digunakan ketika menyebut anggota keluarga sendiri, sedangkan bentuk lain digunakan ketika membicarakan keluarga orang lain dengan sopan.',
					'Pada tahap awal, hafalkan kosakata dasar berikut beserta cara membacanya.'
				],
				formulas: [
					'かぞく — Kazoku — Keluarga',
					'ちち — Chichi — Ayah',
					'はは — Haha — Ibu',
					'そふ — Sofu — Kakek',
					'そぼ — Sobo — Nenek',
					'あに — Ani — Kakak laki-laki',
					'あね — Ane — Kakak perempuan',
					'おとうと — Otouto — Adik laki-laki',
					'いもうと — Imouto — Adik perempuan',
					'ともだち — Tomodachi — Teman'
				],
				example: {
					question: 'Apa arti kata あに?',
					steps: [
						'Perhatikan kosakata あに.',
						'Bacanya adalah ani.',
						'Kata ini digunakan untuk menyebut kakak laki-laki sendiri.'
					],
					answer: 'あに — Ani — Kakak laki-laki.'
				}
			},
			{
				title: 'Memperkenalkan Anggota Keluarga',
				explanation: [
					'Untuk memperkenalkan anggota keluarga, gunakan pola ～は～です.',
					'Partikel の dapat digunakan untuk menunjukkan hubungan kepemilikan atau hubungan keluarga. Contohnya, わたしのはは berarti ibu saya.'
				],
				formulas: [
					'わたしのかぞく — Watashi no kazoku — Keluarga saya',
					'わたしのちち — Watashi no chichi — Ayah saya',
					'わたしのはは — Watashi no haha — Ibu saya',
					'わたしのあに — Watashi no ani — Kakak laki-laki saya',
					'わたしのあね — Watashi no ane — Kakak perempuan saya',
					'これはわたしのははです — Kore wa watashi no haha desu — Ini ibu saya',
					'かぞくは４人です — Kazoku wa yonin desu — Keluarga saya berjumlah empat orang'
				],
				example: {
					question: 'Bagaimana mengatakan “Ini ibu saya” dalam bahasa Jepang?',
					steps: [
						'これ berarti ini.',
						'わたしの berarti milik saya.',
						'はは berarti ibu.',
						'Tambahkan です sebagai bentuk kalimat sopan.'
					],
					answer: 'これはわたしのははです。\nKore wa watashi no haha desu.\nIni ibu saya.'
				}
			},
			{
				title: 'Kata Sifat dan Ciri-Ciri Orang',
				explanation: [
					'Kata sifat digunakan untuk menjelaskan karakter, keadaan, atau ciri seseorang.',
					'Kata sifat dalam bahasa Jepang dibagi menjadi dua kelompok utama, yaitu kata sifat い (i-keiyoushi) dan kata sifat な (na-keiyoushi). Perhatikan bentuk kata sifat ketika digunakan sebelum kata benda.'
				],
				formulas: [
					'やさしい — Yasashii — Baik hati',
					'おもしろい — Omoshiroi — Menarik/lucu',
					'あかるい — Akarui — Ceria',
					'しずか — Shizuka — Tenang',
					'げんき — Genki — Sehat/bersemangat',
					'きれい — Kirei — Bersih/indah',
					'まじめ — Majime — Rajin/serius',
					'しんせつ — Shinsetsu — Ramah/baik hati'
				],
				example: {
					question: 'Bagaimana mengatakan “Teman saya baik hati”?',
					steps: [
						'わたしのともだち berarti teman saya.',
						'やさしい berarti baik hati.',
						'Gunakan です untuk mengakhiri kalimat dengan sopan.'
					],
					answer: 'わたしのともだちはやさしいです。\nWatashi no tomodachi wa yasashii desu.\nTeman saya baik hati.'
				}
			},
			{
				title: 'Menanyakan Sifat Seseorang',
				explanation: [
					'Untuk menanyakan sifat atau karakter seseorang, kita dapat menggunakan pola どんなひとですか.',
					'どんな berarti seperti apa, sedangkan ひと berarti orang. Jawaban dapat menggunakan kata sifat yang sesuai.'
				],
				formulas: [
					'どんな — Donna — Seperti apa',
					'ひと — Hito — Orang',
					'どんなひとですか — Donna hito desu ka — Orang seperti apa?',
					'やさしいひとです — Yasashii hito desu — Orang yang baik hati',
					'おもしろいひとです — Omoshiroi hito desu — Orang yang menarik/lucu',
					'しずかなひとです — Shizuka na hito desu — Orang yang tenang',
					'げんきなひとです — Genki na hito desu — Orang yang bersemangat'
				],
				example: {
					question: 'Bagaimana menjawab pertanyaan どんなひとですか dengan “Orang yang baik hati”?',
					steps: [
						'やさしい berarti baik hati.',
						'ひと berarti orang.',
						'Gabungkan menjadi やさしいひと.',
						'Tambahkan です agar menjadi kalimat sopan.'
					],
					answer: 'やさしいひとです。\nYasashii hito desu.\nOrang yang baik hati.'
				}
			},
			{
				title: 'Hobi dan Hal yang Disukai',
				explanation: [
					'Untuk menyampaikan kesukaan, gunakan pola ～がすきです. Partikel が menandai hal yang disukai.',
					'Jika ingin menyampaikan ketidaksukaan, gunakan ～がすきではありません. Kosakata hobi dapat berupa kegiatan, olahraga, atau hal yang disukai.'
				],
				formulas: [
					'しゅみ — Shumi — Hobi',
					'すき — Suki — Suka',
					'すきではありません — Suki dewa arimasen — Tidak suka',
					'おんがく — Ongaku — Musik',
					'えいが — Eiga — Film',
					'どくしょ — Dokusho — Membaca buku',
					'りょうり — Ryouri — Memasak/masakan',
					'サッカー — Sakkaa — Sepak bola',
					'バドミントン — Badominton — Bulu tangkis',
					'おんがくがすきです — Ongaku ga suki desu — Saya suka musik',
					'りょうりがすきです — Ryouri ga suki desu — Saya suka memasak/masakan'
				],
				example: {
					question: 'Bagaimana mengatakan “Saya suka musik”?',
					steps: [
						'おんがく berarti musik.',
						'が digunakan untuk menandai hal yang disukai.',
						'すきです berarti suka.'
					],
					answer: 'おんがくがすきです。\nOngaku ga suki desu.\nSaya suka musik.'
				}
			},
			{
				title: 'Presentasi tentang Keluarga',
				explanation: [
					'Presentasi tentang keluarga dapat berisi jumlah anggota keluarga, hubungan keluarga, sifat, dan kegiatan yang disukai.',
					'Gunakan kosakata anggota keluarga yang tepat dan susun kalimat secara sederhana agar mudah dipahami.'
				],
				formulas: [
					'わたしのかぞく — Watashi no kazoku — Keluarga saya',
					'～人 — ～nin — Orang (untuk menghitung orang)',
					'ちち — Chichi — Ayah',
					'はは — Haha — Ibu',
					'あに — Ani — Kakak laki-laki',
					'やさしい — Yasashii — Baik hati',
					'げんき — Genki — Sehat/bersemangat'
				],
				example: {
					question: 'Buatlah presentasi singkat tentang keluarga.',
					steps: [
						'Mulai dengan わたしのかぞく untuk memperkenalkan keluarga.',
						'Sebutkan jumlah anggota keluarga.',
						'Perkenalkan beberapa anggota keluarga.',
						'Tambahkan sifat atau ciri anggota keluarga.'
					],
					answer: 'わたしのかぞくは４人です。ちちとははとあにがいます。はははやさしいです。\nWatashi no kazoku wa yonin desu. Chichi to haha to ani ga imasu. Haha wa yasashii desu.\nKeluarga saya berjumlah empat orang. Ada ayah, ibu, dan kakak laki-laki. Ibu saya baik hati.'
				}
			}
		]
	},
	{
		key: 'chapter-5',
		lessons: [
			{
				title: 'Kosakata Kemampuan dan Kegiatan',
				explanation: [
					'Untuk membicarakan kemampuan, kita perlu mengenali kosakata kegiatan atau keterampilan yang dapat dilakukan.',
					'Beberapa kegiatan menggunakan kata kerja khusus. Misalnya, memainkan alat musik gitar menggunakan kata ひく (hiku), sedangkan bermain olahraga dapat menggunakan する (suru).'
				],
				formulas: [
					'できます — Dekimasu — Bisa/dapat melakukan',
					'ひく — Hiku — Memainkan alat musik berdawai',
					'ギター — Gitaa — Gitar',
					'うた — Uta — Lagu',
					'うたう — Utau — Bernyanyi',
					'およぐ — Oyogu — Berenang',
					'おどる — Odoru — Menari',
					'りょうり — Ryouri — Memasak/masakan',
					'スポーツ — Supootsu — Olahraga',
					'バドミントン — Badominton — Bulu tangkis'
				],
				example: {
					question: 'Apa arti できます?',
					steps: [
						'できます dibaca dekimasu.',
						'Kata ini digunakan untuk menyatakan kemampuan atau sesuatu yang dapat dilakukan.'
					],
					answer: 'できます — Dekimasu — Bisa/dapat melakukan.'
				}
			},
			{
				title: 'Menyatakan Kemampuan dengan できます',
				explanation: [
					'Pola ～ができます digunakan untuk menyatakan kemampuan melakukan sesuatu.',
					'Partikel が digunakan sebelum できます untuk menandai hal atau kegiatan yang dapat dilakukan. Perhatikan bahwa pola ini berbeda dengan penggunaan kata kerja biasa.'
				],
				formulas: [
					'わたしはうたができます — Watashi wa uta ga dekimasu — Saya bisa bernyanyi',
					'わたしはりょうりができます — Watashi wa ryouri ga dekimasu — Saya bisa memasak',
					'わたしはスポーツができます — Watashi wa supootsu ga dekimasu — Saya bisa berolahraga',
					'わたしはにほんごができます — Watashi wa nihongo ga dekimasu — Saya bisa bahasa Jepang',
					'わたしはバドミントンができます — Watashi wa badominton ga dekimasu — Saya bisa bermain bulu tangkis'
				],
				example: {
					question: 'Bagaimana mengatakan “Saya bisa bahasa Jepang” menggunakan pola ができます?',
					steps: [
						'にほんご berarti bahasa Jepang.',
						'Partikel が diletakkan setelah hal yang dikuasai.',
						'Tambahkan できます untuk menyatakan kemampuan.'
					],
					answer: 'わたしはにほんごができます。\nWatashi wa nihongo ga dekimasu.\nSaya bisa bahasa Jepang.'
				}
			},
			{
				title: 'Menanyakan dan Menjawab Kemampuan',
				explanation: [
					'Untuk menanyakan kemampuan seseorang, gunakan pola ～ができますか.',
					'Jawaban positif dapat menggunakan はい、できます. Jawaban negatif dapat menggunakan いいえ、できません.'
				],
				formulas: [
					'できますか — Dekimasu ka — Apakah bisa?',
					'はい、できます — Hai, dekimasu — Ya, bisa',
					'いいえ、できません — Iie, dekimasen — Tidak, tidak bisa',
					'すこしできます — Sukoshi dekimasu — Bisa sedikit',
					'とてもじょうずです — Totemo jouzu desu — Sangat mahir',
					'じょうず — Jouzu — Mahir/pandai',
					'へた — Heta — Kurang mahir'
				],
				example: {
					question: 'Bagaimana menjawab pertanyaan バドミントンができますか jika bisa bermain bulu tangkis?',
					steps: [
						'Pertanyaan tersebut berarti “Apakah kamu bisa bermain bulu tangkis?”',
						'Jawaban positif menggunakan はい.',
						'Tambahkan できます untuk menyatakan bisa.'
					],
					answer: 'はい、できます。\nHai, dekimasu.\nYa, bisa.'
				}
			},
			{
				title: 'Meminta Bantuan dan Mengajak',
				explanation: [
					'Dalam percakapan, kita dapat meminta seseorang mengajari suatu kegiatan atau mengajak seseorang melakukan kegiatan bersama.',
					'Pola おしえてください berarti tolong ajari saya. Sementara itu, ～ませんか digunakan untuk mengajak seseorang melakukan sesuatu dengan sopan.'
				],
				formulas: [
					'おしえてください — Oshiete kudasai — Tolong ajari saya',
					'いっしょに — Issho ni — Bersama-sama',
					'しませんか — Shimasen ka — Maukah melakukan?',
					'いっしょにスポーツをしませんか — Issho ni supootsu o shimasen ka — Maukah berolahraga bersama?',
					'はい、しましょう — Hai, shimashou — Ya, ayo lakukan',
					'いいですね — Ii desu ne — Bagus juga'
				],
				example: {
					question: 'Bagaimana mengajak teman berolahraga bersama?',
					steps: [
						'いっしょに berarti bersama-sama.',
						'スポーツをする berarti melakukan olahraga.',
						'Tambahkan しませんか untuk membuat ajakan yang sopan.'
					],
					answer: 'いっしょにスポーツをしませんか。\nIssho ni supootsu o shimasen ka.\nMaukah berolahraga bersama?'
				}
			}
		]
	},
	{
		key: 'chapter-6',
		lessons: [
			{
				title: 'Kosakata Tempat di Sekolah',
				explanation: [
					'Untuk menjelaskan lokasi di lingkungan sekolah, kita perlu mengenali nama-nama ruangan dan tempat umum.',
					'Kosakata tempat dapat digunakan bersama partikel に atau は sesuai fungsi kalimat.'
				],
				formulas: [
					'がっこう — Gakkou — Sekolah',
					'きょうしつ — Kyoushitsu — Ruang kelas',
					'としょかん — Toshokan — Perpustakaan',
					'しょくどう — Shokudou — Kantin',
					'ほけんしつ — Hokenshitsu — Ruang kesehatan',
					'じむしつ — Jimushitsu — Ruang tata usaha',
					'こうてい — Koutei — Lapangan sekolah',
					'トイレ — Toire — Toilet',
					'せんせい — Sensei — Guru',
					'つくえ — Tsukue — Meja',
					'いす — Isu — Kursi'
				],
				example: {
					question: 'Apa arti としょかん?',
					steps: [
						'としょかん dibaca toshokan.',
						'Kata tersebut merupakan nama salah satu tempat di sekolah.'
					],
					answer: 'としょかん — Toshokan — Perpustakaan.'
				}
			},
			{
				title: 'Memperkenalkan Tempat',
				explanation: [
					'Untuk memperkenalkan suatu tempat, gunakan pola ～は～です.',
					'Pola ini dapat digunakan untuk menjelaskan nama tempat atau fungsi suatu ruangan.'
				],
				formulas: [
					'ここ — Koko — Di sini',
					'そこ — Soko — Di situ',
					'あそこ — Asoko — Di sana',
					'ここはきょうしつです — Koko wa kyoushitsu desu — Di sini adalah ruang kelas',
					'そこはとしょかんです — Soko wa toshokan desu — Di situ adalah perpustakaan',
					'あそこはしょくどうです — Asoko wa shokudou desu — Di sana adalah kantin'
				],
				example: {
					question: 'Bagaimana mengatakan “Di sini adalah ruang kelas”?',
					steps: [
						'ここ berarti di sini.',
						'は menandai topik pembicaraan.',
						'きょうしつ berarti ruang kelas.',
						'です mengakhiri kalimat sopan.'
					],
					answer: 'ここはきょうしつです。\nKoko wa kyoushitsu desu.\nDi sini adalah ruang kelas.'
				}
			},
			{
				title: 'Menanyakan Letak Tempat',
				explanation: [
					'Untuk menanyakan lokasi suatu tempat, gunakan pola ～はどこですか.',
					'どこ berarti di mana. Jawaban dapat menggunakan kata penunjuk tempat seperti ここ, そこ, atau あそこ.'
				],
				formulas: [
					'どこ — Doko — Di mana',
					'としょかんはどこですか — Toshokan wa doko desu ka — Di mana perpustakaan?',
					'ここです — Koko desu — Di sini',
					'そこです — Soko desu — Di situ',
					'あそこです — Asoko desu — Di sana',
					'トイレはどこですか — Toire wa doko desu ka — Di mana toilet?',
					'しょくどうはどこですか — Shokudou wa doko desu ka — Di mana kantin?'
				],
				example: {
					question: 'Bagaimana menanyakan letak perpustakaan?',
					steps: [
						'としょかん berarti perpustakaan.',
						'どこ berarti di mana.',
						'Gunakan pola としょかんはどこですか.'
					],
					answer: 'としょかんはどこですか。\nToshokan wa doko desu ka.\nDi mana perpustakaan?'
				}
			},
			{
				title: 'Menyebutkan Lantai Gedung',
				explanation: [
					'Untuk menyebutkan lantai gedung, bahasa Jepang menggunakan kata 階 (かい / kai). Angka tertentu memiliki perubahan pelafalan.',
					'Perhatikan bacaan lantai pertama yaitu いっかい (ikkai), lantai kedua にかい (nikai), dan lantai ketiga さんがい (sangai).'
				],
				formulas: [
					'１階 — Ikkai — Lantai 1',
					'２階 — Nikai — Lantai 2',
					'３階 — Sangai — Lantai 3',
					'４階 — Yonkai — Lantai 4',
					'５階 — Gokai — Lantai 5',
					'６階 — Rokkai — Lantai 6',
					'７階 — Nanakai — Lantai 7',
					'８階 — Hakkai — Lantai 8',
					'９階 — Kyuukai — Lantai 9',
					'１０階 — Jukkai — Lantai 10'
				],
				example: {
					question: 'Bagaimana membaca ３階?',
					steps: [
						'３ berarti tiga.',
						'階 digunakan untuk menyebut lantai.',
						'Untuk lantai ketiga, pelafalannya berubah menjadi sangai.'
					],
					answer: '３階 — Sangai — Lantai 3.'
				}
			},
			{
				title: 'Kata Penunjuk Tempat',
				explanation: [
					'Kata penunjuk tempat digunakan untuk menjelaskan posisi sesuatu berdasarkan jarak dari pembicara dan lawan bicara.',
					'ここ berarti tempat dekat pembicara, そこ berarti tempat dekat lawan bicara, dan あそこ berarti tempat yang jauh dari keduanya.'
				],
				formulas: [
					'ここ — Koko — Di sini',
					'そこ — Soko — Di situ',
					'あそこ — Asoko — Di sana',
					'どこ — Doko — Di mana',
					'こちら — Kochira — Sebelah sini/arah sini (lebih sopan)',
					'そちら — Sochira — Sebelah situ/arah situ (lebih sopan)',
					'あちら — Achira — Sebelah sana/arah sana (lebih sopan)'
				],
				example: {
					question: 'Apa perbedaan ここ dan あそこ?',
					steps: [
						'ここ digunakan untuk tempat yang dekat dengan pembicara.',
						'あそこ digunakan untuk tempat yang jauh dari pembicara dan lawan bicara.'
					],
					answer: 'ここ — Koko — Di sini; あそこ — Asoko — Di sana.'
				}
			},
			{
				title: 'Menjelaskan Kebersihan Sekolah',
				explanation: [
					'Untuk menjelaskan keadaan ruangan atau lingkungan sekolah, kita dapat menggunakan kata sifat.',
					'きれい berarti bersih atau indah, bergantung pada konteks. Ketika digunakan untuk ruang kelas, maknanya biasanya bersih atau rapi.',
					'Kata sifat きれい termasuk kelompok kata sifat な. Ketika digunakan sebelum kata benda, bentuknya menjadi きれいな.'
				],
				formulas: [
					'きれい — Kirei — Bersih/indah',
					'きたない — Kitanai — Kotor',
					'あたらしい — Atarashii — Baru',
					'ふるい — Furui — Lama/tua',
					'おおきい — Ookii — Besar',
					'ちいさい — Chiisai — Kecil',
					'とても — Totemo — Sangat',
					'きょうしつはとてもきれいです — Kyoushitsu wa totemo kirei desu — Ruang kelas sangat bersih/rapi'
				],
				example: {
					question: 'Bagaimana mengatakan “Ruang kelas sangat bersih”?',
					steps: [
						'きょうしつ berarti ruang kelas.',
						'とても berarti sangat.',
						'きれいです berarti bersih dalam bentuk sopan.',
						'Gabungkan menjadi satu kalimat.'
					],
					answer: 'きょうしつはとてもきれいです。\nKyoushitsu wa totemo kirei desu.\nRuang kelas sangat bersih/rapi.'
				}
			}
		]
	}
];