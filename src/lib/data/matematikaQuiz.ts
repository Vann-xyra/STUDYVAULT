
export type QuizOption = {
	key: 'A' | 'B' | 'C' | 'D' | 'E';
	text: string;
	explanation: string;
};

export type MathQuizQuestion = {
	id: number;
	topic: 'arithmetic' | 'geometric' | 'interest' | 'functions';
	topicLabel: string;
	question: string;
	options: QuizOption[];
	correctAnswer: QuizOption['key'];
	solution: string[];
	conclusion: string;
};

export const mathematicsQuiz: MathQuizQuestion[] = [
	// =====================================================
	// A. BARISAN DAN DERET ARITMATIKA
	// =====================================================
	{
		id: 1,
		topic: 'arithmetic',
		topicLabel: 'Barisan dan Deret Aritmatika',
		question:
			'Diketahui barisan aritmatika 7, 12, 17, 22, .... Nilai suku ke-15 dari barisan tersebut adalah ....',
		options: [
			{
				key: 'A',
				text: '72',
				explanation:
					'Belum tepat. Nilai 72 diperoleh jika pangkat n dikurangi secara keliru. Suku ke-15 menggunakan 15 − 1 = 14.',
			},
			{
				key: 'B',
				text: '77',
				explanation:
					'Benar. Suku ke-15 adalah 7 + (15 − 1) × 5 = 77.',
			},
			{
				key: 'C',
				text: '82',
				explanation:
					'Belum tepat. Nilai ini terlalu besar karena penambahan bedanya dilakukan satu kali terlalu banyak.',
			},
			{
				key: 'D',
				text: '87',
				explanation:
					'Belum tepat. Nilai ini bukan hasil dari 14 kali penambahan beda 5 terhadap suku pertama.',
			},
			{
				key: 'E',
				text: '92',
				explanation:
					'Belum tepat. Perhitungan ini menghasilkan suku yang lebih tinggi daripada suku ke-15.',
			},
		],
		correctAnswer: 'B',
		solution: [
			'Gunakan rumus suku ke-n barisan aritmatika: Uₙ = a + (n − 1)b.',
			'Diketahui a = 7, b = 12 − 7 = 5, dan n = 15.',
			'U₁₅ = 7 + (15 − 1) × 5.',
			'U₁₅ = 7 + 14 × 5.',
			'U₁₅ = 7 + 70.',
			'U₁₅ = 77.',
		],
		conclusion: 'Jadi, suku ke-15 adalah 77.',
	},
	{
		id: 2,
		topic: 'arithmetic',
		topicLabel: 'Barisan dan Deret Aritmatika',
		question:
			'Diketahui barisan aritmatika 8, 13, 18, 23, ..., 98. Banyaknya suku pada barisan tersebut adalah ....',
		options: [
			{
				key: 'A',
				text: '17',
				explanation:
					'Belum tepat. Jumlah suku menjadi 17 jika nilai suku terakhir atau beda dimasukkan secara keliru.',
			},
			{
				key: 'B',
				text: '18',
				explanation:
					'Belum tepat. Hasil perhitungan banyak suku adalah 19, bukan 18.',
			},
			{
				key: 'C',
				text: '19',
				explanation:
					'Benar. Dari 98 = 8 + (n − 1)5 diperoleh n = 19.',
			},
			{
				key: 'D',
				text: '20',
				explanation:
					'Belum tepat. Nilai ini muncul jika hasil pembagian 90 ÷ 5 ditambah 2, padahal harus ditambah 1.',
			},
			{
				key: 'E',
				text: '21',
				explanation:
					'Belum tepat. Jumlah suku terlalu banyak karena beda atau suku terakhir tidak dimasukkan dengan benar.',
			},
		],
		correctAnswer: 'C',
		solution: [
			'Gunakan rumus Uₙ = a + (n − 1)b.',
			'Diketahui a = 8, b = 13 − 8 = 5, dan Uₙ = 98.',
			'98 = 8 + (n − 1)5.',
			'98 − 8 = 5(n − 1).',
			'90 = 5(n − 1).',
			'90 ÷ 5 = n − 1.',
			'18 = n − 1.',
			'n = 19.',
		],
		conclusion: 'Jadi, banyaknya suku adalah 19.',
	},
	{
		id: 3,
		topic: 'arithmetic',
		topicLabel: 'Barisan dan Deret Aritmatika',
		question:
			'Pada suatu barisan aritmatika diketahui suku ke-4 adalah 22 dan suku ke-10 adalah 58. Beda barisan tersebut adalah ....',
		options: [
			{
				key: 'A',
				text: '4',
				explanation:
					'Belum tepat. Nilai 4 tidak sesuai dengan selisih kedua suku yang dibagi selisih nomor sukunya.',
			},
			{
				key: 'B',
				text: '5',
				explanation: 'Belum tepat. Beda yang benar adalah 6.',
			},
			{
				key: 'C',
				text: '6',
				explanation:
					'Benar. Beda = (58 − 22) ÷ (10 − 4) = 6.',
			},
			{
				key: 'D',
				text: '7',
				explanation:
					'Belum tepat. Selisih kedua suku adalah 36, tetapi harus dibagi 6 tingkat perbedaan nomor suku.',
			},
			{
				key: 'E',
				text: '8',
				explanation:
					'Belum tepat. Nilai ini lebih besar daripada beda yang diperoleh dari kedua suku yang diketahui.',
			},
		],
		correctAnswer: 'C',
		solution: [
			'Gunakan rumus Uₙ = a + (n − 1)b.',
			'U₄ = a + 3b = 22 ... (1).',
			'U₁₀ = a + 9b = 58 ... (2).',
			'Kurangkan persamaan (2) dengan persamaan (1).',
			'a + 9b = 58.',
			'a + 3b = 22.',
			'---------------- −',
			'6b = 36.',
			'b = 36 ÷ 6.',
			'b = 6.',
		],
		conclusion:
			'Jadi, beda barisan aritmatika tersebut adalah 6.',
	},
	{
		id: 4,
		topic: 'arithmetic',
		topicLabel: 'Barisan dan Deret Aritmatika',
		question:
			'Seorang siswa menabung setiap bulan dengan pola barisan aritmatika. Pada bulan ke-2 tabungannya bertambah Rp30.000,00 dan pada bulan ke-6 bertambah Rp50.000,00. Besar pertambahan tabungan pada bulan ke-10 adalah ....',
		options: [
			{
				key: 'A',
				text: 'Rp60.000,00',
				explanation:
					'Belum tepat. Nilai ini belum memperhitungkan empat kenaikan beda dari bulan ke-6 ke bulan ke-10.',
			},
			{
				key: 'B',
				text: 'Rp65.000,00',
				explanation:
					'Belum tepat. Nilai ini bukan hasil penambahan empat kali beda sebesar Rp5.000,00.',
			},
			{
				key: 'C',
				text: 'Rp70.000,00',
				explanation:
					'Benar. Beda Rp5.000,00 dan suku ke-10 adalah Rp70.000,00.',
			},
			{
				key: 'D',
				text: 'Rp75.000,00',
				explanation:
					'Belum tepat. Penambahan bedanya dilakukan satu kali terlalu banyak.',
			},
			{
				key: 'E',
				text: 'Rp80.000,00',
				explanation:
					'Belum tepat. Nilai ini melebihi hasil pola kenaikan tabungan yang diketahui.',
			},
		],
		correctAnswer: 'C',
		solution: [
			'Gunakan rumus Uₙ = a + (n − 1)b.',
			'Diketahui U₂ = 30.000 dan U₆ = 50.000.',
			'U₂ = a + b = 30.000 ... (1).',
			'U₆ = a + 5b = 50.000 ... (2).',
			'Kurangkan persamaan (2) dengan persamaan (1).',
			'4b = 20.000.',
			'b = 20.000 ÷ 4 = 5.000.',
			'Substitusikan b = 5.000 ke persamaan (1).',
			'a + 5.000 = 30.000.',
			'a = 25.000.',
			'U₁₀ = 25.000 + (10 − 1) × 5.000.',
			'U₁₀ = 25.000 + 45.000.',
			'U₁₀ = 70.000.',
		],
		conclusion:
			'Jadi, pertambahan tabungan pada bulan ke-10 adalah Rp70.000,00.',
	},
	{
		id: 5,
		topic: 'arithmetic',
		topicLabel: 'Barisan dan Deret Aritmatika',
		question:
			'Diketahui rumus jumlah n suku pertama suatu deret aritmatika adalah Sₙ = 3n² + 2n. Nilai suku ke-8 dari deret tersebut adalah ....',
		options: [
			{
				key: 'A',
				text: '39',
				explanation:
					'Belum tepat. Nilai ini bukan selisih antara jumlah 8 suku dan jumlah 7 suku pertama.',
			},
			{
				key: 'B',
				text: '43',
				explanation:
					'Belum tepat. Perhitungan S₈ − S₇ harus menghasilkan 47.',
			},
			{
				key: 'C',
				text: '47',
				explanation:
					'Benar. Suku ke-8 diperoleh dari S₈ − S₇ = 208 − 161 = 47.',
			},
			{
				key: 'D',
				text: '51',
				explanation:
					'Belum tepat. Nilai ini tidak sesuai dengan selisih dua jumlah berurutan.',
			},
			{
				key: 'E',
				text: '55',
				explanation:
					'Belum tepat. Hasil pengurangan jumlah deret sebelumnya bukan 55.',
			},
		],
		correctAnswer: 'C',
		solution: [
			'Gunakan hubungan suku ke-n dengan jumlah deret: Uₙ = Sₙ − Sₙ₋₁.',
			'Diketahui Sₙ = 3n² + 2n.',
			'Hitung S₈ = 3(8)² + 2(8).',
			'S₈ = 3(64) + 16 = 208.',
			'Hitung S₇ = 3(7)² + 2(7).',
			'S₇ = 3(49) + 14 = 161.',
			'U₈ = S₈ − S₇.',
			'U₈ = 208 − 161 = 47.',
		],
		conclusion: 'Jadi, nilai suku ke-8 adalah 47.',
	},
	{
		id: 6,
		topic: 'arithmetic',
		topicLabel: 'Barisan dan Deret Aritmatika',
		question:
			'Jumlah 12 suku pertama dari deret aritmatika 5 + 8 + 11 + 14 + ... adalah ....',
		options: [
			{
				key: 'A',
				text: '222',
				explanation:
					'Belum tepat. Nilai ini lebih kecil dari jumlah 12 suku pertama yang benar.',
			},
			{
				key: 'B',
				text: '240',
				explanation:
					'Belum tepat. Nilai ini tidak sesuai dengan rumus jumlah deret aritmatika.',
			},
			{
				key: 'C',
				text: '246',
				explanation:
					'Belum tepat. Perhitungan suku terakhir atau jumlah suku masih kurang tepat.',
			},
			{
				key: 'D',
				text: '258',
				explanation:
					'Benar. S₁₂ = 12/2 × (5 + 38) = 258.',
			},
			{
				key: 'E',
				text: '264',
				explanation:
					'Belum tepat. Nilai ini terlalu besar untuk jumlah 12 suku dengan suku pertama 5 dan beda 3.',
			},
		],
		correctAnswer: 'D',
		solution: [
			'Gunakan rumus jumlah n suku pertama: Sₙ = n/2 × (2a + (n − 1)b).',
			'Diketahui a = 5, b = 8 − 5 = 3, dan n = 12.',
			'S₁₂ = 12/2 × (2(5) + (12 − 1)3).',
			'S₁₂ = 6 × (10 + 33).',
			'S₁₂ = 6 × 43.',
			'S₁₂ = 258.',
		],
		conclusion: 'Jadi, jumlah 12 suku pertama adalah 258.',
	},

	// =====================================================
	// B. BARISAN DAN DERET GEOMETRI
	// =====================================================
	{
		id: 7,
		topic: 'geometric',
		topicLabel: 'Barisan dan Deret Geometri',
		question:
			'Diketahui barisan geometri 8, 32, 128, 512, .... Rasio (r) dari barisan tersebut adalah ....',
		options: [
			{
				key: 'A',
				text: '2',
				explanation:
					'Belum tepat. Setiap suku bukan diperoleh dengan mengalikan 2.',
			},
			{
				key: 'B',
				text: '3',
				explanation:
					'Belum tepat. Perbandingan dua suku berurutan adalah 4.',
			},
			{
				key: 'C',
				text: '4',
				explanation: 'Benar. Rasio = 32 ÷ 8 = 4.',
			},
			{
				key: 'D',
				text: '5',
				explanation:
					'Belum tepat. Mengalikan 8 dengan 5 tidak menghasilkan suku berikutnya, yaitu 32.',
			},
			{
				key: 'E',
				text: '6',
				explanation:
					'Belum tepat. Nilai ini tidak sesuai dengan perbandingan suku berurutan.',
			},
		],
		correctAnswer: 'C',
		solution: [
			'Gunakan rumus rasio barisan geometri: r = U₂ ÷ U₁.',
			'Diketahui U₁ = 8 dan U₂ = 32.',
			'r = 32 ÷ 8.',
			'r = 4.',
		],
		conclusion: 'Jadi, rasio barisan geometri tersebut adalah 4.',
	},
	{
		id: 8,
		topic: 'geometric',
		topicLabel: 'Barisan dan Deret Geometri',
		question:
			'Pada suatu barisan geometri diketahui suku ke-2 adalah 12 dan suku ke-5 adalah 324. Rumus suku ke-n dari barisan tersebut adalah ....',
		options: [
			{
				key: 'A',
				text: 'Uₙ = 4 × 2ⁿ⁻¹',
				explanation:
					'Belum tepat. Rasio 2 tidak menghasilkan U₅ = 324.',
			},
			{
				key: 'B',
				text: 'Uₙ = 4 × 3ⁿ⁻¹',
				explanation:
					'Benar. Suku pertama 4 dan rasio 3 memenuhi U₂ = 12 serta U₅ = 324.',
			},
			{
				key: 'C',
				text: 'Uₙ = 3 × 4ⁿ⁻¹',
				explanation:
					'Belum tepat. Rumus ini menghasilkan suku kedua 12, tetapi suku kelimanya bukan 324.',
			},
			{
				key: 'D',
				text: 'Uₙ = 12 × 3ⁿ⁻¹',
				explanation:
					'Belum tepat. Rumus ini menjadikan 12 sebagai suku pertama, padahal 12 adalah suku kedua.',
			},
			{
				key: 'E',
				text: 'Uₙ = 4 × 3ⁿ',
				explanation:
					'Belum tepat. Pangkatnya bergeser satu tingkat sehingga suku pertama bukan 4.',
			},
		],
		correctAnswer: 'B',
		solution: [
			'Gunakan rumus Uₙ = a × rⁿ⁻¹.',
			'Masukkan U₂ = 12: 12 = a × r²⁻¹.',
			'Sederhanakan: a × r = 12 ... (1).',
			'Masukkan U₅ = 324: 324 = a × r⁵⁻¹.',
			'Sederhanakan: a × r⁴ = 324 ... (2).',
			'Bagi persamaan (2) dengan persamaan (1).',
			'(a × r⁴) ÷ (a × r) = 324 ÷ 12.',
			'r³ = 27.',
			'r = ∛27 = 3.',
			'Substitusikan r = 3 ke persamaan (1).',
			'a × 3 = 12.',
			'a = 12 ÷ 3 = 4.',
			'Masukkan a = 4 dan r = 3 ke rumus Uₙ = a × rⁿ⁻¹.',
			'Uₙ = 4 × 3ⁿ⁻¹.',
		],
		conclusion: 'Jadi, rumus suku ke-n adalah Uₙ = 4 × 3ⁿ⁻¹.',
	},
	{
		id: 9,
		topic: 'geometric',
		topicLabel: 'Barisan dan Deret Geometri',
		question:
			'Diketahui barisan geometri dengan U₃ = 36 dan U₆ = 972. Nilai suku pertama (a) barisan tersebut adalah ....',
		options: [
			{
				key: 'A',
				text: '2',
				explanation:
					'Belum tepat. Jika suku pertama 2 dan rasionya 3, U₃ hanya 18.',
			},
			{
				key: 'B',
				text: '3',
				explanation:
					'Belum tepat. Nilai ini tidak memenuhi U₃ = 36 dan U₆ = 972 secara bersamaan.',
			},
			{
				key: 'C',
				text: '4',
				explanation:
					'Benar. Dari r = 3 dan U₃ = 36 diperoleh a = 4.',
			},
			{
				key: 'D',
				text: '6',
				explanation:
					'Belum tepat. Nilai ini bukan suku pertama setelah rasio ditentukan.',
			},
			{
				key: 'E',
				text: '9',
				explanation:
					'Belum tepat. Nilai ini terlalu besar dan tidak memenuhi persamaan U₃ = 36.',
			},
		],
		correctAnswer: 'C',
		solution: [
			'Gunakan rumus Uₙ = a × rⁿ⁻¹.',
			'U₃ = a × r² = 36 ... (1).',
			'U₆ = a × r⁵ = 972 ... (2).',
			'Bagi persamaan (2) dengan persamaan (1).',
			'r³ = 972 ÷ 36.',
			'r³ = 27.',
			'r = 3.',
			'Substitusikan r = 3 ke persamaan (1).',
			'a × 3² = 36.',
			'9a = 36.',
			'a = 36 ÷ 9 = 4.',
		],
		conclusion: 'Jadi, suku pertama barisan tersebut adalah 4.',
	},
	{
		id: 10,
		topic: 'geometric',
		topicLabel: 'Barisan dan Deret Geometri',
		question:
			'Sebuah koloni bakteri membelah diri mengikuti pola barisan geometri. Pada pengamatan jam ke-2 jumlah bakteri tercatat 150 sel dan pada jam ke-4 tercatat 1.350 sel. Jumlah awal bakteri pada awal pengamatan adalah ....',
		options: [
			{
				key: 'A',
				text: '25 sel',
				explanation:
					'Belum tepat. Nilai ini tidak memenuhi jumlah 150 sel pada jam ke-2 jika rasio yang diperoleh adalah 3.',
			},
			{
				key: 'B',
				text: '40 sel',
				explanation:
					'Belum tepat. Nilai ini tidak sesuai dengan U₂ = 150 dan rasio 3.',
			},
			{
				key: 'C',
				text: '50 sel',
				explanation:
					'Benar. Dari U₂ = a × 3 = 150 diperoleh a = 50.',
			},
			{
				key: 'D',
				text: '75 sel',
				explanation:
					'Belum tepat. Nilai ini akan menghasilkan U₂ = 225, bukan 150.',
			},
			{
				key: 'E',
				text: '100 sel',
				explanation:
					'Belum tepat. Nilai ini tidak memenuhi jumlah bakteri pada jam ke-2.',
			},
		],
		correctAnswer: 'C',
		solution: [
			'Gunakan rumus Uₙ = a × rⁿ⁻¹.',
			'U₂ = a × r = 150 ... (1).',
			'U₄ = a × r³ = 1.350 ... (2).',
			'Bagi persamaan (2) dengan persamaan (1).',
			'r² = 1.350 ÷ 150.',
			'r² = 9.',
			'r = 3.',
			'Substitusikan r = 3 ke persamaan (1).',
			'a × 3 = 150.',
			'a = 150 ÷ 3 = 50.',
		],
		conclusion: 'Jadi, jumlah awal bakteri adalah 50 sel.',
	},
	{
		id: 11,
		topic: 'geometric',
		topicLabel: 'Barisan dan Deret Geometri',
		question:
			'Diketahui deret geometri 5 + 10 + 20 + 40 + .... Nilai suku ke-7 dari deret tersebut adalah ....',
		options: [
			{
				key: 'A',
				text: '160',
				explanation:
					'Belum tepat. Nilai 160 adalah suku ke-6, bukan suku ke-7.',
			},
			{
				key: 'B',
				text: '240',
				explanation:
					'Belum tepat. Nilai ini bukan hasil perkalian suku pertama dengan rasio berpangkat enam.',
			},
			{
				key: 'C',
				text: '280',
				explanation:
					'Belum tepat. Barisan geometri menggunakan perkalian dengan rasio tetap, bukan penambahan tetap.',
			},
			{
				key: 'D',
				text: '320',
				explanation: 'Benar. U₇ = 5 × 2⁶ = 320.',
			},
			{
				key: 'E',
				text: '640',
				explanation:
					'Belum tepat. Nilai ini adalah suku ke-8, bukan suku ke-7.',
			},
		],
		correctAnswer: 'D',
		solution: [
			'Gunakan rumus Uₙ = a × rⁿ⁻¹.',
			'Diketahui a = 5, r = 10 ÷ 5 = 2, dan n = 7.',
			'U₇ = 5 × 2⁷⁻¹.',
			'U₇ = 5 × 2⁶.',
			'U₇ = 5 × 64.',
			'U₇ = 320.',
		],
		conclusion: 'Jadi, nilai suku ke-7 adalah 320.',
	},
	{
		id: 12,
		topic: 'geometric',
		topicLabel: 'Barisan dan Deret Geometri',
		question:
			'Jumlah deret geometri tak hingga dari barisan bilangan 40, 20, 10, 5, .... adalah ....',
		options: [
			{
				key: 'A',
				text: '60',
				explanation:
					'Belum tepat. Nilai ini hanya menjumlahkan sebagian suku, bukan jumlah seluruh deret tak hingga.',
			},
			{
				key: 'B',
				text: '70',
				explanation:
					'Belum tepat. Jumlah deret tak hingga dihitung menggunakan rumus a ÷ (1 − r).',
			},
			{
				key: 'C',
				text: '80',
				explanation:
					'Benar. S∞ = 40 ÷ (1 − 1/2) = 80.',
			},
			{
				key: 'D',
				text: '90',
				explanation:
					'Belum tepat. Hasil ini lebih besar daripada jumlah deret tak hingga yang sebenarnya.',
			},
			{
				key: 'E',
				text: '100',
				explanation:
					'Belum tepat. Nilai ini tidak sesuai dengan rumus jumlah deret geometri tak hingga.',
			},
		],
		correctAnswer: 'C',
		solution: [
			'Gunakan rumus deret geometri tak hingga: S∞ = a ÷ (1 − r).',
			'Diketahui a = 40 dan r = 20 ÷ 40 = 1/2.',
			'Karena 0 < r < 1, deret memiliki jumlah tak hingga.',
			'S∞ = 40 ÷ (1 − 1/2).',
			'S∞ = 40 ÷ 1/2.',
			'S∞ = 80.',
		],
		conclusion: 'Jadi, jumlah deret geometri tak hingga adalah 80.',
	},
	{
		id: 13,
		topic: 'geometric',
		topicLabel: 'Barisan dan Deret Geometri',
		question:
			'Jumlah suatu deret geometri tak hingga adalah 45. Jika rasio deret tersebut adalah 1/5, maka suku pertamanya adalah ....',
		options: [
			{
				key: 'A',
				text: '9',
				explanation:
					'Belum tepat. Nilai ini diperoleh dari 45 × 1/5, bukan dengan mengubah rumus jumlah deret.',
			},
			{
				key: 'B',
				text: '18',
				explanation:
					'Belum tepat. Nilai ini tidak memenuhi S∞ = a ÷ (1 − r).',
			},
			{
				key: 'C',
				text: '27',
				explanation:
					'Belum tepat. Substitusi nilai 1/5 menghasilkan faktor 4/5, bukan 3/5.',
			},
			{
				key: 'D',
				text: '36',
				explanation:
					'Benar. a = 45 × (1 − 1/5) = 36.',
			},
			{
				key: 'E',
				text: '40',
				explanation:
					'Belum tepat. Nilai ini tidak menghasilkan jumlah deret tak hingga sebesar 45.',
			},
		],
		correctAnswer: 'D',
		solution: [
			'Gunakan rumus S∞ = a ÷ (1 − r).',
			'Diketahui S∞ = 45 dan r = 1/5.',
			'45 = a ÷ (1 − 1/5).',
			'45 = a ÷ 4/5.',
			'a = 45 × 4/5.',
			'a = 36.',
		],
		conclusion: 'Jadi, suku pertama deret tersebut adalah 36.',
	},

	// =====================================================
	// C. BUNGA DAN ANUITAS
	// =====================================================
	{
		id: 14,
		topic: 'interest',
		topicLabel: 'Bunga dan Anuitas',
		question:
			'Budi menabung di bank sebesar Rp5.000.000,00 dengan bunga tunggal 8% per tahun. Besar tabungan akhir Budi setelah 9 bulan adalah ....',
		options: [
			{
				key: 'A',
				text: 'Rp5.200.000,00',
				explanation:
					'Belum tepat. Bunga yang dihitung masih kurang dari bunga untuk 9 bulan.',
			},
			{
				key: 'B',
				text: 'Rp5.250.000,00',
				explanation:
					'Belum tepat. Perhitungan waktu harus menggunakan 9/12 tahun.',
			},
			{
				key: 'C',
				text: 'Rp5.300.000,00',
				explanation:
					'Benar. Bunga sebesar Rp300.000,00 sehingga tabungan akhir Rp5.300.000,00.',
			},
			{
				key: 'D',
				text: 'Rp5.350.000,00',
				explanation:
					'Belum tepat. Bunga yang digunakan terlalu besar untuk 9 bulan dengan suku bunga 8% per tahun.',
			},
			{
				key: 'E',
				text: 'Rp5.400.000,00',
				explanation:
					'Belum tepat. Nilai ini setara dengan bunga yang lebih besar daripada 8% untuk 9 bulan.',
			},
		],
		correctAnswer: 'C',
		solution: [
			'Gunakan rumus bunga tunggal: I = M × (p/100) × t.',
			'Diketahui M = Rp5.000.000,00, p = 8%, dan t = 9/12 tahun.',
			'I = 5.000.000 × (8/100) × (9/12).',
			'I = 5.000.000 × 0,08 × 0,75.',
			'I = Rp300.000,00.',
			'Tabungan akhir = modal + bunga.',
			'Tabungan akhir = Rp5.000.000,00 + Rp300.000,00.',
			'Tabungan akhir = Rp5.300.000,00.',
		],
		conclusion: 'Jadi, tabungan akhir Budi adalah Rp5.300.000,00.',
	},
	{
		id: 15,
		topic: 'interest',
		topicLabel: 'Bunga dan Anuitas',
		question:
			'Siti menabung sebesar Rp3.000.000,00 di koperasi dengan bunga tunggal 10% per tahun. Jika uang Siti menjadi Rp3.450.000,00, lama Siti menabung adalah ....',
		options: [
			{
				key: 'A',
				text: '12 bulan',
				explanation:
					'Belum tepat. Dalam 12 bulan, bunga yang diperoleh hanya Rp300.000,00.',
			},
			{
				key: 'B',
				text: '15 bulan',
				explanation:
					'Belum tepat. Waktu ini menghasilkan bunga Rp375.000,00, bukan Rp450.000,00.',
			},
			{
				key: 'C',
				text: '18 bulan',
				explanation:
					'Benar. Bunga Rp450.000,00 dengan bunga Rp300.000,00 per tahun memerlukan 1,5 tahun.',
			},
			{
				key: 'D',
				text: '20 bulan',
				explanation:
					'Belum tepat. Waktu ini terlalu lama untuk menghasilkan bunga Rp450.000,00.',
			},
			{
				key: 'E',
				text: '24 bulan',
				explanation:
					'Belum tepat. Dalam dua tahun, bunga tunggalnya akan mencapai Rp600.000,00.',
			},
		],
		correctAnswer: 'C',
		solution: [
			'Gunakan rumus bunga tunggal: I = M × (p/100) × t.',
			'Hitung bunga: I = tabungan akhir − modal.',
			'I = Rp3.450.000,00 − Rp3.000.000,00.',
			'I = Rp450.000,00.',
			'Substitusikan nilai ke rumus.',
			'450.000 = 3.000.000 × (10/100) × t.',
			'450.000 = 300.000 × t.',
			't = 450.000 ÷ 300.000.',
			't = 1,5 tahun.',
			'1,5 × 12 = 18 bulan.',
		],
		conclusion: 'Jadi, lama Siti menabung adalah 18 bulan.',
	},
	{
		id: 16,
		topic: 'interest',
		topicLabel: 'Bunga dan Anuitas',
		question:
			'Modal sebesar Rp2.000.000,00 disimpan dengan bunga majemuk 5% per tahun. Besar modal akhir setelah 3 tahun adalah ....',
		options: [
			{
				key: 'A',
				text: 'Rp2.200.000,00',
				explanation:
					'Belum tepat. Nilai ini hanya mendekati perhitungan bunga sederhana dan tidak memperhitungkan bunga berbunga.',
			},
			{
				key: 'B',
				text: 'Rp2.300.000,00',
				explanation:
					'Belum tepat. Bunga majemuk dihitung dengan mengalikan modal dengan (1 + i) sebanyak 3 kali.',
			},
			{
				key: 'C',
				text: 'Rp2.315.250,00',
				explanation:
					'Benar. Rp2.000.000 × (1,05)³ = Rp2.315.250,00.',
			},
			{
				key: 'D',
				text: 'Rp2.320.000,00',
				explanation:
					'Belum tepat. Nilai ini bukan hasil perpangkatan faktor bunga 1,05 selama 3 tahun.',
			},
			{
				key: 'E',
				text: 'Rp2.350.000,00',
				explanation:
					'Belum tepat. Hasilnya terlalu besar untuk modal dan suku bunga yang diberikan.',
			},
		],
		correctAnswer: 'C',
		solution: [
			'Gunakan rumus bunga majemuk: Mₙ = M₀ × (1 + i)ⁿ.',
			'Diketahui M₀ = Rp2.000.000,00, i = 5/100 = 0,05, dan n = 3.',
			'M₃ = 2.000.000 × (1 + 0,05)³.',
			'M₃ = 2.000.000 × (1,05)³.',
			'M₃ = 2.000.000 × 1,157625.',
			'M₃ = Rp2.315.250,00.',
		],
		conclusion: 'Jadi, modal akhir setelah 3 tahun adalah Rp2.315.250,00.',
	},
	{
		id: 17,
		topic: 'interest',
		topicLabel: 'Bunga dan Anuitas',
		question:
			'Modal sebesar Rp4.000.000,00 dibungakan secara majemuk selama 2 tahun dan menjadi Rp4.840.000,00. Persentase suku bunga majemuk per tahun adalah ....',
		options: [
			{
				key: 'A',
				text: '5%',
				explanation:
					'Belum tepat. Bunga 5% selama 2 tahun menghasilkan faktor 1,1025, bukan 1,21.',
			},
			{
				key: 'B',
				text: '8%',
				explanation:
					'Belum tepat. Jika bunganya 8%, faktor selama 2 tahun adalah 1,1664.',
			},
			{
				key: 'C',
				text: '9%',
				explanation:
					'Belum tepat. Bunga 9% menghasilkan faktor 1,1881 selama 2 tahun.',
			},
			{
				key: 'D',
				text: '10%',
				explanation:
					'Benar. (1 + i)² = 1,21 sehingga i = 10%.',
			},
			{
				key: 'E',
				text: '12%',
				explanation:
					'Belum tepat. Bunga 12% menghasilkan faktor 1,2544 selama 2 tahun.',
			},
		],
		correctAnswer: 'D',
		solution: [
			'Gunakan rumus Mₙ = M₀ × (1 + i)ⁿ.',
			'Diketahui M₀ = 4.000.000, M₂ = 4.840.000, dan n = 2.',
			'4.840.000 = 4.000.000 × (1 + i)².',
			'4.840.000 ÷ 4.000.000 = (1 + i)².',
			'1,21 = (1 + i)².',
			'1 + i = √1,21.',
			'1 + i = 1,1.',
			'i = 1,1 − 1.',
			'i = 0,1 = 10%.',
		],
		conclusion:
			'Jadi, persentase bunga majemuk per tahun adalah 10%.',
	},
	{
		id: 18,
		topic: 'interest',
		topicLabel: 'Bunga dan Anuitas',
		question:
			'Suatu pinjaman sebesar Rp10.000.000,00 akan dilunasi dengan sistem anuitas bulanan selama 4 bulan dengan bunga 2% per bulan. Jika diketahui 0,02 / (1 − (1,02)⁻⁴) ≈ 0,262624, besar anuitasnya adalah sekitar ....',
		options: [
			{
				key: 'A',
				text: 'Rp2.262.240,00',
				explanation:
					'Belum tepat. Faktor anuitas harus dikalikan dengan seluruh modal pinjaman Rp10.000.000,00.',
			},
			{
				key: 'B',
				text: 'Rp2.526.240,00',
				explanation:
					'Belum tepat. Nilai ini tidak sesuai dengan perkalian modal dan faktor 0,262624.',
			},
			{
				key: 'C',
				text: 'Rp2.626.240,00',
				explanation:
					'Benar. Anuitas = Rp10.000.000,00 × 0,262624 = Rp2.626.240,00.',
			},
			{
				key: 'D',
				text: 'Rp2.662.240,00',
				explanation:
					'Belum tepat. Terdapat kesalahan pada perkalian modal dengan faktor anuitas.',
			},
			{
				key: 'E',
				text: 'Rp2.762.240,00',
				explanation:
					'Belum tepat. Hasil ini lebih besar daripada perkalian yang seharusnya.',
			},
		],
		correctAnswer: 'C',
		solution: [
			'Gunakan rumus anuitas: A = P × [i(1 + i)ⁿ / ((1 + i)ⁿ − 1)].',
			'Diketahui P = Rp10.000.000,00.',
			'Faktor anuitas yang diberikan adalah 0,262624.',
			'A = 10.000.000 × 0,262624.',
			'A = 2.626.240.',
		],
		conclusion:
			'Jadi, besar anuitas setiap bulan adalah sekitar Rp2.626.240,00.',
	},
	{
		id: 19,
		topic: 'interest',
		topicLabel: 'Bunga dan Anuitas',
		question:
			'Sebuah pinjaman dilunasi dengan anuitas sebesar Rp1.500.000,00 per bulan. Jika angsuran pokok pertama (a₁) adalah Rp1.100.000,00 dan suku bunga pinjaman 2% per bulan, besar angsuran pokok ke-3 (a₃) adalah ....',
		options: [
			{
				key: 'A',
				text: 'Rp1.100.000,00',
				explanation:
					'Belum tepat. Angsuran pokok bertambah setiap periode karena bagian bunga semakin kecil.',
			},
			{
				key: 'B',
				text: 'Rp1.122.000,00',
				explanation:
					'Belum tepat. Nilai ini hanya merupakan angsuran pokok periode kedua, bukan periode ketiga.',
			},
			{
				key: 'C',
				text: 'Rp1.144.440,00',
				explanation:
					'Benar. Angsuran pokok ketiga = Rp1.100.000 × (1,02)².',
			},
			{
				key: 'D',
				text: 'Rp1.166.880,00',
				explanation:
					'Belum tepat. Nilai ini menggunakan kenaikan bunga sebanyak tiga kali, padahal dari periode pertama ke ketiga hanya dua kali.',
			},
			{
				key: 'E',
				text: 'Rp1.200.000,00',
				explanation:
					'Belum tepat. Angsuran pokok tidak bertambah tetap Rp100.000,00 setiap bulan.',
			},
		],
		correctAnswer: 'C',
		solution: [
			'Pada sistem anuitas, angsuran pokok bertambah dengan rasio (1 + i).',
			'Diketahui a₁ = Rp1.100.000,00 dan i = 2% = 0,02.',
			'Gunakan rumus aₙ = a₁ × (1 + i)ⁿ⁻¹.',
			'a₃ = 1.100.000 × (1 + 0,02)³⁻¹.',
			'a₃ = 1.100.000 × (1,02)².',
			'a₃ = 1.100.000 × 1,0404.',
			'a₃ = Rp1.144.440,00.',
		],
		conclusion:
			'Jadi, angsuran pokok ke-3 adalah Rp1.144.440,00.',
	},

	// =====================================================
	// D. RELASI DAN FUNGSI
	// =====================================================
	{
		id: 20,
		topic: 'functions',
		topicLabel: 'Relasi dan Fungsi',
		question:
			'Diketahui fungsi f(x) = 4x − 7. Jika f(p) = 17, maka nilai p adalah ....',
		options: [
			{
				key: 'A',
				text: '4',
				explanation:
					'Belum tepat. Jika p = 4, hasil fungsi adalah 9, bukan 17.',
			},
			{
				key: 'B',
				text: '5',
				explanation:
					'Belum tepat. Jika p = 5, hasil fungsi adalah 13.',
			},
			{
				key: 'C',
				text: '6',
				explanation:
					'Benar. 4p − 7 = 17 menghasilkan p = 6.',
			},
			{
				key: 'D',
				text: '7',
				explanation:
					'Belum tepat. Jika p = 7, hasil fungsi adalah 21.',
			},
			{
				key: 'E',
				text: '8',
				explanation:
					'Belum tepat. Jika p = 8, hasil fungsi adalah 25.',
			},
		],
		correctAnswer: 'C',
		solution: [
			'Gunakan fungsi f(x) = 4x − 7.',
			'Diketahui f(p) = 17.',
			'Substitusikan x dengan p: 4p − 7 = 17.',
			'4p = 17 + 7.',
			'4p = 24.',
			'p = 24 ÷ 4.',
			'p = 6.',
		],
		conclusion: 'Jadi, nilai p adalah 6.',
	},
	{
		id: 21,
		topic: 'functions',
		topicLabel: 'Relasi dan Fungsi',
		question:
			'Diketahui f(x) = 3x + 2 dan (f ∘ g)(x) = 9x + 8. Rumus fungsi g(x) adalah ....',
		options: [
			{
				key: 'A',
				text: 'g(x) = 2x + 3',
				explanation:
					'Belum tepat. Jika dimasukkan ke f, hasil komposisinya menjadi 6x + 11.',
			},
			{
				key: 'B',
				text: 'g(x) = 3x + 2',
				explanation:
					'Benar. f(g(x)) = 3(3x + 2) + 2 = 9x + 8.',
			},
			{
				key: 'C',
				text: 'g(x) = 3x + 8',
				explanation:
					'Belum tepat. Komposisinya menjadi 9x + 26.',
			},
			{
				key: 'D',
				text: 'g(x) = 9x + 2',
				explanation:
					'Belum tepat. Komposisinya menjadi 27x + 8.',
			},
			{
				key: 'E',
				text: 'g(x) = 9x + 8',
				explanation:
					'Belum tepat. Bentuk ini merupakan hasil komposisi, bukan fungsi g(x).',
			},
		],
		correctAnswer: 'B',
		solution: [
			'Gunakan pengertian komposisi fungsi: (f ∘ g)(x) = f(g(x)).',
			'Diketahui f(x) = 3x + 2 dan f(g(x)) = 9x + 8.',
			'Misalkan g(x) = y.',
			'f(y) = 3y + 2 = 9x + 8.',
			'3y = 9x + 8 − 2.',
			'3y = 9x + 6.',
			'y = (9x + 6) ÷ 3.',
			'y = 3x + 2.',
			'Karena y = g(x), maka g(x) = 3x + 2.',
		],
		conclusion: 'Jadi, rumus fungsi g(x) adalah 3x + 2.',
	},
	{
		id: 22,
		topic: 'functions',
		topicLabel: 'Relasi dan Fungsi',
		question:
			'Diketahui f(x) = x² + 3x + 1 dan g(x) = 2x − 1. Nilai dari (f ∘ g)(2) adalah ....',
		options: [
			{
				key: 'A',
				text: '13',
				explanation:
					'Belum tepat. Nilai ini tidak sesuai dengan hasil substitusi g(2) ke fungsi f.',
			},
			{
				key: 'B',
				text: '16',
				explanation:
					'Belum tepat. Perhitungan kuadrat dan penjumlahan pada f(3) belum tepat.',
			},
			{
				key: 'C',
				text: '19',
				explanation:
					'Benar. g(2) = 3 dan f(3) = 9 + 9 + 1 = 19.',
			},
			{
				key: 'D',
				text: '21',
				explanation:
					'Belum tepat. Hasil fungsi f pada input 3 adalah 19, bukan 21.',
			},
			{
				key: 'E',
				text: '25',
				explanation:
					'Belum tepat. Nilai ini berasal dari perhitungan yang tidak sesuai dengan komposisi fungsi.',
			},
		],
		correctAnswer: 'C',
		solution: [
			'Gunakan rumus komposisi (f ∘ g)(x) = f(g(x)).',
			'Hitung terlebih dahulu g(2).',
			'g(2) = 2(2) − 1.',
			'g(2) = 4 − 1 = 3.',
			'Masukkan hasil tersebut ke fungsi f.',
			'f(3) = 3² + 3(3) + 1.',
			'f(3) = 9 + 9 + 1.',
			'f(3) = 19.',
		],
		conclusion: 'Jadi, nilai (f ∘ g)(2) adalah 19.',
	},
	{
		id: 23,
		topic: 'functions',
		topicLabel: 'Relasi dan Fungsi',
		question:
			'Diketahui f(x) = 2x + 5 dan g(x) = x − 3. Jika (g ∘ f)(a) = 8, maka nilai a adalah ....',
		options: [
			{
				key: 'A',
				text: '1',
				explanation:
					'Belum tepat. Jika a = 1, hasil komposisi adalah 4.',
			},
			{
				key: 'B',
				text: '2',
				explanation:
					'Belum tepat. Jika a = 2, hasil komposisi adalah 6.',
			},
			{
				key: 'C',
				text: '3',
				explanation:
					'Benar. g(f(3)) = g(11) = 8.',
			},
			{
				key: 'D',
				text: '4',
				explanation:
					'Belum tepat. Jika a = 4, hasil komposisi adalah 10.',
			},
			{
				key: 'E',
				text: '5',
				explanation:
					'Belum tepat. Jika a = 5, hasil komposisi adalah 12.',
			},
		],
		correctAnswer: 'C',
		solution: [
			'Gunakan komposisi (g ∘ f)(a) = g(f(a)).',
			'Hitung f(a) = 2a + 5.',
			'Masukkan ke fungsi g: g(f(a)) = (2a + 5) − 3.',
			'2a + 2 = 8.',
			'2a = 8 − 2.',
			'2a = 6.',
			'a = 6 ÷ 2.',
			'a = 3.',
		],
		conclusion: 'Jadi, nilai a adalah 3.',
	},
	{
		id: 24,
		topic: 'functions',
		topicLabel: 'Relasi dan Fungsi',
		question: 'Invers dari fungsi f(x) = 5x − 9 adalah ....',
		options: [
			{
				key: 'A',
				text: 'f⁻¹(x) = 5x + 9',
				explanation:
					'Belum tepat. Koefisien 5 seharusnya menjadi pembagi setelah x dipindahkan.',
			},
			{
				key: 'B',
				text: 'f⁻¹(x) = (x − 9)/5',
				explanation:
					'Belum tepat. Tanda konstanta berubah menjadi positif ketika −9 dipindahkan ke ruas kanan.',
			},
			{
				key: 'C',
				text: 'f⁻¹(x) = (x + 9)/5',
				explanation:
					'Benar. Dari y = 5x − 9 diperoleh x = (y + 9)/5.',
			},
			{
				key: 'D',
				text: 'f⁻¹(x) = (x + 5)/9',
				explanation:
					'Belum tepat. Angka 5 adalah koefisien x, sedangkan 9 adalah konstanta yang dipindahkan.',
			},
			{
				key: 'E',
				text: 'f⁻¹(x) = 5(x − 9)',
				explanation:
					'Belum tepat. Bentuk ini bukan hasil menukar x dan y lalu menyelesaikan persamaan.',
			},
		],
		correctAnswer: 'C',
		solution: [
			'Misalkan y = f(x) = 5x − 9.',
			'Tukar posisi x dan y: x = 5y − 9.',
			'Pindahkan −9 ke ruas kiri: x + 9 = 5y.',
			'Bagi kedua ruas dengan 5: y = (x + 9)/5.',
			'Ganti y dengan f⁻¹(x).',
			'f⁻¹(x) = (x + 9)/5.',
		],
		conclusion:
			'Jadi, invers fungsi tersebut adalah f⁻¹(x) = (x + 9)/5.',
	},
	{
		id: 25,
		topic: 'functions',
		topicLabel: 'Relasi dan Fungsi',
		question:
			'Diketahui f(x) = 3x − 4 dan g(x) = x + 2. Nilai dari (f ∘ g)⁻¹(11) adalah ....',
		options: [
			{
				key: 'A',
				text: '1',
				explanation:
					'Belum tepat. Nilai ini tidak memenuhi persamaan invers ketika hasil komposisi bernilai 11.',
			},
			{
				key: 'B',
				text: '2',
				explanation:
					'Belum tepat. Jika dimasukkan ke fungsi komposisi, hasilnya bukan 11.',
			},
			{
				key: 'C',
				text: '3',
				explanation:
					'Benar. Fungsi komposisinya 3x + 2, sehingga inversnya (x − 2)/3 dan hasilnya 3.',
			},
			{
				key: 'D',
				text: '4',
				explanation:
					'Belum tepat. Nilai ini menghasilkan komposisi 14, bukan 11.',
			},
			{
				key: 'E',
				text: '5',
				explanation:
					'Belum tepat. Nilai ini menghasilkan komposisi 17, bukan 11.',
			},
		],
		correctAnswer: 'C',
		solution: [
			'Cari fungsi komposisi terlebih dahulu: (f ∘ g)(x) = f(g(x)).',
			'(f ∘ g)(x) = 3(x + 2) − 4.',
			'(f ∘ g)(x) = 3x + 6 − 4.',
			'(f ∘ g)(x) = 3x + 2.',
			'Cari inversnya dengan menulis y = 3x + 2.',
			'Tukar x dan y: x = 3y + 2.',
			'Pindahkan 2: x − 2 = 3y.',
			'Bagi dengan 3: y = (x − 2)/3.',
			'(f ∘ g)⁻¹(x) = (x − 2)/3.',
			'Substitusikan x = 11.',
			'(f ∘ g)⁻¹(11) = (11 − 2)/3.',
			'= 9/3 = 3.',
		],
		conclusion: 'Jadi, nilai (f ∘ g)⁻¹(11) adalah 3.',
	},
];
