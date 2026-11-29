
export type PJOKQuizOption = {
	key: 'A' | 'B' | 'C' | 'D' | 'E';
	text: string;
	explanation: string;
};

export type PJOKQuizQuestion = {
	id: number;
	topic: 'fitness' | 'floor-exercise' | 'basketball' | 'relay' | 'breaststroke';
	topicLabel: string;
	question: string;
	options: PJOKQuizOption[];
	correctAnswer: PJOKQuizOption['key'];
	solution: string[];
	conclusion: string;
};

export const pjokQuiz: PJOKQuizQuestion[] = [
	// =========================================================
	// 01 — KEBUGARAN JASMANI
	// =========================================================
	{
		id: 1,
		topic: 'fitness',
		topicLabel: 'Kebugaran Jasmani',
		question:
			'Ketika menyusun program latihan kebugaran jasmani, prinsip yang mengharuskan latihan disesuaikan dengan tujuan dan kemampuan seseorang disebut ....',
		options: [
			{
				key: 'A',
				text: 'Spesifisitas',
				explanation:
					'Benar. Prinsip spesifisitas berarti latihan disesuaikan dengan kemampuan atau komponen kebugaran yang ingin dikembangkan.'
			},
			{
				key: 'B',
				text: 'Reversibilitas',
				explanation:
					'Reversibilitas menjelaskan bahwa hasil latihan dapat menurun ketika latihan dihentikan.'
			},
			{
				key: 'C',
				text: 'Kompetisi',
				explanation:
					'Kompetisi berkaitan dengan persaingan, bukan prinsip utama penyusunan program latihan.'
			},
			{
				key: 'D',
				text: 'Variasi gerakan',
				explanation:
					'Variasi merupakan cara mengembangkan latihan, tetapi bukan istilah prinsip yang dimaksud.'
			},
			{
				key: 'E',
				text: 'Pemulihan',
				explanation:
					'Pemulihan merupakan bagian penting dalam latihan, tetapi bukan prinsip penyesuaian latihan terhadap tujuan.'
			}
		],
		correctAnswer: 'A',
		solution: [
			'Program latihan harus memiliki tujuan yang jelas.',
			'Jenis latihan dipilih sesuai komponen kebugaran yang ingin ditingkatkan.',
			'Beban dan bentuk latihan juga disesuaikan dengan kemampuan peserta.'
		],
		conclusion:
			'Prinsip spesifisitas memastikan latihan sesuai dengan tujuan kebugaran yang ingin dicapai.'
	},
	{
		id: 2,
		topic: 'fitness',
		topicLabel: 'Kebugaran Jasmani',
		question:
			'Seorang siswa meningkatkan beban latihan secara bertahap setelah tubuhnya mampu melakukan latihan sebelumnya. Prinsip yang diterapkan adalah ....',
		options: [
			{
				key: 'A',
				text: 'Pemanasan',
				explanation:
					'Pemanasan mempersiapkan tubuh sebelum melakukan aktivitas utama.'
			},
			{
				key: 'B',
				text: 'Overload',
				explanation:
					'Benar. Overload memberikan beban latihan yang lebih besar daripada kebiasaan tubuh secara bertahap dan terukur.'
			},
			{
				key: 'C',
				text: 'Pendinginan',
				explanation:
					'Pendinginan dilakukan setelah latihan untuk membantu tubuh kembali ke kondisi istirahat.'
			},
			{
				key: 'D',
				text: 'Reversibilitas',
				explanation:
					'Reversibilitas berkaitan dengan penurunan kemampuan akibat berhentinya latihan.'
			},
			{
				key: 'E',
				text: 'Individualisasi',
				explanation:
					'Individualisasi berarti program latihan disesuaikan dengan kondisi masing-masing individu.'
			}
		],
		correctAnswer: 'B',
		solution: [
			'Latihan yang sama terus-menerus dapat membuat tubuh beradaptasi.',
			'Beban perlu ditingkatkan secara bertahap agar tubuh memperoleh rangsangan baru.',
			'Peningkatan harus tetap memperhatikan kemampuan dan pemulihan.'
		],
		conclusion:
			'Prinsip overload bertujuan memberikan rangsangan latihan yang cukup untuk meningkatkan kemampuan fisik secara bertahap.'
	},
	{
		id: 3,
		topic: 'fitness',
		topicLabel: 'Kebugaran Jasmani',
		question:
			'Seorang atlet dayung ingin meningkatkan kekuatan otot yang banyak digunakan ketika menarik dayung. Latihan yang paling sesuai adalah ....',
		options: [
			{
				key: 'A',
				text: 'Latihan kelenturan pergelangan kaki',
				explanation:
					'Latihan ini lebih berfokus pada kelenturan, bukan kekuatan gerakan menarik.'
			},
			{
				key: 'B',
				text: 'Latihan keseimbangan satu kaki',
				explanation:
					'Latihan ini mengembangkan keseimbangan, tetapi kurang spesifik terhadap gerakan mendayung.'
			},
			{
				key: 'C',
				text: 'Latihan menarik beban seperti seated row',
				explanation:
					'Benar. Seated row melatih otot punggung dan lengan yang berperan dalam gerakan menarik saat mendayung.'
			},
			{
				key: 'D',
				text: 'Latihan lompat tali',
				explanation:
					'Lompat tali lebih banyak melatih koordinasi dan daya tahan jantung-paru.'
			},
			{
				key: 'E',
				text: 'Latihan peregangan leher',
				explanation:
					'Peregangan leher tidak secara khusus meningkatkan kekuatan gerakan menarik.'
			}
		],
		correctAnswer: 'C',
		solution: [
			'Gerakan mendayung memiliki fase menarik yang melibatkan punggung dan lengan.',
			'Seated row memiliki pola gerakan menarik yang mendekati kebutuhan tersebut.',
			'Latihan ini dapat dikombinasikan dengan latihan teknik mendayung.'
		],
		conclusion:
			'Latihan yang menyerupai pola gerakan olahraga merupakan penerapan prinsip spesifisitas dan transfer latihan.'
	},
	{
		id: 4,
		topic: 'fitness',
		topicLabel: 'Kebugaran Jasmani',
		question:
			'Latihan lari jarak pendek untuk mengembangkan kemampuan kecepatan murni sebaiknya dilakukan dengan ....',
		options: [
			{
				key: 'A',
				text: 'Lari jarak jauh dengan kecepatan rendah',
				explanation:
					'Lari jarak jauh lebih berorientasi pada daya tahan, bukan kecepatan maksimal.'
			},
			{
				key: 'B',
				text: 'Lari cepat jarak pendek sekitar 20–30 meter',
				explanation:
					'Benar. Sprint jarak pendek dapat digunakan untuk melatih akselerasi dan kecepatan, dengan pemulihan yang memadai.'
			},
			{
				key: 'C',
				text: 'Jalan santai selama 30 menit',
				explanation:
					'Jalan santai tidak memberikan rangsangan yang cukup untuk melatih kecepatan maksimal.'
			},
			{
				key: 'D',
				text: 'Lari dengan kecepatan berubah-ubah selama satu jam',
				explanation:
					'Latihan ini lebih mengarah pada daya tahan dan variasi intensitas.'
			},
			{
				key: 'E',
				text: 'Peregangan statis dalam waktu lama',
				explanation:
					'Peregangan statis berfokus pada kelenturan, bukan kecepatan lari.'
			}
		],
		correctAnswer: 'B',
		solution: [
			'Kecepatan murni memerlukan gerakan cepat dalam waktu singkat.',
			'Jarak pendek membantu atlet berfokus pada akselerasi dan kecepatan.',
			'Waktu istirahat perlu cukup agar kualitas setiap pengulangan tetap baik.'
		],
		conclusion:
			'Sprint jarak pendek dengan pemulihan yang cukup merupakan salah satu bentuk latihan untuk mengembangkan kecepatan.'
	},
	{
		id: 5,
		topic: 'fitness',
		topicLabel: 'Kebugaran Jasmani',
		question:
			'Bentuk latihan yang tepat untuk meningkatkan kecepatan reaksi seorang penjaga gawang adalah ....',
		options: [
			{
				key: 'A',
				text: 'Lari jarak jauh dengan tempo tetap',
				explanation:
					'Latihan ini lebih berorientasi pada daya tahan.'
			},
			{
				key: 'B',
				text: 'Peregangan otot setelah latihan',
				explanation:
					'Peregangan setelah latihan bertujuan membantu proses pemulihan.'
			},
			{
				key: 'C',
				text: 'Latihan mengangkat beban tanpa rangsangan',
				explanation:
					'Latihan ini dapat mengembangkan kekuatan, tetapi tidak secara langsung melatih respons terhadap rangsangan.'
			},
			{
				key: 'D',
				text: 'Menangkap bola yang arah lemparannya berubah secara acak',
				explanation:
					'Benar. Latihan ini mengharuskan penjaga gawang mengenali rangsangan dan merespons dengan cepat.'
			},
			{
				key: 'E',
				text: 'Berjalan santai mengelilingi lapangan',
				explanation:
					'Berjalan santai tidak secara khusus melatih kecepatan reaksi.'
			}
		],
		correctAnswer: 'D',
		solution: [
			'Kecepatan reaksi adalah kemampuan merespons rangsangan dengan cepat.',
			'Arah bola yang berubah-ubah memberikan rangsangan visual yang berbeda.',
			'Penjaga gawang harus segera menentukan gerakan untuk menangkap atau menepis bola.'
		],
		conclusion:
			'Latihan dengan rangsangan yang berubah-ubah dapat membantu mengembangkan kecepatan reaksi.'
	},
	{
		id: 6,
		topic: 'fitness',
		topicLabel: 'Kebugaran Jasmani',
		question:
			'Tujuan utama latihan fisik khusus sepak bola yang menggabungkan lari, perubahan arah, dan gerakan cepat adalah ....',
		options: [
			{
				key: 'A',
				text: 'Meningkatkan kemampuan fisik yang dibutuhkan dalam permainan',
				explanation:
					'Benar. Sepak bola membutuhkan kombinasi kecepatan, kelincahan, daya tahan, dan kekuatan.'
			},
			{
				key: 'B',
				text: 'Menghilangkan seluruh kebutuhan teknik bermain',
				explanation:
					'Latihan fisik tidak dapat menggantikan latihan teknik.'
			},
			{
				key: 'C',
				text: 'Membuat pemain selalu bergerak dengan kecepatan maksimal',
				explanation:
					'Pemain harus mampu mengatur intensitas sesuai situasi pertandingan.'
			},
			{
				key: 'D',
				text: 'Mengembangkan kelenturan jari tangan',
				explanation:
					'Kelenturan jari tangan bukan tujuan utama latihan fisik khusus sepak bola.'
			},
			{
				key: 'E',
				text: 'Mengurangi kemampuan koordinasi gerak',
				explanation:
					'Latihan fisik yang baik justru dapat membantu koordinasi gerak.'
			}
		],
		correctAnswer: 'A',
		solution: [
			'Permainan sepak bola melibatkan aktivitas fisik yang beragam.',
			'Pemain perlu berlari, mengubah arah, menjaga keseimbangan, dan melakukan gerakan eksplosif.',
			'Latihan khusus membantu mempersiapkan tubuh menghadapi tuntutan permainan.'
		],
		conclusion:
			'Latihan fisik khusus sepak bola bertujuan meningkatkan kemampuan fisik yang relevan dengan situasi pertandingan.'
	},
	{
		id: 7,
		topic: 'fitness',
		topicLabel: 'Kebugaran Jasmani',
		question:
			'Mengapa variasi latihan diperlukan dalam program kebugaran jasmani?',
		options: [
			{
				key: 'A',
				text: 'Agar semua latihan dilakukan tanpa tujuan',
				explanation:
					'Latihan tetap harus memiliki tujuan dan perencanaan yang jelas.'
			},
			{
				key: 'B',
				text: 'Agar latihan selalu dilakukan dengan beban maksimal',
				explanation:
					'Beban maksimal tidak selalu sesuai dan dapat meningkatkan risiko cedera.'
			},
			{
				key: 'C',
				text: 'Untuk mengurangi kebosanan dan memberikan rangsangan latihan yang beragam',
				explanation:
					'Benar. Variasi membantu menjaga motivasi dan memberikan rangsangan yang berbeda kepada tubuh.'
			},
			{
				key: 'D',
				text: 'Untuk menghilangkan waktu pemulihan',
				explanation:
					'Pemulihan tetap diperlukan meskipun bentuk latihan bervariasi.'
			},
			{
				key: 'E',
				text: 'Agar satu komponen fisik saja yang berkembang',
				explanation:
					'Variasi dapat membantu mengembangkan beberapa komponen kebugaran sesuai kebutuhan.'
			}
		],
		correctAnswer: 'C',
		solution: [
			'Latihan yang sama terus-menerus dapat menimbulkan kebosanan.',
			'Variasi memberikan bentuk rangsangan yang berbeda.',
			'Bentuk latihan tetap harus disesuaikan dengan tujuan dan kemampuan peserta.'
		],
		conclusion:
			'Variasi latihan membantu menjaga motivasi dan mengembangkan kemampuan fisik melalui rangsangan yang beragam.'
	},
	{
		id: 8,
		topic: 'fitness',
		topicLabel: 'Kebugaran Jasmani',
		question:
			'Kelincahan pemain sepak bola ketika menggiring bola melewati lawan paling dipengaruhi oleh kemampuan ....',
		options: [
			{
				key: 'A',
				text: 'Mengubah arah gerak dengan cepat sambil menjaga keseimbangan',
				explanation:
					'Benar. Kelincahan membutuhkan perubahan arah dan posisi tubuh secara cepat dengan kontrol yang baik.'
			},
			{
				key: 'B',
				text: 'Mempertahankan posisi diam dalam waktu lama',
				explanation:
					'Kemampuan diam bukan unsur utama kelincahan.'
			},
			{
				key: 'C',
				text: 'Melakukan gerakan tanpa koordinasi',
				explanation:
					'Koordinasi justru mendukung kelincahan.'
			},
			{
				key: 'D',
				text: 'Mengangkat beban dengan gerakan lambat',
				explanation:
					'Latihan tersebut lebih berfokus pada kekuatan.'
			},
			{
				key: 'E',
				text: 'Mempertahankan kecepatan lari tanpa perubahan arah',
				explanation:
					'Kemampuan tersebut lebih dekat dengan kecepatan lurus.'
			}
		],
		correctAnswer: 'A',
		solution: [
			'Kelincahan berkaitan dengan perubahan arah atau posisi tubuh.',
			'Pemain harus mampu mengontrol tubuh ketika bergerak ke arah berbeda.',
			'Keseimbangan, koordinasi, dan kecepatan gerak mendukung kemampuan tersebut.'
		],
		conclusion:
			'Kelincahan pemain sepak bola dipengaruhi kemampuan mengubah arah dengan cepat, terkoordinasi, dan tetap seimbang.'
	},

	// =========================================================
	// 02 — SENAM LANTAI: LOMPAT KANGKANG
	// =========================================================
	{
		id: 9,
		topic: 'floor-exercise',
		topicLabel: 'Senam Lantai: Lompat Kangkang',
		question:
			'Pada gerakan lompat kangkang, posisi kedua kaki yang tepat ketika melakukan tolakan dari papan tolakan adalah ....',
		options: [
			{
				key: 'A',
				text: 'Satu kaki di depan dan satu kaki di belakang',
				explanation:
					'Posisi tersebut bukan teknik tolakan dasar lompat kangkang.'
			},
			{
				key: 'B',
				text: 'Kedua kaki rapat dan menolak secara bersamaan',
				explanation:
					'Benar. Kedua kaki melakukan tolakan bersama untuk menghasilkan dorongan ke atas dan ke depan.'
			},
			{
				key: 'C',
				text: 'Kedua kaki dibuka selebar mungkin sebelum menolak',
				explanation:
					'Kaki dibuka pada fase melewati peti, bukan sebagai posisi awal tolakan.'
			},
			{
				key: 'D',
				text: 'Bertumpu pada satu lutut',
				explanation:
					'Tolakan menggunakan satu lutut bukan teknik lompat kangkang.'
			},
			{
				key: 'E',
				text: 'Kedua kaki dibiarkan pasif',
				explanation:
					'Tolakan kaki diperlukan untuk membantu menghasilkan daya dorong.'
			}
		],
		correctAnswer: 'B',
		solution: [
			'Awali gerakan dengan berlari menuju papan tolakan.',
			'Letakkan kedua kaki pada papan tolakan secara bersamaan.',
			'Lakukan tolakan kuat untuk membantu tubuh melayang menuju peti lompat.'
		],
		conclusion:
			'Tolakan lompat kangkang dilakukan menggunakan kedua kaki secara bersamaan.'
	},
	{
		id: 10,
		topic: 'floor-exercise',
		topicLabel: 'Senam Lantai: Lompat Kangkang',
		question:
			'Tujuan utama melakukan pendaratan dengan kedua kaki secara seimbang setelah lompat kangkang adalah ....',
		options: [
			{
				key: 'A',
				text: 'Memperpanjang waktu melayang',
				explanation:
					'Pendaratan terjadi setelah fase melayang selesai.'
			},
			{
				key: 'B',
				text: 'Menambah tinggi peti lompat',
				explanation:
					'Pendaratan tidak memengaruhi tinggi peti lompat.'
			},
			{
				key: 'C',
				text: 'Mengurangi kebutuhan koordinasi tubuh',
				explanation:
					'Pendaratan justru membutuhkan koordinasi tubuh yang baik.'
			},
			{
				key: 'D',
				text: 'Menjaga keseimbangan dan membantu mengurangi benturan',
				explanation:
					'Benar. Pendaratan yang terkontrol membantu menjaga kestabilan dan menyerap benturan.'
			},
			{
				key: 'E',
				text: 'Menghentikan gerakan dengan lutut terkunci',
				explanation:
					'Lutut sebaiknya tidak dikunci karena perlu sedikit menekuk untuk membantu menyerap benturan.'
			}
		],
		correctAnswer: 'D',
		solution: [
			'Setelah melewati peti, pesenam mempersiapkan posisi tubuh untuk mendarat.',
			'Kedua kaki diarahkan ke matras dengan posisi seimbang.',
			'Lutut sedikit ditekuk untuk membantu menyerap benturan.'
		],
		conclusion:
			'Pendaratan yang baik membantu menjaga keseimbangan dan mengurangi benturan pada tubuh.'
	},
	{
		id: 11,
		topic: 'floor-exercise',
		topicLabel: 'Senam Lantai: Lompat Kangkang',
		question:
			'Seorang pesenam gagal melewati peti lompat karena tubuhnya kurang terangkat ketika melakukan tolakan. Penyebab yang paling mungkin adalah ....',
		options: [
			{
				key: 'A',
				text: 'Tolakan kaki kurang kuat',
				explanation:
					'Benar. Tolakan yang kurang kuat dapat menyebabkan tinggi lompatan tidak mencukupi.'
			},
			{
				key: 'B',
				text: 'Pendaratan dilakukan dengan kedua kaki',
				explanation:
					'Pendaratan menggunakan kedua kaki justru merupakan teknik yang dianjurkan.'
			},
			{
				key: 'C',
				text: 'Kedua tangan siap bertumpu',
				explanation:
					'Tangan yang siap bertumpu merupakan bagian dari teknik yang benar.'
			},
			{
				key: 'D',
				text: 'Pesenam menjaga pandangan ke arah depan',
				explanation:
					'Pandangan ke arah depan membantu orientasi gerak.'
			},
			{
				key: 'E',
				text: 'Pesenam melakukan pemanasan',
				explanation:
					'Pemanasan merupakan persiapan yang penting sebelum melakukan senam.'
			}
		],
		correctAnswer: 'A',
		solution: [
			'Lompat kangkang membutuhkan dorongan dari kaki agar tubuh terangkat.',
			'Tolakan yang lemah membuat lintasan tubuh terlalu rendah.',
			'Akibatnya, pesenam kesulitan melewati peti dengan aman.'
		],
		conclusion:
			'Tolakan kaki yang kurang kuat dapat menjadi penyebab kegagalan melewati peti lompat.'
	},
	{
		id: 12,
		topic: 'floor-exercise',
		topicLabel: 'Senam Lantai: Lompat Kangkang',
		question:
			'Ketika kedua tangan menyentuh peti lompat, gerakan yang harus dilakukan untuk membantu tubuh melewati peti adalah ....',
		options: [
			{
				key: 'A',
				text: 'Menarik tangan ke bawah tanpa memberikan dorongan',
				explanation:
					'Gerakan tersebut tidak membantu tubuh melewati peti.'
			},
			{
				key: 'B',
				text: 'Membiarkan siku menekuk sepenuhnya',
				explanation:
					'Siku yang terlalu menekuk dapat mengurangi kemampuan memberikan dorongan.'
			},
			{
				key: 'C',
				text: 'Mendorong peti menggunakan kedua tangan',
				explanation:
					'Benar. Dorongan kedua tangan membantu mengangkat dan melewatkan tubuh melewati peti.'
			},
			{
				key: 'D',
				text: 'Melepaskan kedua tangan sebelum tubuh melewati peti',
				explanation:
					'Tangan harus menopang dan mendorong tubuh pada fase tumpuan.'
			},
			{
				key: 'E',
				text: 'Memutar badan ke samping',
				explanation:
					'Memutar badan ke samping bukan gerakan utama dalam lompat kangkang.'
			}
		],
		correctAnswer: 'C',
		solution: [
			'Kedua tangan bertumpu pada permukaan peti.',
			'Lengan memberikan dorongan untuk membantu mengangkat tubuh.',
			'Kaki kemudian melewati peti dalam posisi kangkang.'
		],
		conclusion:
			'Dorongan kedua tangan pada peti membantu tubuh melewati rintangan dengan baik.'
	},
	{
		id: 13,
		topic: 'floor-exercise',
		topicLabel: 'Senam Lantai: Lompat Kangkang',
		question:
			'Urutan tahapan lompat kangkang yang benar adalah ....',
		options: [
			{
				key: 'A',
				text: 'Mendarat, berlari, bertumpu, melayang',
				explanation:
					'Urutan ini tidak sesuai karena pendaratan merupakan tahap akhir.'
			},
			{
				key: 'B',
				text: 'Bertumpu, mendarat, berlari, melayang',
				explanation:
					'Urutan ini menempatkan pendaratan sebelum gerakan melayang.'
			},
			{
				key: 'C',
				text: 'Melayang, berlari, mendarat, bertumpu',
				explanation:
					'Urutan ini tidak sesuai dengan tahapan gerakan.'
			},
			{
				key: 'D',
				text: 'Berlari, mendarat, melayang, bertumpu',
				explanation:
					'Pendaratan tidak dilakukan sebelum fase melayang.'
			},
			{
				key: 'E',
				text: 'Awalan, tolakan, tumpuan tangan, melayang melewati peti, pendaratan',
				explanation:
					'Benar. Urutan tersebut menggambarkan tahapan utama lompat kangkang.'
			}
		],
		correctAnswer: 'E',
		solution: [
			'Awalan dilakukan dengan berlari menuju papan tolakan.',
			'Kedua kaki menolak dan tubuh mulai melayang.',
			'Kedua tangan bertumpu pada peti untuk membantu melewati rintangan.',
			'Tubuh melewati peti dalam posisi kangkang, kemudian mendarat.'
		],
		conclusion:
			'Lompat kangkang dilakukan secara sistematis mulai dari awalan hingga pendaratan.'
	},
	{
		id: 14,
		topic: 'floor-exercise',
		topicLabel: 'Senam Lantai: Lompat Kangkang',
		question:
			'Seorang siswa berhasil melewati peti, tetapi tubuhnya kehilangan keseimbangan saat mendarat. Perbaikan teknik yang paling tepat adalah ....',
		options: [
			{
				key: 'A',
				text: 'Mendarat dengan kaki lurus dan lutut terkunci',
				explanation:
					'Lutut yang terkunci membuat tubuh lebih sulit menyerap benturan.'
			},
			{
				key: 'B',
				text: 'Mengatur posisi tubuh, menjaga pandangan, dan menekuk lutut sedikit saat mendarat',
				explanation:
					'Benar. Posisi tubuh yang terkontrol membantu menjaga keseimbangan saat mendarat.'
			},
			{
				key: 'C',
				text: 'Mendarat dengan satu kaki tanpa kontrol',
				explanation:
					'Pendaratan tersebut dapat mengganggu keseimbangan.'
			},
			{
				key: 'D',
				text: 'Menutup mata ketika mendekati matras',
				explanation:
					'Menutup mata mengurangi kemampuan mengatur posisi tubuh.'
			},
			{
				key: 'E',
				text: 'Membungkukkan badan secara berlebihan',
				explanation:
					'Posisi membungkuk berlebihan dapat membuat pusat keseimbangan terganggu.'
			}
		],
		correctAnswer: 'B',
		solution: [
			'Masalah terjadi pada fase pendaratan, bukan saat melewati peti.',
			'Posisi tubuh harus dipersiapkan sebelum kaki menyentuh matras.',
			'Lutut sedikit ditekuk dan kedua kaki mendarat secara seimbang.'
		],
		conclusion:
			'Kesalahan pendaratan diperbaiki dengan mengontrol posisi tubuh dan menjaga keseimbangan.'
	},
	{
		id: 15,
		topic: 'floor-exercise',
		topicLabel: 'Senam Lantai: Lompat Kangkang',
		question:
			'Fase yang sangat menentukan keberhasilan tubuh melewati peti dalam lompat kangkang adalah ....',
		options: [
			{
				key: 'A',
				text: 'Saat berdiri sebelum awalan',
				explanation:
					'Posisi awal penting, tetapi bukan fase utama ketika tubuh melewati peti.'
			},
			{
				key: 'B',
				text: 'Saat berjalan meninggalkan matras',
				explanation:
					'Gerakan ini terjadi setelah seluruh rangkaian selesai.'
			},
			{
				key: 'C',
				text: 'Saat melakukan pendinginan',
				explanation:
					'Pendinginan dilakukan setelah latihan.'
			},
			{
				key: 'D',
				text: 'Saat tubuh melayang dan kaki membuka melewati peti',
				explanation:
					'Benar. Pada fase ini, tubuh harus memiliki ketinggian dan posisi yang tepat agar dapat melewati peti.'
			},
			{
				key: 'E',
				text: 'Saat mempersiapkan pakaian olahraga',
				explanation:
					'Persiapan pakaian bukan fase gerakan lompat kangkang.'
			}
		],
		correctAnswer: 'D',
		solution: [
			'Setelah melakukan tolakan dan tumpuan tangan, tubuh memasuki fase melayang.',
			'Kedua kaki dibuka untuk melewati sisi peti.',
			'Koordinasi antara tangan, kaki, dan posisi badan menentukan keberhasilan gerakan.'
		],
		conclusion:
			'Fase melayang merupakan bagian penting ketika tubuh melewati peti dalam posisi kangkang.'
	},
	{
		id: 16,
		topic: 'floor-exercise',
		topicLabel: 'Senam Lantai: Lompat Kangkang',
		question:
			'Posisi akhir pendaratan yang benar dalam lompat kangkang adalah ....',
		options: [
			{
				key: 'A',
				text: 'Kedua kaki mendarat seimbang, lutut sedikit ditekuk, dan badan terkendali',
				explanation:
					'Benar. Posisi tersebut membantu menjaga keseimbangan dan mengurangi benturan.'
			},
			{
				key: 'B',
				text: 'Mendarat dengan kedua lutut menyentuh matras terlebih dahulu',
				explanation:
					'Posisi tersebut bukan teknik pendaratan akhir yang dianjurkan.'
			},
			{
				key: 'C',
				text: 'Mendarat dengan badan jatuh ke belakang',
				explanation:
					'Posisi tersebut menunjukkan keseimbangan belum terkontrol.'
			},
			{
				key: 'D',
				text: 'Mendarat dengan satu kaki dan mata tertutup',
				explanation:
					'Pendaratan tersebut tidak stabil dan tidak dianjurkan.'
			},
			{
				key: 'E',
				text: 'Mendarat dengan kaki lurus dan badan membungkuk ekstrem',
				explanation:
					'Posisi tersebut dapat meningkatkan tekanan pada persendian.'
			}
		],
		correctAnswer: 'A',
		solution: [
			'Kedua kaki diarahkan ke matras secara seimbang.',
			'Lutut sedikit menekuk ketika menyentuh matras.',
			'Badan dijaga tetap terkendali hingga gerakan selesai.'
		],
		conclusion:
			'Pendaratan yang benar dilakukan dengan kedua kaki secara seimbang dan lutut sedikit menekuk.'
	},

	// =========================================================
	// 03 — BOLA BASKET: LAY-UP
	// =========================================================
	{
		id: 17,
		topic: 'basketball',
		topicLabel: 'Bola Basket: Lay-up',
		question:
			'Dalam permainan bola basket, seorang pemain menyentuh bola ketika bola sedang bergerak turun menuju ring setelah mencapai titik tertinggi. Jika bola masih memiliki peluang masuk, tindakan tersebut termasuk ....',
		options: [
			{
				key: 'A',
				text: 'Traveling',
				explanation:
					'Traveling berkaitan dengan pelanggaran langkah ketika membawa bola.'
			},
			{
				key: 'B',
				text: 'Double dribble',
				explanation:
					'Double dribble terjadi ketika pemain menggiring bola kembali setelah menghentikan dribble secara tidak sah.'
			},
			{
				key: 'C',
				text: 'Goaltending',
				explanation:
					'Benar. Goaltending terjadi ketika pemain secara ilegal menyentuh bola yang sedang dalam lintasan turun menuju ring dan berpeluang masuk.'
			},
			{
				key: 'D',
				text: 'Charging',
				explanation:
					'Charging berkaitan dengan kontak ilegal pemain penyerang terhadap pemain bertahan.'
			},
			{
				key: 'E',
				text: 'Backcourt violation',
				explanation:
					'Backcourt violation berkaitan dengan pengembalian bola ke daerah belakang secara tidak sah.'
			}
		],
		correctAnswer: 'C',
		solution: [
			'Bola telah mencapai titik tertinggi dan bergerak turun menuju ring.',
			'Bola masih memiliki peluang untuk masuk ke dalam keranjang.',
			'Pemain bertahan tidak boleh menyentuh bola secara ilegal pada kondisi tersebut.'
		],
		conclusion:
			'Goaltending merupakan pelanggaran menyentuh bola secara ilegal ketika bola memiliki peluang masuk ke ring.'
	},
	{
		id: 18,
		topic: 'basketball',
		topicLabel: 'Bola Basket: Lay-up',
		question:
			'Seorang pemain melakukan lay-up menggunakan tangan kanan. Koordinasi langkah yang benar sebelum melakukan tolakan adalah ....',
		options: [
			{
				key: 'A',
				text: 'Melangkah dengan kaki kanan lalu kaki kiri, kemudian menolak dengan kaki kiri',
				explanation:
					'Benar. Pada lay-up kanan, pola umumnya adalah langkah kanan, kiri, lalu tolakan menggunakan kaki kiri.'
			},
			{
				key: 'B',
				text: 'Melangkah dengan kaki kiri lalu kaki kanan, kemudian menolak dengan kaki kanan',
				explanation:
					'Pola ini bukan koordinasi umum untuk lay-up kanan.'
			},
			{
				key: 'C',
				text: 'Melompat menggunakan kedua kaki tanpa langkah',
				explanation:
					'Gerakan tersebut tidak menggambarkan koordinasi langkah lay-up.'
			},
			{
				key: 'D',
				text: 'Melangkah tiga kali sebelum menembak',
				explanation:
					'Langkah berlebihan dapat menyebabkan pelanggaran traveling.'
			},
			{
				key: 'E',
				text: 'Menolak dengan kaki kanan setelah melangkah menggunakan kaki kanan',
				explanation:
					'Pola tersebut tidak sesuai dengan koordinasi umum lay-up kanan.'
			}
		],
		correctAnswer: 'A',
		solution: [
			'Pemain bergerak mendekati ring sambil menguasai bola.',
			'Untuk lay-up kanan, pola langkah umumnya kaki kanan kemudian kaki kiri.',
			'Pemain menolak menggunakan kaki kiri dan mengangkat lutut kanan.'
		],
		conclusion:
			'Lay-up kanan umumnya menggunakan pola langkah kanan-kiri dan tolakan kaki kiri.'
	},
	{
		id: 19,
		topic: 'basketball',
		topicLabel: 'Bola Basket: Lay-up',
		question:
			'Pemain bola basket yang melakukan lay-up harus memperhatikan aturan langkah. Gerakan yang dapat menyebabkan traveling adalah ....',
		options: [
			{
				key: 'A',
				text: 'Melakukan dua langkah yang sesuai setelah menguasai bola',
				explanation:
					'Dua langkah yang sesuai aturan merupakan bagian dari gerakan lay-up.'
			},
			{
				key: 'B',
				text: 'Menggiring bola sambil bergerak',
				explanation:
					'Menggiring bola merupakan teknik dasar yang sah selama dilakukan sesuai aturan.'
			},
			{
				key: 'C',
				text: 'Menembak bola ke arah ring',
				explanation:
					'Menembak merupakan tindakan normal dalam permainan.'
			},
			{
				key: 'D',
				text: 'Mendarat setelah melakukan tembakan dengan lompatan',
				explanation:
					'Pendaratan setelah melakukan tembakan merupakan bagian dari gerakan normal.'
			},
			{
				key: 'E',
				text: 'Mengambil langkah tambahan yang tidak diizinkan setelah menguasai bola',
				explanation:
					'Benar. Langkah tambahan yang melanggar aturan dapat menyebabkan traveling.'
			}
		],
		correctAnswer: 'E',
		solution: [
			'Traveling berkaitan dengan pergerakan kaki yang tidak sesuai aturan ketika menguasai bola.',
			'Lay-up memiliki pola langkah yang harus dikuasai pemain.',
			'Langkah tambahan yang tidak sah menyebabkan pelanggaran.'
		],
		conclusion:
			'Pemain harus menguasai aturan langkah agar lay-up tidak berakhir dengan pelanggaran traveling.'
	},
	{
		id: 20,
		topic: 'basketball',
		topicLabel: 'Bola Basket: Lay-up',
		question:
			'Ketika melakukan lay-up, bola diarahkan ke bagian papan pantul yang tepat agar dapat memantul menuju ring. Bagian yang umumnya menjadi sasaran adalah ....',
		options: [
			{
				key: 'A',
				text: 'Bagian bawah papan pantul',
				explanation:
					'Bagian bawah papan bukan sasaran umum untuk tembakan pantul lay-up.'
			},
			{
				key: 'B',
				text: 'Kotak kecil di atas ring pada papan pantul',
				explanation:
					'Benar. Kotak sasaran pada papan pantul membantu mengarahkan bola menuju ring.'
			},
			{
				key: 'C',
				text: 'Bagian paling tepi papan pantul',
				explanation:
					'Bagian tepi bukan sasaran utama karena pantulannya kurang terarah.'
			},
			{
				key: 'D',
				text: 'Tiang penyangga ring',
				explanation:
					'Tiang bukan bagian yang digunakan sebagai sasaran tembakan.'
			},
			{
				key: 'E',
				text: 'Lantai di bawah ring',
				explanation:
					'Bola yang diarahkan ke lantai tidak menghasilkan tembakan lay-up yang benar.'
			}
		],
		correctAnswer: 'B',
		solution: [
			'Pemain mengarahkan bola ke papan pantul dari jarak dekat.',
			'Kotak kecil pada papan menjadi panduan arah pantulan.',
			'Bola diharapkan memantul menuju ring.'
		],
		conclusion:
			'Kotak sasaran pada papan pantul membantu menghasilkan pantulan bola yang lebih terarah saat lay-up.'
	},
	{
		id: 21,
		topic: 'basketball',
		topicLabel: 'Bola Basket: Lay-up',
		question:
			'Pada tahap akhir lay-up tangan kanan, bola dilepaskan dengan cara ....',
		options: [
			{
				key: 'A',
				text: 'Mendorong bola menggunakan kedua tangan dari depan dada',
				explanation:
					'Gerakan tersebut lebih menyerupai chest pass.'
			},
			{
				key: 'B',
				text: 'Melempar bola ke belakang kepala',
				explanation:
					'Gerakan tersebut bukan teknik pelepasan bola pada lay-up.'
			},
			{
				key: 'C',
				text: 'Melepaskan bola dengan satu tangan melalui gerakan pergelangan tangan secara terkontrol',
				explanation:
					'Benar. Lay-up kanan umumnya menggunakan tangan kanan untuk melepaskan bola secara lembut ke arah papan atau ring.'
			},
			{
				key: 'D',
				text: 'Menahan bola sampai pemain mendarat',
				explanation:
					'Bola harus dilepaskan sebelum gerakan tembakan selesai.'
			},
			{
				key: 'E',
				text: 'Memukul bola menggunakan telapak tangan',
				explanation:
					'Memukul bola bukan teknik tembakan lay-up yang benar.'
			}
		],
		correctAnswer: 'C',
		solution: [
			'Pemain mengangkat bola mendekati ring.',
			'Tangan penembak mengarahkan bola dengan kontrol.',
			'Pergelangan tangan membantu menghasilkan sentuhan akhir yang lembut.'
		],
		conclusion:
			'Pelepasan bola pada lay-up dilakukan dengan satu tangan secara terkontrol menuju papan pantul atau ring.'
	},
	{
		id: 22,
		topic: 'basketball',
		topicLabel: 'Bola Basket: Lay-up',
		question:
			'Ketika melakukan lay-up kanan, gerakan tangan dan tubuh yang benar adalah ....',
		options: [
			{
				key: 'A',
				text: 'Tangan kanan mengangkat bola, lutut kanan diangkat, dan tubuh diarahkan ke ring',
				explanation:
					'Benar. Koordinasi tersebut membantu menghasilkan gerakan lay-up kanan yang terarah.'
			},
			{
				key: 'B',
				text: 'Tangan kiri melempar bola ke belakang dan badan menjauh dari ring',
				explanation:
					'Gerakan tersebut tidak mendukung tembakan ke arah ring.'
			},
			{
				key: 'C',
				text: 'Kedua tangan memegang bola di bawah lutut saat melompat',
				explanation:
					'Posisi tersebut tidak sesuai dengan teknik lay-up.'
			},
			{
				key: 'D',
				text: 'Badan diputar membelakangi ring',
				explanation:
					'Posisi tersebut menyulitkan pemain mengarahkan bola.'
			},
			{
				key: 'E',
				text: 'Kedua lengan dibiarkan lurus ke bawah',
				explanation:
					'Lengan harus membantu mengangkat dan mengarahkan bola.'
			}
		],
		correctAnswer: 'A',
		solution: [
			'Pemain mengangkat bola menggunakan tangan penembak.',
		'Lutut kanan diangkat untuk membantu koordinasi gerakan.',
			'Badan diarahkan ke ring agar tembakan lebih terkontrol.'
		],
		conclusion:
			'Lay-up membutuhkan koordinasi tangan penembak, gerakan lutut, dan arah tubuh menuju ring.'
	},
	{
		id: 23,
		topic: 'basketball',
		topicLabel: 'Bola Basket: Lay-up',
		question:
			'Hal yang paling penting diperhatikan pada tahap penyelesaian (finishing) lay-up adalah ....',
		options: [
			{
				key: 'A',
				text: 'Menghentikan gerakan tangan sebelum bola dilepaskan',
				explanation:
					'Gerakan yang terhenti dapat mengganggu arah dan tenaga tembakan.'
			},
			{
				key: 'B',
				text: 'Melempar bola sekuat mungkin tanpa memperhatikan arah',
				explanation:
					'Tembakan lay-up membutuhkan kontrol, bukan sekadar kekuatan.'
			},
			{
				key: 'C',
				text: 'Membelakangi ring ketika melepaskan bola',
				explanation:
					'Posisi tersebut tidak mendukung arah tembakan.'
			},
			{
				key: 'D',
				text: 'Menjaga kontrol bola dan mengarahkan tembakan dengan lembut',
				explanation:
					'Benar. Finishing yang baik membutuhkan kontrol arah, sentuhan, dan keseimbangan.'
			},
			{
				key: 'E',
				text: 'Menutup mata sebelum menembak',
				explanation:
					'Pemain perlu melihat sasaran agar dapat mengarahkan bola.'
			}
		],
		correctAnswer: 'D',
		solution: [
			'Finishing merupakan tahap akhir untuk menyelesaikan serangan.',
			'Pemain perlu mengarahkan bola dengan sentuhan yang terkontrol.',
			'Gerakan lanjutan tangan membantu menjaga arah tembakan.'
		],
		conclusion:
			'Finishing lay-up yang baik mengutamakan kontrol bola, arah tembakan, dan keseimbangan tubuh.'
	},
	{
		id: 24,
		topic: 'basketball',
		topicLabel: 'Bola Basket: Lay-up',
		question:
			'Komponen kebugaran jasmani yang paling berperan dalam melakukan tolakan dan melompat saat lay-up adalah ....',
		options: [
			{
				key: 'A',
				text: 'Kelenturan jari',
				explanation:
					'Kelenturan jari bukan komponen utama untuk menghasilkan tolakan lompatan.'
			},
			{
				key: 'B',
				text: 'Daya ledak otot tungkai',
				explanation:
					'Benar. Daya ledak membantu menghasilkan kekuatan dalam waktu singkat saat melakukan tolakan.'
			},
			{
				key: 'C',
				text: 'Daya tahan statis leher',
				explanation:
					'Komponen tersebut tidak berperan utama dalam gerakan melompat.'
			},
			{
				key: 'D',
				text: 'Kelincahan jari tangan',
				explanation:
					'Kelincahan jari bukan faktor utama dalam tolakan kaki.'
			},
			{
				key: 'E',
				text: 'Daya tahan duduk',
				explanation:
					'Daya tahan duduk tidak berkaitan langsung dengan tolakan lay-up.'
			}
		],
		correctAnswer: 'B',
		solution: [
			'Lay-up melibatkan gerakan tolakan untuk mengangkat tubuh.',
			'Tolakan memerlukan kekuatan yang dikeluarkan dalam waktu singkat.',
			'Kemampuan tersebut disebut daya ledak atau power.'
		],
		conclusion:
			'Daya ledak otot tungkai membantu pemain menghasilkan tolakan yang kuat ketika melakukan lay-up.'
	},

	// =========================================================
	// 04 — ATLETIK: LARI ESTAFET
	// =========================================================
	{
		id: 25,
		topic: 'relay',
		topicLabel: 'Atletik: Lari Estafet',
		question:
			'Dalam lari estafet 4 × 100 meter, teknik pergantian tongkat tanpa melihat ke belakang disebut ....',
		options: [
			{
				key: 'A',
				text: 'Visual exchange',
				explanation:
					'Visual exchange dilakukan dengan melihat ke arah pelari yang memberikan tongkat.'
			},
			{
				key: 'B',
				text: 'Standing start',
				explanation:
					'Standing start merupakan teknik memulai lari dari posisi berdiri.'
			},
			{
				key: 'C',
				text: 'Crouch start',
				explanation:
					'Crouch start merupakan teknik start jongkok.'
			},
			{
				key: 'D',
				text: 'Non-visual exchange',
				explanation:
					'Benar. Non-visual exchange dilakukan tanpa penerima harus melihat ke belakang ketika menerima tongkat.'
			},
			{
				key: 'E',
				text: 'Flying finish',
				explanation:
					'Flying finish bukan istilah teknik pergantian tongkat.'
			}
		],
		correctAnswer: 'D',
		solution: [
			'Pelari penerima mulai berlari dan menyesuaikan kecepatannya.',
			'Penerima memberikan isyarat posisi tangan kepada pemberi tongkat.',
			'Tongkat diserahkan tanpa penerima harus menoleh ke belakang.'
		],
		conclusion:
			'Non-visual exchange merupakan teknik pergantian tongkat tanpa melihat ke belakang, yang umum digunakan dalam estafet 4 × 100 meter.'
	},
	{
		id: 26,
		topic: 'relay',
		topicLabel: 'Atletik: Lari Estafet',
		question:
			'Menurut aturan estafet 4 × 100 meter, pergantian tongkat harus dilakukan di dalam ....',
		options: [
			{
				key: 'A',
				text: 'Daerah start',
				explanation:
					'Daerah start merupakan tempat pelari pertama memulai perlombaan.'
			},
			{
				key: 'B',
				text: 'Zona pergantian tongkat sepanjang 30 meter',
				explanation:
					'Benar. Dalam aturan estafet 4 × 100 meter saat ini, zona pergantian tongkat memiliki panjang 30 meter.'
			},
			{
				key: 'C',
				text: 'Daerah bebas di luar lintasan',
				explanation:
					'Pergantian harus dilakukan sesuai zona yang ditentukan, bukan di luar lintasan.'
			},
			{
				key: 'D',
				text: 'Zona finis',
				explanation:
					'Zona finis bukan tempat pergantian tongkat.'
			},
			{
				key: 'E',
				text: 'Seluruh lintasan tanpa batas',
				explanation:
					'Pergantian tongkat tidak boleh dilakukan sembarangan di seluruh lintasan.'
			}
		],
		correctAnswer: 'B',
		solution: [
			'Setiap pergantian tongkat memiliki zona yang ditentukan.',
			'Pada estafet 4 × 100 meter, panjang zona pergantian adalah 30 meter.',
			'Tongkat harus berpindah tangan di dalam zona tersebut.'
		],
		conclusion:
			'Pergantian tongkat estafet 4 × 100 meter harus dilakukan di dalam zona pergantian sepanjang 30 meter.'
	},
	{
		id: 27,
		topic: 'relay',
		topicLabel: 'Atletik: Lari Estafet',
		question:
			'Ketika menerima tongkat dengan teknik non-visual, pelari penerima sebaiknya ....',
		options: [
			{
				key: 'A',
				text: 'Berhenti dan berbalik menghadap pemberi tongkat',
				explanation:
					'Berhenti dan berbalik tidak sesuai dengan teknik non-visual.'
			},
			{
				key: 'B',
				text: 'Mengulurkan tangan ke belakang sesuai isyarat tanpa menoleh',
				explanation:
					'Benar. Penerima mengulurkan tangan ke belakang sesuai aba-aba atau isyarat yang telah disepakati.'
			},
			{
				key: 'C',
				text: 'Menutup kedua tangan di depan dada',
				explanation:
					'Posisi tersebut tidak memudahkan penerimaan tongkat dari belakang.'
			},
			{
				key: 'D',
				text: 'Melompat ketika pemberi tongkat mendekat',
				explanation:
					'Melompat dapat mengganggu kecepatan dan keseimbangan pelari.'
			},
			{
				key: 'E',
				text: 'Melepaskan posisi tangan sebelum tongkat datang',
				explanation:
					'Tangan harus diposisikan untuk menerima tongkat dengan aman.'
			}
		],
		correctAnswer: 'B',
		solution: [
			'Penerima berlari dengan kecepatan yang disesuaikan.',
			'Penerima memberikan isyarat agar pemberi mengetahui kesiapan.',
			'Tangan diulurkan ke belakang untuk menerima tongkat.'
		],
		conclusion:
			'Penerima tongkat non-visual mengulurkan tangan ke belakang tanpa perlu menoleh.'
	},
	{
		id: 28,
		topic: 'relay',
		topicLabel: 'Atletik: Lari Estafet',
		question:
			'Hal yang perlu diperhatikan pelari pemberi tongkat ketika menyerahkan tongkat kepada rekannya adalah ....',
		options: [
			{
				key: 'A',
				text: 'Melempar tongkat dari jarak jauh',
				explanation:
					'Tongkat harus diserahkan langsung, bukan dilempar.'
			},
			{
				key: 'B',
				text: 'Mengurangi kecepatan secara tiba-tiba sebelum menyerahkan tongkat',
				explanation:
					'Perlambatan mendadak dapat mengganggu ritme pergantian.'
			},
			{
				key: 'C',
				text: 'Menjatuhkan tongkat agar mudah diambil',
				explanation:
					'Menjatuhkan tongkat bukan teknik penyerahan yang benar.'
			},
			{
				key: 'D',
				text: 'Menyerahkan tongkat dengan kontrol dan memastikan penerima siap',
				explanation:
					'Benar. Pemberi harus mengarahkan tongkat dengan tepat dan memastikan penerima dapat menggenggamnya.'
			},
			{
				key: 'E',
				text: 'Menyerahkan tongkat di luar zona pergantian',
				explanation:
					'Pergantian di luar zona dapat menyebabkan diskualifikasi.'
			}
		],
		correctAnswer: 'D',
		solution: [
			'Pemberi dan penerima harus menjaga koordinasi kecepatan.',
			'Pemberi memberikan isyarat dan mengarahkan tongkat ke tangan penerima.',
			'Penyerahan dilakukan dengan kontrol di dalam zona pergantian.'
		],
		conclusion:
			'Pemberi tongkat harus menyerahkan tongkat secara terkontrol kepada penerima yang telah siap.'
	},
	{
		id: 29,
		topic: 'relay',
		topicLabel: 'Atletik: Lari Estafet',
		question:
			'Dalam menyusun urutan pelari estafet 4 × 100 meter, faktor yang paling tepat untuk dipertimbangkan adalah ....',
		options: [
			{
				key: 'A',
				text: 'Kemampuan dan karakteristik setiap pelari serta kebutuhan lintasan',
				explanation:
					'Benar. Penempatan pelari mempertimbangkan kecepatan, kemampuan berlari di tikungan, dan kemampuan pergantian tongkat.'
			},
			{
				key: 'B',
				text: 'Urutan berdasarkan tinggi badan saja',
				explanation:
					'Tinggi badan bukan satu-satunya dasar penentuan urutan pelari.'
			},
			{
				key: 'C',
				text: 'Urutan berdasarkan usia paling tua',
				explanation:
					'Usia bukan faktor utama dalam strategi penyusunan tim.'
			},
			{
				key: 'D',
				text: 'Semua pelari harus memiliki kemampuan yang sama persis',
				explanation:
					'Setiap pelari dapat memiliki keunggulan berbeda yang perlu dimanfaatkan.'
			},
			{
				key: 'E',
				text: 'Pelari tercepat selalu harus menjadi pelari pertama',
				explanation:
					'Pelari tercepat tidak selalu harus ditempatkan pertama; strategi tim perlu mempertimbangkan keseluruhan kemampuan.'
			}
		],
		correctAnswer: 'A',
		solution: [
			'Pelari pertama harus mampu melakukan start dengan baik.',
			'Pelari yang berlari di tikungan perlu memiliki kemampuan yang sesuai.',
			'Pelari terakhir perlu memiliki kemampuan menyelesaikan perlombaan dengan baik.',
			'Pergantian tongkat juga harus menjadi pertimbangan dalam menyusun urutan.'
		],
		conclusion:
			'Strategi susunan pelari estafet harus mempertimbangkan keunggulan dan kebutuhan setiap posisi.'
	},
	{
		id: 30,
		topic: 'relay',
		topicLabel: 'Atletik: Lari Estafet',
		question:
			'Salah satu aturan penting dalam lari estafet adalah ....',
		options: [
			{
				key: 'A',
				text: 'Tongkat boleh dilempar kepada pelari berikutnya',
				explanation:
					'Tongkat tidak boleh dilempar; penyerahan harus dilakukan dengan tangan.'
			},
			{
				key: 'B',
				text: 'Pelari boleh keluar lintasan untuk memperpendek jarak',
				explanation:
					'Pelari harus mematuhi aturan lintasan.'
			},
			{
				key: 'C',
				text: 'Tongkat harus dibawa dan diserahkan sesuai aturan zona pergantian',
				explanation:
					'Benar. Tongkat harus dibawa oleh pelari dan diserahkan di dalam zona pergantian yang ditentukan.'
			},
			{
				key: 'D',
				text: 'Pelari boleh menerima tongkat sebelum memasuki zona',
				explanation:
					'Pergantian di luar zona yang ditentukan dapat menyebabkan diskualifikasi.'
			},
			{
				key: 'E',
				text: 'Pelari boleh mengganti urutan sesuka hati ketika lomba berlangsung',
				explanation:
					'Tim harus mengikuti urutan pelari yang telah ditentukan.'
			}
		],
		correctAnswer: 'C',
		solution: [
			'Setiap anggota tim membawa tongkat pada bagian larinya.',
			'Pergantian tongkat dilakukan secara langsung.',
			'Pergantian harus berlangsung di zona yang ditentukan oleh peraturan.'
		],
		conclusion:
			'Pelari estafet wajib membawa dan menyerahkan tongkat sesuai ketentuan zona pergantian.'
	},
	{
		id: 31,
		topic: 'relay',
		topicLabel: 'Atletik: Lari Estafet',
		question:
			'Teknik penerimaan tongkat yang efektif dalam estafet 4 × 100 meter adalah ....',
		options: [
			{
				key: 'A',
				text: 'Penerima berhenti total sebelum tongkat diberikan',
				explanation:
					'Berhenti total dapat menghambat kecepatan tim.'
			},
			{
				key: 'B',
				text: 'Penerima berlari dengan kecepatan yang sesuai dan mengulurkan tangan berdasarkan isyarat',
				explanation:
					'Benar. Teknik ini membantu menjaga kelancaran pergantian tongkat.'
			},
			{
				key: 'C',
				text: 'Penerima berlari berlawanan arah',
				explanation:
					'Gerakan tersebut tidak sesuai dengan arah perlombaan.'
			},
			{
				key: 'D',
				text: 'Penerima menunggu di luar lintasan',
				explanation:
					'Penerima harus berada pada posisi yang sesuai dengan aturan lintasan dan zona pergantian.'
			},
			{
				key: 'E',
				text: 'Penerima mengulurkan kedua tangan ke depan',
				explanation:
					'Posisi ini tidak sesuai dengan teknik penerimaan non-visual dari belakang.'
			}
		],
		correctAnswer: 'B',
		solution: [
			'Penerima mulai berlari untuk menyesuaikan kecepatan dengan pemberi.',
			'Penerima menggunakan isyarat yang telah disepakati.',
			'Tangan diulurkan pada posisi yang tepat agar tongkat dapat diterima dengan lancar.'
		],
		conclusion:
			'Penerimaan tongkat yang efektif membutuhkan kecepatan yang selaras, isyarat, dan posisi tangan yang tepat.'
	},
	{
		id: 32,
		topic: 'relay',
		topicLabel: 'Atletik: Lari Estafet',
		question:
			'Cara memegang tongkat estafet yang baik agar mudah dibawa dan diserahkan adalah ....',
		options: [
			{
				key: 'A',
				text: 'Menggenggam terlalu kuat hingga tangan kaku',
				explanation:
					'Genggaman yang terlalu kaku dapat mengganggu gerakan tangan saat berlari.'
			},
			{
				key: 'B',
				text: 'Memegang ujung tongkat dengan dua tangan sekaligus',
				explanation:
					'Tongkat umumnya dibawa menggunakan satu tangan selama berlari.'
			},
			{
				key: 'C',
				text: 'Membiarkan tongkat terlepas dari telapak tangan',
				explanation:
					'Pegangan yang tidak aman meningkatkan risiko tongkat terjatuh.'
			},
			{
				key: 'D',
				text: 'Menggenggam tongkat dengan nyaman dan mantap menggunakan satu tangan',
				explanation:
					'Benar. Pegangan yang nyaman dan mantap membantu mengontrol tongkat tanpa menghambat gerakan lari.'
			},
			{
				key: 'E',
				text: 'Menjepit tongkat di antara kedua lengan',
				explanation:
					'Cara tersebut tidak sesuai dengan teknik membawa tongkat estafet.'
			}
		],
		correctAnswer: 'D',
		solution: [
			'Tongkat harus dipegang dengan aman agar tidak terlepas.',
			'Genggaman tidak perlu terlalu kaku sehingga gerakan tangan tetap alami.',
			'Posisi pegangan harus memudahkan proses penyerahan kepada pelari berikutnya.'
		],
		conclusion:
			'Pegangan tongkat yang nyaman dan mantap membantu menjaga kontrol selama berlari dan ketika melakukan pergantian.'
	},

	// =========================================================
	// 05 — RENANG GAYA DADA
	// =========================================================
	{
		id: 33,
		topic: 'breaststroke',
		topicLabel: 'Renang Gaya Dada',
		question:
		'Pada renang gaya dada, urutan gerakan kaki yang benar adalah ....',
		options: [
			{
				key: 'A',
				text: 'Kedua kaki bergerak bergantian seperti berjalan',
				explanation:
					'Gerakan bergantian bukan ciri tendangan kaki gaya dada.'
			},
			{
				key: 'B',
				text: 'Kaki diluruskan terus-menerus tanpa gerakan pemulihan',
				explanation:
					'Gerakan kaki gaya dada memiliki fase pemulihan dan dorongan.'
			},
			{
				key: 'C',
				text: 'Tumit ditarik mendekati pinggul, telapak kaki diputar ke luar, lalu kaki menendang dan merapat',
				explanation:
					'Benar. Urutan tersebut menggambarkan gerakan tendangan kaki gaya dada.'
			},
			{
				key: 'D',
				text: 'Kedua kaki dibuka ke samping tanpa menutup kembali',
				explanation:
					'Kaki perlu kembali merapat untuk menyelesaikan satu siklus tendangan.'
			},
			{
				key: 'E',
				text: 'Kedua lutut selalu dikunci selama berenang',
				explanation:
					'Lutut perlu menekuk pada fase pemulihan gerakan kaki.'
			}
		],
		correctAnswer: 'C',
		solution: [
			'Fase pemulihan dimulai dengan menarik tumit mendekati pinggul.',
			'Telapak kaki diputar ke luar untuk mempersiapkan dorongan.',
			'Kedua kaki menendang ke arah luar dan belakang, kemudian merapat kembali.'
		],
		conclusion:
			'Tendangan gaya dada terdiri atas fase menarik tumit, memutar telapak kaki, menendang, dan merapatkan kaki.'
	},
	{
		id: 34,
		topic: 'breaststroke',
		topicLabel: 'Renang Gaya Dada',
		question:
		'Pada renang gaya dada, pengambilan napas yang tepat dilakukan ketika ....',
		options: [
			{
				key: 'A',
				text: 'Kepala terangkat ke permukaan saat gerakan tarikan lengan',
				explanation:
					'Benar. Gerakan tarikan lengan membantu mengangkat bahu dan kepala sehingga mulut dapat mengambil udara.'
			},
			{
				key: 'B',
				text: 'Kepala selalu berada di bawah air',
				explanation:
					'Jika kepala terus berada di bawah air, perenang tidak dapat mengambil udara melalui mulut.'
			},
			{
				key: 'C',
				text: 'Kaki sedang melakukan pemulihan tanpa gerakan lengan',
				explanation:
					'Pengambilan napas gaya dada umumnya dikoordinasikan dengan tarikan lengan.'
			},
			{
				key: 'D',
				text: 'Tubuh berhenti bergerak sepenuhnya',
				explanation:
					'Perenang tetap perlu menjaga kesinambungan gerakan.'
			},
			{
				key: 'E',
				text: 'Kepala diputar jauh ke samping',
				explanation:
					'Gaya dada menggunakan gerakan kepala ke atas, bukan memutar jauh ke samping.'
			}
		],
		correctAnswer: 'A',
		solution: [
			'Lengan melakukan gerakan tarikan ke arah dada.',
			'Bahu dan kepala terangkat sehingga mulut berada di atas permukaan air.',
			'Perenang mengambil udara melalui mulut sebelum kembali memasukkan wajah ke air.'
		],
		conclusion:
			'Pengambilan napas gaya dada dilakukan saat kepala terangkat mengikuti gerakan tarikan lengan.'
	},
	{
		id: 35,
		topic: 'breaststroke',
		topicLabel: 'Renang Gaya Dada',
		question:
		'Gerakan lengan dalam renang gaya dada yang benar adalah ....',
		options: [
			{
				key: 'A',
				text: 'Mengayun bergantian seperti gaya bebas',
				explanation:
					'Gerakan bergantian merupakan ciri gaya bebas, bukan gaya dada.'
			},
			{
				key: 'B',
				text: 'Menarik kedua lengan ke samping, kemudian menyatukannya kembali di depan dada',
				explanation:
					'Benar. Kedua lengan bergerak secara bersamaan dan simetris.'
			},
			{
				key: 'C',
				text: 'Menggerakkan satu lengan saja sepanjang lintasan',
				explanation:
					'Gaya dada menggunakan gerakan kedua lengan secara bersamaan.'
			},
			{
				key: 'D',
				text: 'Mengayun kedua lengan secara bergantian ke atas',
				explanation:
					'Gerakan tersebut bukan pola gerakan lengan gaya dada.'
			},
			{
				key: 'E',
				text: 'Menahan kedua lengan di belakang tubuh',
				explanation:
					'Gerakan tersebut tidak menghasilkan pola tarikan lengan gaya dada.'
			}
		],
		correctAnswer: 'B',
		solution: [
			'Kedua tangan berada di depan tubuh.',
			'Lengan melakukan gerakan menarik ke samping dan sedikit ke belakang.',
			'Kedua tangan kembali disatukan ke arah depan untuk memulai siklus berikutnya.'
		],
		conclusion:
			'Gerakan lengan gaya dada dilakukan secara bersamaan, simetris, dan kembali ke posisi depan.'
	},
	{
		id: 36,
		topic: 'breaststroke',
		topicLabel: 'Renang Gaya Dada',
		question:
		'Seorang perenang gaya dada sering kehilangan ritme karena gerakan lengan dan kaki dilakukan secara bersamaan tanpa urutan yang jelas. Kesalahan utama tersebut adalah ....',
		options: [
			{
				key: 'A',
				text: 'Mengatur koordinasi gerakan dengan benar',
				explanation:
					'Koordinasi yang benar justru diperlukan agar gerakan lebih efisien.'
			},
			{
				key: 'B',
				text: 'Mengambil napas ketika kepala terangkat',
				explanation:
					'Pengambilan napas saat kepala terangkat merupakan teknik yang benar.'
			},
			{
				key: 'C',
				text: 'Merapatkan kedua kaki setelah tendangan',
				explanation:
					'Gerakan tersebut merupakan bagian dari teknik kaki gaya dada.'
			},
			{
				key: 'D',
				text: 'Melakukan gerakan lengan dan kaki tanpa sinkronisasi',
				explanation:
					'Benar. Gerakan yang tidak terkoordinasi dapat mengganggu ritme dan mengurangi efisiensi renang.'
			},
			{
				key: 'E',
				text: 'Menghembuskan napas di dalam air',
				explanation:
					'Menghembuskan napas di dalam air merupakan bagian dari teknik pernapasan yang benar.'
			}
		],
		correctAnswer: 'D',
		solution: [
			'Renang gaya dada memerlukan urutan gerakan yang teratur.',
			'Tarikan lengan, pengambilan napas, pemulihan, dan tendangan kaki harus saling terkoordinasi.',
			'Gerakan yang tidak sinkron dapat menghambat laju tubuh.'
		],
		conclusion:
			'Koordinasi yang tidak tepat antara lengan, kaki, dan pernapasan dapat mengurangi efisiensi renang gaya dada.'
	},
	{
		id: 37,
		topic: 'breaststroke',
		topicLabel: 'Renang Gaya Dada',
		question:
		'Peran utama gerakan kaki dalam renang gaya dada adalah ....',
		options: [
			{
				key: 'A',
				text: 'Menghasilkan dorongan untuk membantu tubuh bergerak maju',
				explanation:
					'Benar. Tendangan kaki memberikan dorongan utama untuk membantu perenang bergerak maju.'
			},
			{
				key: 'B',
				text: 'Menghentikan gerakan tubuh di dalam air',
				explanation:
					'Tendangan kaki bertujuan membantu pergerakan, bukan menghentikannya.'
			},
			{
				key: 'C',
				text: 'Mengangkat kedua tangan ke atas',
				explanation:
					'Gerakan kaki tidak berfungsi mengangkat tangan.'
			},
			{
				key: 'D',
				text: 'Menggantikan seluruh gerakan lengan',
				explanation:
					'Gerakan kaki dan lengan saling melengkapi, bukan saling menggantikan.'
			},
			{
				key: 'E',
				text: 'Membuat tubuh selalu tenggelam',
				explanation:
					'Tendangan yang tepat membantu perenang bergerak maju dengan posisi tubuh lebih terkontrol.'
			}
		],
		correctAnswer: 'A',
		solution: [
			'Kedua kaki melakukan gerakan menendang ke arah luar dan belakang.',
			'Gerakan tersebut memberikan dorongan terhadap air.',
			'Dorongan air membantu tubuh bergerak ke depan.'
		],
		conclusion:
			'Gerakan kaki gaya dada berfungsi menghasilkan dorongan agar tubuh bergerak maju.'
	},
	{
		id: 38,
		topic: 'breaststroke',
		topicLabel: 'Renang Gaya Dada',
		question:
		'Jika gerakan tarikan lengan gaya dada dilakukan terlalu lebar dan tidak terkontrol, akibat yang mungkin terjadi adalah ....',
		options: [
			{
				key: 'A',
				text: 'Hambatan air meningkat dan gerakan menjadi kurang efisien',
				explanation:
					'Benar. Gerakan yang terlalu lebar dapat meningkatkan hambatan dan mengganggu koordinasi.'
			},
			{
				key: 'B',
				text: 'Kecepatan selalu meningkat tanpa batas',
				explanation:
					'Gerakan yang terlalu lebar tidak menjamin peningkatan kecepatan.'
			},
			{
				key: 'C',
				text: 'Tubuh tidak lagi memerlukan gerakan kaki',
				explanation:
					'Gerakan kaki tetap diperlukan untuk menghasilkan dorongan.'
			},
			{
				key: 'D',
				text: 'Pernapasan tidak lagi dibutuhkan',
				explanation:
					'Perenang tetap memerlukan pengaturan pernapasan.'
			},
			{
				key: 'E',
				text: 'Tubuh otomatis berada dalam posisi paling streamline',
				explanation:
					'Gerakan yang terlalu lebar justru dapat mengganggu posisi tubuh yang efisien.'
			}
		],
		correctAnswer: 'A',
		solution: [
			'Gerakan lengan perlu disesuaikan dengan teknik gaya dada.',
			'Tarikan yang terlalu lebar dapat menambah hambatan air.',
			'Gerakan yang terkontrol membantu mempertahankan posisi tubuh dan ritme.'
		],
		conclusion:
			'Gerakan lengan yang efisien membantu mengurangi hambatan air dan menjaga kelancaran renang.'
	},
	{
		id: 39,
		topic: 'breaststroke',
		topicLabel: 'Renang Gaya Dada',
		question:
		'Cara mengatur pernapasan yang tepat dalam renang gaya dada adalah ....',
		options: [
			{
				key: 'A',
				text: 'Menahan napas sepanjang lintasan',
				explanation:
					'Menahan napas terus-menerus bukan cara pengaturan pernapasan yang tepat.'
			},
			{
				key: 'B',
				text: 'Mengambil napas melalui hidung ketika wajah berada di dalam air',
				explanation:
					'Pengambilan napas umumnya dilakukan melalui mulut ketika kepala terangkat.'
			},
			{
				key: 'C',
				text: 'Mengambil napas melalui mulut saat kepala terangkat dan menghembuskannya ketika wajah kembali di air',
				explanation:
					'Benar. Pola tersebut membantu menjaga ritme pernapasan selama berenang.'
			},
			{
				key: 'D',
				text: 'Mengambil napas hanya setelah selesai berenang',
				explanation:
					'Perenang membutuhkan pengaturan napas selama melakukan aktivitas.'
			},
			{
				key: 'E',
				text: 'Memutar kepala jauh ke belakang setiap kali mengambil napas',
				explanation:
					'Gerakan tersebut dapat mengganggu posisi tubuh.'
			}
		],
		correctAnswer: 'C',
		solution: [
			'Ketika kepala terangkat, mulut berada di atas permukaan air.',
			'Perenang mengambil udara melalui mulut.',
			'Ketika wajah kembali ke air, udara dihembuskan secara teratur.'
		],
		conclusion:
			'Pernapasan gaya dada dilakukan dengan mengambil udara saat kepala terangkat dan menghembuskannya ketika wajah berada di air.'
	},
	{
		id: 40,
		topic: 'breaststroke',
		topicLabel: 'Renang Gaya Dada',
		question:
		'Saat berenang gaya dada, pinggul seorang perenang sering turun terlalu dalam sehingga posisi tubuh kurang mendatar. Salah satu penyebab yang mungkin adalah ....',
		options: [
			{
				key: 'A',
				text: 'Posisi kepala terlalu terangkat dan tubuh tidak berada dalam posisi streamline',
				explanation:
					'Benar. Kepala yang terlalu terangkat dapat mengubah posisi tubuh dan menyebabkan pinggul turun.'
			},
			{
				key: 'B',
				text: 'Perenang menghembuskan napas di dalam air',
				explanation:
					'Menghembuskan napas di dalam air merupakan bagian dari teknik yang benar.'
			},
			{
				key: 'C',
				text: 'Kedua kaki merapat setelah melakukan tendangan',
				explanation:
					'Merapatkan kaki merupakan bagian dari gerakan gaya dada.'
			},
			{
				key: 'D',
				text: 'Kedua tangan kembali ke depan setelah tarikan',
				explanation:
					'Gerakan tersebut merupakan bagian dari pemulihan lengan.'
			},
			{
				key: 'E',
				text: 'Perenang menjaga gerakan tetap terkoordinasi',
				explanation:
					'Koordinasi yang baik membantu mempertahankan posisi tubuh.'
			}
		],
		correctAnswer: 'A',
		solution: [
			'Posisi tubuh yang mendatar membantu mengurangi hambatan air.',
			'Kepala yang terlalu tinggi dapat membuat posisi pinggul dan kaki turun.',
			'Perenang perlu menjaga kepala, punggung, dan pinggul dalam posisi yang lebih seimbang.'
		],
		conclusion:
			'Posisi kepala yang terlalu terangkat dapat menyebabkan pinggul turun dan meningkatkan hambatan air.'
	}
];
