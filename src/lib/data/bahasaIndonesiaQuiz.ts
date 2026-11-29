export type BahasaIndonesiaQuizOption = {
	key: 'A' | 'B' | 'C' | 'D' | 'E';
	text: string;
	explanation: string;
};

export type BahasaIndonesiaQuizQuestion = {
	id: number;
	topic: 'argumentation' | 'news' | 'short-story';
	topicLabel: string;
	question: string;
	options: BahasaIndonesiaQuizOption[];
	correctAnswer: BahasaIndonesiaQuizOption['key'];
	solution: string[];
	conclusion: string;
};

const baseBahasaIndonesiaQuiz: BahasaIndonesiaQuizQuestion[] = [
	// =====================================================
	// BAB 1 — TEKS ARGUMENTASI DAN POSTER (12 SOAL)
	// =====================================================
	{
		id: 1,
		topic: 'argumentation',
		topicLabel: 'Teks Argumentasi',
		question: 'Tujuan utama teks argumentasi adalah ....',
		options: [
			{ key: 'A', text: 'Menghibur pembaca melalui cerita khayalan', explanation: 'Cerita khayalan lebih berkaitan dengan teks fiksi, bukan tujuan utama argumentasi.' },
			{ key: 'B', text: 'Meyakinkan pembaca melalui pendapat dan bukti', explanation: 'Benar. Argumentasi menyampaikan pendapat yang diperkuat alasan logis dan bukti.' },
			{ key: 'C', text: 'Menggambarkan suatu objek secara terperinci', explanation: 'Menggambarkan objek secara terperinci merupakan ciri teks deskripsi.' },
			{ key: 'D', text: 'Menceritakan pengalaman secara kronologis', explanation: 'Menceritakan pengalaman secara berurutan lebih dekat dengan teks narasi.' }
		],
		correctAnswer: 'B',
		solution: [
			'Teks argumentasi berisi pendapat atau pandangan penulis mengenai suatu persoalan.',
			'Pendapat tersebut harus didukung alasan yang logis, fakta, data, atau contoh yang relevan.',
			'Bukti digunakan agar pembaca dapat memahami dan mempertimbangkan pendapat penulis.'
		],
		conclusion: 'Tujuan teks argumentasi adalah meyakinkan pembaca melalui pendapat yang didukung alasan dan bukti.'
	},
	{
		id: 2,
		topic: 'argumentation',
		topicLabel: 'Teks Argumentasi',
		question: 'Berikut yang termasuk contoh sumber pangan lokal Indonesia adalah ....',
		options: [
			{ key: 'A', text: 'Sagu, singkong, dan jagung', explanation: 'Benar. Ketiganya merupakan sumber pangan yang dapat ditemukan dan dimanfaatkan di berbagai daerah Indonesia.' },
			{ key: 'B', text: 'Gandum, zaitun, dan quinoa', explanation: 'Ketiganya bukan contoh utama pangan lokal yang dibahas dalam materi.' },
			{ key: 'C', text: 'Keju, mentega, dan yoghurt', explanation: 'Ketiganya merupakan produk olahan, bukan contoh sumber pangan lokal berupa bahan pokok dalam materi.' },
			{ key: 'D', text: 'Cokelat, kopi, dan teh', explanation: 'Ketiganya merupakan komoditas pangan atau minuman, tetapi bukan contoh sumber karbohidrat lokal yang dimaksud.' }
		],
		correctAnswer: 'A',
		solution: [
			'Bab 1 membahas keberagaman pangan lokal sebagai salah satu pendukung ketahanan pangan.',
			'Sagu, singkong, dan jagung dapat menjadi sumber karbohidrat selain beras.',
			'Pemanfaatannya dapat membantu masyarakat mengenal sumber pangan yang beragam.'
		],
		conclusion: 'Sagu, singkong, dan jagung merupakan contoh sumber pangan lokal Indonesia.'
	},
	{
		id: 3,
		topic: 'argumentation',
		topicLabel: 'Teks Argumentasi',
		question: 'Ketahanan pangan tidak hanya berkaitan dengan jumlah makanan yang tersedia, tetapi juga ....',
		options: [
			{ key: 'A', text: 'Makanan yang harus berasal dari luar negeri', explanation: 'Ketahanan pangan tidak mensyaratkan bahwa pangan harus berasal dari luar negeri.' },
			{ key: 'B', text: 'Makanan yang memiliki harga paling mahal', explanation: 'Harga mahal bukan ukuran ketahanan pangan.' },
			{ key: 'C', text: 'Mutu, keamanan, keberagaman, gizi, dan keterjangkauan pangan', explanation: 'Benar. Ketahanan pangan mencakup ketersediaan, akses, mutu, keamanan, keberagaman, dan keterjangkauan.' },
			{ key: 'D', text: 'Konsumsi satu jenis bahan pokok saja', explanation: 'Ketergantungan pada satu bahan pokok justru dapat meningkatkan kerentanan pangan.' }
		],
		correctAnswer: 'C',
		solution: [
			'Ketahanan pangan merupakan kondisi terpenuhinya kebutuhan pangan masyarakat.',
			'Pangan harus tersedia dalam jumlah dan mutu yang cukup, aman, beragam, bergizi, merata, serta terjangkau.',
			'Karena itu, jumlah pangan saja belum cukup untuk menggambarkan ketahanan pangan.'
		],
		conclusion: 'Ketahanan pangan mencakup ketersediaan, mutu, keamanan, keberagaman, gizi, pemerataan, dan keterjangkauan pangan.'
	},
	{
		id: 4,
		topic: 'argumentation',
		topicLabel: 'Teks Argumentasi',
		question: 'Perhatikan paragraf berikut!\n\n“Singkong dapat menjadi sumber pangan alternatif. Tanaman ini mudah ditemukan di berbagai daerah. Singkong juga dapat diolah menjadi berbagai makanan.”\n\nJenis paragraf tersebut adalah ....',
		options: [
			{ key: 'A', text: 'Induktif', explanation: 'Paragraf induktif menempatkan gagasan utama di bagian akhir.' },
			{ key: 'B', text: 'Campuran', explanation: 'Paragraf campuran biasanya menyampaikan gagasan utama di awal dan menegaskannya kembali di akhir.' },
			{ key: 'C', text: 'Naratif', explanation: 'Paragraf tersebut tidak menceritakan rangkaian peristiwa.' },
			{ key: 'D', text: 'Deduktif', explanation: 'Benar. Gagasan umum disampaikan di awal, kemudian dijelaskan oleh kalimat berikutnya.' }
		],
		correctAnswer: 'D',
		solution: [
			'Kalimat pertama menyampaikan gagasan umum tentang singkong sebagai sumber pangan alternatif.',
			'Kalimat kedua dan ketiga menjelaskan ketersediaan serta pemanfaatan singkong.',
			'Gagasan utama berada di awal paragraf sehingga paragraf termasuk deduktif.'
		],
		conclusion: 'Paragraf deduktif menempatkan ide pokok di awal, kemudian diikuti kalimat penjelas.'
	},
	{
		id: 5,
		topic: 'argumentation',
		topicLabel: 'Teks Argumentasi',
		question: 'Kalimat berikut yang termasuk fakta adalah ....',
		options: [
			{ key: 'A', text: 'Menurut saya, sagu adalah makanan paling lezat.', explanation: 'Kalimat tersebut menyampaikan penilaian pribadi sehingga termasuk opini.' },
			{ key: 'B', text: 'Singkong dapat diolah menjadi berbagai jenis makanan.', explanation: 'Benar. Pernyataan tersebut dapat diperiksa melalui contoh pengolahan singkong.' },
			{ key: 'C', text: 'Seharusnya semua orang mengonsumsi sagu.', explanation: 'Kata seharusnya menunjukkan saran atau pendapat.' },
			{ key: 'D', text: 'Pangan lokal pasti lebih enak daripada pangan lainnya.', explanation: 'Kata lebih enak menunjukkan penilaian subjektif.' }
		],
		correctAnswer: 'B',
		solution: [
			'Fakta merupakan informasi yang dapat diperiksa atau dibuktikan kebenarannya.',
			'Pernyataan bahwa singkong dapat diolah menjadi berbagai makanan dapat dibuktikan melalui contoh produk olahannya.',
			'Pilihan lainnya berisi penilaian atau saran pribadi.'
		],
		conclusion: 'Fakta dapat dibuktikan, sedangkan opini berisi pendapat, penilaian, atau saran.'
	},
	{
		id: 6,
		topic: 'argumentation',
		topicLabel: 'Teks Argumentasi',
		question: 'Kata yang menunjukkan pendapat atau penilaian pribadi adalah ....',
		options: [
			{ key: 'A', text: 'Berdasarkan hasil pengamatan', explanation: 'Frasa tersebut menunjukkan adanya dasar pengamatan yang dapat diperiksa.' },
			{ key: 'B', text: 'Pada tanggal 12 November', explanation: 'Keterangan tanggal merupakan informasi waktu yang dapat diverifikasi.' },
			{ key: 'C', text: 'Menurut saya', explanation: 'Benar. Ungkapan ini secara langsung menunjukkan pandangan pribadi.' },
			{ key: 'D', text: 'Sebanyak 25 peserta', explanation: 'Informasi jumlah peserta dapat diperiksa melalui data kegiatan.' }
		],
		correctAnswer: 'C',
		solution: [
			'Opini merupakan pendapat atau penilaian seseorang.',
			'Ungkapan “menurut saya” menunjukkan bahwa pernyataan berasal dari pandangan pribadi.',
			'Namun, penentuan fakta atau opini tetap harus memperhatikan isi kalimat secara keseluruhan.'
		],
		conclusion: '“Menurut saya” merupakan salah satu penanda umum bahwa sebuah kalimat menyampaikan opini.'
	},
	{
		id: 7,
		topic: 'argumentation',
		topicLabel: 'Teks Argumentasi',
		question: 'Konjungsi koordinatif adalah konjungsi yang menghubungkan ....',
		options: [
			{ key: 'A', text: 'Unsur-unsur yang memiliki kedudukan setara', explanation: 'Benar. Konjungsi koordinatif menghubungkan unsur yang kedudukannya setara.' },
			{ key: 'B', text: 'Kalimat utama dengan judul', explanation: 'Konjungsi tidak berfungsi menghubungkan kalimat utama dengan judul.' },
			{ key: 'C', text: 'Dua paragraf yang tidak berkaitan', explanation: 'Konjungsi seharusnya menghubungkan unsur yang memiliki hubungan makna.' },
			{ key: 'D', text: 'Kata dengan tanda baca saja', explanation: 'Konjungsi merupakan kata penghubung, bukan tanda baca.' }
		],
		correctAnswer: 'A',
		solution: [
			'Konjungsi koordinatif menghubungkan dua unsur atau lebih yang memiliki kedudukan setara.',
			'Contohnya adalah dan, atau, tetapi, serta melainkan.',
			'Hubungan yang dibentuk dapat berupa penambahan, pilihan, maupun perlawanan.'
		],
		conclusion: 'Konjungsi koordinatif menghubungkan unsur bahasa yang kedudukannya setara.'
	},
	{
		id: 8,
		topic: 'argumentation',
		topicLabel: 'Teks Argumentasi',
		question: 'Penggunaan kata “melainkan” yang tepat terdapat pada kalimat ....',
		options: [
			{ key: 'A', text: 'Saya membeli beras melainkan sayur.', explanation: 'Kalimat tersebut tidak memiliki pola pertentangan atau koreksi yang tepat.' },
			{ key: 'B', text: 'Mereka belajar melainkan membaca buku.', explanation: 'Hubungan kedua kegiatan tersebut tidak menunjukkan pola koreksi yang tepat.' },
			{ key: 'C', text: 'Kami pergi ke sekolah melainkan pada pagi hari.', explanation: 'Penggunaan melainkan tidak tepat karena tidak mengoreksi unsur sebelumnya.' },
			{ key: 'D', text: 'Kegiatan itu bukan berlangsung di aula, melainkan di lapangan.', explanation: 'Benar. Melainkan mengoreksi atau mengganti informasi yang disebutkan sebelumnya.' }
		],
		correctAnswer: 'D',
		solution: [
			'Melainkan merupakan konjungsi koordinatif yang dapat menyatakan perlawanan atau koreksi.',
			'Kata tersebut lazim digunakan dalam pola “bukan ..., melainkan ...”.',
			'Pada pilihan D, lokasi kegiatan dikoreksi dari aula menjadi lapangan.'
		],
		conclusion: 'Melainkan tepat digunakan untuk mengoreksi atau mengganti unsur sebelumnya, terutama dalam pola bukan ..., melainkan ....'
	},
	{
		id: 9,
		topic: 'argumentation',
		topicLabel: 'Teks Argumentasi',
		question: 'Perbedaan kohesi dan koherensi yang tepat adalah ....',
		options: [
			{ key: 'A', text: 'Kohesi adalah isi cerita, sedangkan koherensi adalah judul', explanation: 'Kedua istilah tersebut tidak memiliki pengertian seperti itu.' },
			{ key: 'B', text: 'Kohesi berkaitan dengan bentuk bahasa, sedangkan koherensi berkaitan dengan hubungan makna', explanation: 'Benar. Kohesi menghubungkan unsur bahasa, sedangkan koherensi membangun kepaduan makna.' },
			{ key: 'C', text: 'Kohesi adalah pendapat, sedangkan koherensi adalah fakta', explanation: 'Fakta dan opini merupakan jenis isi pernyataan, bukan pengertian kohesi dan koherensi.' },
			{ key: 'D', text: 'Keduanya hanya digunakan dalam teks berita', explanation: 'Kohesi dan koherensi dapat ditemukan dalam berbagai jenis teks.' }
		],
		correctAnswer: 'B',
		solution: [
			'Kohesi berkaitan dengan keterkaitan bentuk bahasa, seperti kata ganti, pengulangan, dan konjungsi.',
			'Koherensi berkaitan dengan hubungan logis antargagasan.',
			'Keduanya membuat teks menjadi padu dan mudah dipahami.'
		],
		conclusion: 'Kohesi adalah kepaduan bentuk bahasa, sedangkan koherensi adalah kepaduan makna.'
	},
	{
		id: 10,
		topic: 'argumentation',
		topicLabel: 'Teks Argumentasi',
		question: 'Tujuan utama poster persuasi adalah ....',
		options: [
			{ key: 'A', text: 'Menyampaikan cerita panjang', explanation: 'Poster tidak dirancang untuk menyampaikan cerita panjang.' },
			{ key: 'B', text: 'Menampilkan seluruh isi buku', explanation: 'Poster menyampaikan informasi secara ringkas, bukan menggantikan isi buku.' },
			{ key: 'C', text: 'Mengajak atau memengaruhi pembaca melakukan sesuatu', explanation: 'Benar. Poster persuasi bertujuan memengaruhi sikap atau tindakan pembaca.' },
			{ key: 'D', text: 'Menyampaikan pendapat tanpa tujuan', explanation: 'Poster dibuat dengan tujuan komunikasi yang jelas.' }
		],
		correctAnswer: 'C',
		solution: [
			'Poster persuasi menggunakan tulisan dan visual untuk menarik perhatian pembaca.',
			'Pesan di dalamnya dirancang untuk mengajak, memengaruhi, atau mendorong tindakan tertentu.',
			'Contohnya mengajak masyarakat mengonsumsi pangan lokal.'
		],
		conclusion: 'Poster persuasi bertujuan mengajak atau memengaruhi pembaca melalui pesan yang singkat dan menarik.'
	},
	{
		id: 11,
		topic: 'argumentation',
		topicLabel: 'Teks Argumentasi',
		question: 'Poster yang berisi ajakan menjaga kebersihan lingkungan termasuk jenis poster ....',
		options: [
			{ key: 'A', text: 'Niaga', explanation: 'Poster niaga bertujuan menawarkan barang atau jasa.' },
			{ key: 'B', text: 'Kegiatan', explanation: 'Poster kegiatan berisi informasi mengenai acara atau aktivitas tertentu.' },
			{ key: 'C', text: 'Komersial', explanation: 'Poster komersial berorientasi pada promosi atau kepentingan perdagangan.' },
			{ key: 'D', text: 'Layanan masyarakat', explanation: 'Benar. Ajakan menjaga kebersihan merupakan pesan untuk kepentingan umum.' }
		],
		correctAnswer: 'D',
		solution: [
			'Poster layanan masyarakat menyampaikan pesan yang bermanfaat bagi masyarakat luas.',
			'Menjaga kebersihan lingkungan merupakan kepentingan bersama.',
			'Karena itu, poster tersebut termasuk poster layanan masyarakat.'
		],
		conclusion: 'Poster yang mengajak masyarakat menjaga kebersihan termasuk poster layanan masyarakat.'
	},
	{
		id: 12,
		topic: 'argumentation',
		topicLabel: 'Teks Argumentasi',
		question: 'Urutan yang tepat dalam menyusun teks argumentasi adalah ....',
		options: [
			{ key: 'A', text: 'Menentukan topik, menyusun pendapat, mengumpulkan bukti, membuat kerangka, dan mengembangkan teks', explanation: 'Benar. Urutan tersebut membantu penulis menyusun argumen secara terarah.' },
			{ key: 'B', text: 'Menulis kesimpulan, memilih topik, lalu mencari pendapat', explanation: 'Urutan tersebut kurang tepat karena penulis belum menentukan dasar pembahasan.' },
			{ key: 'C', text: 'Membuat poster, menghapus bukti, lalu menentukan topik', explanation: 'Langkah tersebut tidak menggambarkan proses penyusunan teks argumentasi.' },
			{ key: 'D', text: 'Mengumpulkan pendapat tanpa memeriksa kebenarannya', explanation: 'Argumentasi memerlukan bukti yang relevan dan dapat dipertanggungjawabkan.' }
		],
		correctAnswer: 'A',
		solution: [
			'Penulis perlu menentukan persoalan yang akan dibahas.',
			'Setelah itu, penulis merumuskan pendapat utama dan mengumpulkan fakta pendukung.',
			'Kerangka membantu menyusun urutan gagasan sebelum dikembangkan menjadi teks utuh.'
		],
		conclusion: 'Penyusunan argumentasi dimulai dari penentuan topik hingga pengembangan dan penyuntingan teks.'
	},

	// =====================================================
	// BAB 2 — TEKS BERITA (12 SOAL)
	// =====================================================
	{
		id: 13,
		topic: 'news',
		topicLabel: 'Teks Berita',
		question: 'Teks berita adalah teks yang berisi ....',
		options: [
			{ key: 'A', text: 'Cerita khayalan yang dibuat untuk menghibur', explanation: 'Cerita khayalan merupakan ciri karya fiksi.' },
			{ key: 'B', text: 'Informasi mengenai peristiwa yang disampaikan berdasarkan fakta', explanation: 'Benar. Berita menyampaikan informasi peristiwa berdasarkan fakta.' },
			{ key: 'C', text: 'Pendapat pribadi tanpa bukti', explanation: 'Berita tidak boleh hanya berisi pendapat pribadi yang tidak didukung informasi.' },
			{ key: 'D', text: 'Petunjuk melakukan suatu pekerjaan', explanation: 'Petunjuk melakukan pekerjaan merupakan ciri teks prosedur.' }
		],
		correctAnswer: 'B',
		solution: [
			'Berita menyampaikan informasi mengenai peristiwa atau kejadian.',
			'Informasi tersebut harus didasarkan pada fakta yang dapat diperiksa.',
			'Berita juga perlu disajikan secara jelas, akurat, dan objektif.'
		],
		conclusion: 'Teks berita menyampaikan informasi peristiwa berdasarkan fakta yang dapat dipertanggungjawabkan.'
	},
	{
		id: 14,
		topic: 'news',
		topicLabel: 'Teks Berita',
		question: 'Kata ADIKSIMBA merupakan singkatan dari unsur berita ....',
		options: [
			{ key: 'A', text: 'Apa, Di mana, Kapan, Siapa, Mengapa, Bagaimana', explanation: 'Benar. ADIKSIMBA merupakan cara mengingat enam unsur berita.' },
			{ key: 'B', text: 'Apa, Dari mana, Ke mana, Siapa, Mengapa, Berapa', explanation: 'Susunan tersebut bukan kepanjangan ADIKSIMBA.' },
			{ key: 'C', text: 'Awal, Dialog, Isi, Kesimpulan, Simpulan, Amanat', explanation: 'Susunan tersebut bukan unsur 5W+1H.' },
			{ key: 'D', text: 'Apa, Di mana, Kemana, Siapa, Berapa, Mengapa', explanation: 'Pilihan ini tidak memuat unsur bagaimana.' }
		],
		correctAnswer: 'A',
		solution: [
			'ADIKSIMBA merupakan padanan 5W+1H dalam pembelajaran Bahasa Indonesia.',
			'Keenam unsur tersebut membantu pembaca menemukan informasi penting dalam berita.',
			'Unsur-unsurnya adalah apa, di mana, kapan, siapa, mengapa, dan bagaimana.'
		],
		conclusion: 'ADIKSIMBA terdiri atas Apa, Di mana, Kapan, Siapa, Mengapa, dan Bagaimana.'
	},
	{
		id: 15,
		topic: 'news',
		topicLabel: 'Teks Berita',
		question: 'Dalam unsur ADIKSIMBA, pertanyaan “Mengapa” digunakan untuk mengetahui ....',
		options: [
			{ key: 'A', text: 'Tempat terjadinya peristiwa', explanation: 'Tempat peristiwa dijelaskan oleh unsur di mana.' },
			{ key: 'B', text: 'Waktu terjadinya peristiwa', explanation: 'Waktu peristiwa dijelaskan oleh unsur kapan.' },
			{ key: 'C', text: 'Alasan atau penyebab terjadinya peristiwa', explanation: 'Benar. Mengapa menjelaskan alasan atau penyebab suatu peristiwa.' },
			{ key: 'D', text: 'Pihak yang terlibat dalam peristiwa', explanation: 'Pihak yang terlibat dijelaskan oleh unsur siapa.' }
		],
		correctAnswer: 'C',
		solution: [
			'Setiap unsur ADIKSIMBA memiliki fungsi pertanyaan yang berbeda.',
			'Mengapa digunakan untuk mengetahui alasan atau penyebab suatu peristiwa.',
			'Unsur ini membantu pembaca memahami latar belakang kejadian.'
		],
		conclusion: 'Unsur mengapa menjelaskan alasan atau penyebab terjadinya peristiwa.'
	},
	{
		id: 16,
		topic: 'news',
		topicLabel: 'Teks Berita',
		question: 'Pertanyaan “How many” atau “berapa banyak” dalam berita berkaitan dengan ....',
		options: [
			{ key: 'A', text: 'Unsur keenam tambahan ADIKSIMBA', explanation: 'How many bukan unsur tambahan dalam enam unsur ADIKSIMBA.' },
			{ key: 'B', text: 'Unsur bagaimana', explanation: 'Bagaimana menjelaskan proses atau kronologi, bukan secara khusus jumlah.' },
			{ key: 'C', text: 'Unsur kapan', explanation: 'Kapan menjelaskan waktu terjadinya peristiwa.' },
			{ key: 'D', text: 'Rincian jumlah yang melengkapi informasi berita', explanation: 'Benar. Jumlah merupakan detail informasi yang dapat melengkapi unsur apa atau siapa sesuai konteks.' }
		],
		correctAnswer: 'D',
		solution: [
			'ADIKSIMBA memiliki enam unsur, yaitu apa, di mana, kapan, siapa, mengapa, dan bagaimana.',
			'How many bukan salah satu dari enam unsur tersebut.',
			'Informasi jumlah tetap dapat dimuat sebagai rincian dalam berita.'
		],
		conclusion: 'How many bukan unsur ADIKSIMBA; informasi jumlah merupakan rincian yang melengkapi berita.'
	},
	{
		id: 17,
		topic: 'news',
		topicLabel: 'Teks Berita',
		question: 'Pola penyusunan berita yang menempatkan informasi paling penting di bagian awal disebut ....',
		options: [
			{ key: 'A', text: 'Alur campuran', explanation: 'Alur campuran merupakan pola alur dalam karya fiksi.' },
			{ key: 'B', text: 'Piramida terbalik', explanation: 'Benar. Informasi terpenting ditempatkan di awal, kemudian diikuti rincian.' },
			{ key: 'C', text: 'Pola kronologis penuh', explanation: 'Pola kronologis menyusun informasi berdasarkan urutan waktu.' },
			{ key: 'D', text: 'Pola sebab-akibat terbalik', explanation: 'Istilah tersebut bukan nama struktur umum berita.' }
		],
		correctAnswer: 'B',
		solution: [
			'Piramida terbalik merupakan pola umum dalam penulisan berita.',
			'Informasi paling penting diletakkan di bagian awal agar pembaca segera mengetahui inti peristiwa.',
			'Informasi pendukung dan tambahan ditempatkan setelahnya.'
		],
		conclusion: 'Piramida terbalik menempatkan informasi terpenting pada bagian awal berita.'
	},
	{
		id: 18,
		topic: 'news',
		topicLabel: 'Teks Berita',
		question: 'Bagian berita yang berisi inti peristiwa dan informasi paling penting disebut ....',
		options: [
			{ key: 'A', text: 'Ekor berita', explanation: 'Ekor berita memuat informasi tambahan yang tingkat kepentingannya lebih rendah.' },
			{ key: 'B', text: 'Daftar pustaka', explanation: 'Daftar pustaka bukan bagian utama struktur teks berita.' },
			{ key: 'C', text: 'Lead atau kepala berita', explanation: 'Benar. Lead menyampaikan inti peristiwa dan informasi penting.' },
			{ key: 'D', text: 'Catatan kaki', explanation: 'Catatan kaki bukan bagian utama struktur berita.' }
		],
		correctAnswer: 'C',
		solution: [
			'Lead atau kepala berita berada pada bagian awal isi berita.',
			'Bagian ini menyampaikan inti peristiwa dan informasi penting.',
			'Pembaca dapat memperoleh gambaran utama berita melalui lead.'
		],
		conclusion: 'Lead atau kepala berita memuat inti peristiwa dan informasi paling penting.'
	},
	{
		id: 19,
		topic: 'news',
		topicLabel: 'Teks Berita',
		question: 'Berita yang aktual berarti berita tersebut ....',
		options: [
			{ key: 'A', text: 'Memiliki nilai kebaruan atau berkaitan dengan peristiwa terkini', explanation: 'Benar. Aktual berkaitan dengan kebaruan atau relevansi waktu suatu informasi.' },
			{ key: 'B', text: 'Selalu ditulis menggunakan bahasa asing', explanation: 'Aktualitas tidak berkaitan dengan bahasa yang digunakan.' },
			{ key: 'C', text: 'Berisi cerita yang dibuat-buat', explanation: 'Berita harus berdasarkan fakta, bukan cerita yang direkayasa.' },
			{ key: 'D', text: 'Tidak mencantumkan waktu kejadian', explanation: 'Keterangan waktu justru dapat membantu pembaca menilai aktualitas berita.' }
		],
		correctAnswer: 'A',
		solution: [
			'Aktual berarti memiliki nilai kebaruan atau masih relevan dengan keadaan saat diberitakan.',
			'Informasi lama yang disajikan tanpa konteks dapat menimbulkan kesalahpahaman.',
			'Karena itu, tanggal dan waktu penerbitan perlu diperhatikan.'
		],
		conclusion: 'Berita aktual berkaitan dengan kebaruan atau relevansi waktu suatu peristiwa.'
	},
	{
		id: 20,
		topic: 'news',
		topicLabel: 'Teks Berita',
		question: 'Kutipan langsung dalam berita digunakan untuk ....',
		options: [
			{ key: 'A', text: 'Mengubah perkataan narasumber sesuai keinginan penulis', explanation: 'Kutipan langsung tidak boleh mengubah perkataan narasumber.' },
			{ key: 'B', text: 'Menghilangkan identitas narasumber', explanation: 'Identitas narasumber tetap perlu dijelaskan sesuai kebutuhan dan konteks.' },
			{ key: 'C', text: 'Menambahkan pendapat pribadi wartawan', explanation: 'Kutipan langsung bukan tempat menambahkan pendapat pribadi wartawan.' },
			{ key: 'D', text: 'Menyampaikan perkataan narasumber sesuai ucapan aslinya', explanation: 'Benar. Kutipan langsung mempertahankan perkataan narasumber.' }
		],
		correctAnswer: 'D',
		solution: [
			'Kutipan langsung menyajikan perkataan narasumber sebagaimana diucapkan.',
			'Penulis perlu memperhatikan ketepatan isi kutipan dan penggunaan tanda petik.',
			'Keterangan narasumber membantu pembaca mengetahui sumber pernyataan.'
		],
		conclusion: 'Kutipan langsung menyampaikan perkataan narasumber sesuai ucapan aslinya.'
	},
	{
		id: 21,
		topic: 'news',
		topicLabel: 'Teks Berita',
		question: 'Kata “diduga” dalam berita umumnya digunakan untuk menunjukkan bahwa ....',
		options: [
			{ key: 'A', text: 'Informasi telah dipastikan tanpa perlu bukti', explanation: 'Diduga tidak menunjukkan kepastian.' },
			{ key: 'B', text: 'Informasi masih memerlukan pemeriksaan atau konfirmasi', explanation: 'Benar. Diduga menunjukkan bahwa suatu informasi belum dapat dinyatakan pasti.' },
			{ key: 'C', text: 'Penulis sedang menyampaikan humor', explanation: 'Kata diduga bukan penanda humor.' },
			{ key: 'D', text: 'Berita tersebut merupakan cerita fiksi', explanation: 'Penggunaan kata diduga tidak otomatis menjadikan berita sebagai fiksi.' }
		],
		correctAnswer: 'B',
		solution: [
			'Kata diduga menunjukkan bahwa suatu informasi belum dapat dipastikan.',
			'Informasi tersebut mungkin masih membutuhkan pemeriksaan, bukti, atau konfirmasi.',
			'Pembaca tidak boleh langsung menganggap dugaan sebagai fakta yang sudah terbukti.'
		],
		conclusion: 'Kata diduga menandai informasi yang belum dipastikan dan masih memerlukan pemeriksaan.'
	},
	{
		id: 22,
		topic: 'news',
		topicLabel: 'Teks Berita',
		question: 'Berikut yang menunjukkan sikap objektif dalam pemberitaan adalah ....',
		options: [
			{ key: 'A', text: 'Memihak salah satu pihak tanpa memeriksa informasi', explanation: 'Sikap tersebut menunjukkan keberpihakan yang tidak didukung pemeriksaan.' },
			{ key: 'B', text: 'Mengubah fakta agar berita lebih menarik', explanation: 'Mengubah fakta merusak akurasi dan kepercayaan terhadap berita.' },
			{ key: 'C', text: 'Menyampaikan informasi berdasarkan bukti dan keterangan yang relevan', explanation: 'Benar. Objektivitas menuntut penyajian informasi yang tidak didasarkan pada prasangka pribadi.' },
			{ key: 'D', text: 'Menghilangkan keterangan yang berbeda', explanation: 'Menghilangkan keterangan relevan dapat membuat pemberitaan tidak seimbang.' }
		],
		correctAnswer: 'C',
		solution: [
			'Objektif berarti menyajikan informasi tanpa memaksakan pendapat pribadi.',
			'Wartawan perlu memeriksa bukti dan keterangan dari sumber yang relevan.',
			'Informasi tidak boleh diubah hanya demi membuat berita lebih menarik.'
		],
		conclusion: 'Pemberitaan objektif menyajikan informasi berdasarkan bukti dan keterangan yang relevan.'
	},
	{
		id: 23,
		topic: 'news',
		topicLabel: 'Teks Berita',
		question: 'Sebelum membagikan berita yang ditemukan di media sosial, tindakan paling tepat adalah ....',
		options: [
			{ key: 'A', text: 'Memeriksa sumber, tanggal, isi, dan bukti berita', explanation: 'Benar. Pemeriksaan membantu menghindari penyebaran informasi yang keliru.' },
			{ key: 'B', text: 'Langsung membagikan karena judulnya menarik', explanation: 'Judul menarik belum tentu sesuai dengan isi berita.' },
			{ key: 'C', text: 'Mempercayai berita yang paling banyak dibagikan', explanation: 'Jumlah pembagian tidak menjamin kebenaran informasi.' },
			{ key: 'D', text: 'Menghapus bagian yang tidak sesuai pendapat pribadi', explanation: 'Mengubah isi berita dapat menyesatkan orang lain.' }
		],
		correctAnswer: 'A',
		solution: [
			'Informasi di media sosial dapat berasal dari sumber yang berbeda-beda.',
			'Pembaca perlu memeriksa identitas media, tanggal, isi, dan bukti pendukung.',
			'Berita yang sudah diperiksa lebih layak untuk dibagikan.'
		],
		conclusion: 'Periksa sumber dan isi berita sebelum membagikannya untuk mencegah penyebaran informasi keliru.'
	},
	{
		id: 24,
		topic: 'news',
		topicLabel: 'Teks Berita',
		question: 'Dalam pembuatan vlog berita, bagian pembukaan sebaiknya berisi ....',
		options: [
			{ key: 'A', text: 'Seluruh kesimpulan sebelum topik diperkenalkan', explanation: 'Kesimpulan sebaiknya disampaikan setelah informasi utama dijelaskan.' },
			{ key: 'B', text: 'Informasi yang tidak berhubungan dengan topik', explanation: 'Pembukaan harus relevan dengan isi vlog.' },
			{ key: 'C', text: 'Pendapat pribadi tanpa penjelasan', explanation: 'Vlog berita tetap harus mengutamakan informasi yang jelas dan dapat dipertanggungjawabkan.' },
			{ key: 'D', text: 'Pengenalan topik dan gambaran kegiatan atau peristiwa', explanation: 'Benar. Pembukaan memperkenalkan topik agar penonton memahami konteks.' }
		],
		correctAnswer: 'D',
		solution: [
			'Vlog berita perlu memiliki alur penyajian yang runtut.',
			'Pembukaan digunakan untuk memperkenalkan topik dan memberikan gambaran awal.',
			'Bagian isi menjelaskan informasi secara lebih lengkap, lalu penutup merangkum pesan penting.'
		],
		conclusion: 'Pembukaan vlog berita berisi pengenalan topik dan gambaran awal peristiwa.'
	},

	// =====================================================
	// BAB 3 — CERPEN DAN MAJAS (16 SOAL)
	// =====================================================
	{
		id: 25,
		topic: 'short-story',
		topicLabel: 'Cerpen dan Majas',
		question: 'Cerpen merupakan karya sastra berbentuk ....',
		options: [
			{ key: 'A', text: 'Puisi lama yang terikat aturan bait', explanation: 'Puisi lama memiliki aturan bentuk dan bunyi tertentu.' },
			{ key: 'B', text: 'Prosa fiksi yang relatif singkat dan berpusat pada konflik utama', explanation: 'Benar. Cerpen merupakan prosa fiksi dengan cerita relatif singkat.' },
			{ key: 'C', text: 'Teks laporan hasil pengamatan', explanation: 'Laporan hasil pengamatan menyampaikan hasil observasi, bukan cerita fiksi.' },
			{ key: 'D', text: 'Teks petunjuk penggunaan alat', explanation: 'Petunjuk penggunaan alat termasuk teks prosedur.' }
		],
		correctAnswer: 'B',
		solution: [
			'Cerpen adalah singkatan dari cerita pendek.',
			'Cerpen berbentuk prosa fiksi dan biasanya berpusat pada satu konflik utama.',
			'Unsur-unsur cerita dikembangkan secara relatif singkat dan terarah.'
		],
		conclusion: 'Cerpen merupakan prosa fiksi yang relatif singkat dan berpusat pada konflik utama.'
	},
	{
		id: 26,
		topic: 'short-story',
		topicLabel: 'Cerpen dan Majas',
		question: 'Gagasan utama yang mendasari keseluruhan cerita disebut ....',
		options: [
			{ key: 'A', text: 'Latar', explanation: 'Latar menjelaskan tempat, waktu, dan suasana cerita.' },
			{ key: 'B', text: 'Alur', explanation: 'Alur merupakan rangkaian peristiwa dalam cerita.' },
			{ key: 'C', text: 'Tema', explanation: 'Benar. Tema merupakan gagasan utama yang mendasari cerita.' },
			{ key: 'D', text: 'Sudut pandang', explanation: 'Sudut pandang menunjukkan posisi pencerita.' }
		],
		correctAnswer: 'C',
		solution: [
			'Tema menjadi dasar pengembangan cerita.',
			'Peristiwa, tokoh, konflik, dan latar dikembangkan untuk mendukung tema.',
			'Tema dapat berkaitan dengan persahabatan, keluarga, kejujuran, atau perjuangan.'
		],
		conclusion: 'Tema adalah gagasan utama yang mendasari keseluruhan cerita.'
	},
	{
		id: 27,
		topic: 'short-story',
		topicLabel: 'Cerpen dan Majas',
		question: 'Tindakan tokoh yang menunjukkan sifat jujur melalui perilakunya merupakan contoh penokohan ....',
		options: [
			{ key: 'A', text: 'Tidak langsung', explanation: 'Benar. Watak disimpulkan pembaca melalui tindakan tokoh.' },
			{ key: 'B', text: 'Langsung', explanation: 'Penokohan langsung terjadi ketika narator menyebutkan watak secara jelas.' },
			{ key: 'C', text: 'Latar', explanation: 'Latar menjelaskan tempat, waktu, dan suasana.' },
			{ key: 'D', text: 'Alur mundur', explanation: 'Alur mundur berkaitan dengan urutan waktu peristiwa.' }
		],
		correctAnswer: 'A',
		solution: [
			'Penokohan tidak langsung tidak menyebutkan sifat tokoh secara langsung.',
			'Pembaca menyimpulkan watak melalui tindakan, dialog, pikiran, atau tanggapan tokoh lain.',
			'Jika tokoh mengembalikan barang yang bukan miliknya, pembaca dapat menyimpulkan bahwa tokoh tersebut jujur.'
		],
		conclusion: 'Penokohan tidak langsung memperlihatkan watak melalui tindakan atau perilaku tokoh.'
	},
	{
		id: 28,
		topic: 'short-story',
		topicLabel: 'Cerpen dan Majas',
		question: 'Tokoh yang umumnya menjadi pihak penentang atau menimbulkan pertentangan terhadap tokoh protagonis disebut ....',
		options: [
			{ key: 'A', text: 'Tritagonis', explanation: 'Tritagonis umumnya berperan sebagai penengah atau tokoh pendukung.' },
			{ key: 'B', text: 'Figuran', explanation: 'Figuran merupakan tokoh tambahan yang biasanya memiliki peran terbatas.' },
			{ key: 'C', text: 'Narator', explanation: 'Narator adalah pencerita dalam sebuah karya.' },
			{ key: 'D', text: 'Antagonis', explanation: 'Benar. Antagonis merupakan pihak yang menentang atau menimbulkan pertentangan.' }
		],
		correctAnswer: 'D',
		solution: [
			'Tokoh protagonis umumnya menjadi tokoh yang didukung atau diikuti pembaca.',
			'Tokoh antagonis menjadi pihak yang menentang atau menghadirkan pertentangan.',
			'Tritagonis dapat menjadi tokoh penengah atau pendukung.'
		],
		conclusion: 'Antagonis merupakan tokoh atau pihak yang menentang protagonis atau menimbulkan pertentangan.'
	},
	{
		id: 29,
		topic: 'short-story',
		topicLabel: 'Cerpen dan Majas',
		question: 'Rangkaian peristiwa yang membentuk jalannya cerita disebut ....',
		options: [
			{ key: 'A', text: 'Tema', explanation: 'Tema adalah gagasan utama cerita.' },
			{ key: 'B', text: 'Alur', explanation: 'Benar. Alur merupakan rangkaian peristiwa yang membangun cerita.' },
			{ key: 'C', text: 'Amanat', explanation: 'Amanat adalah pesan yang dapat dipetik dari cerita.' },
			{ key: 'D', text: 'Penokohan', explanation: 'Penokohan merupakan cara pengarang menggambarkan watak tokoh.' }
		],
		correctAnswer: 'B',
		solution: [
			'Alur mengatur urutan peristiwa dalam cerita.',
			'Alur dapat berupa alur maju, mundur, atau campuran.',
			'Alur membantu pembaca memahami perkembangan konflik hingga penyelesaian.'
		],
		conclusion: 'Alur adalah rangkaian peristiwa yang membentuk jalannya cerita.'
	},
	{
		id: 30,
		topic: 'short-story',
		topicLabel: 'Cerpen dan Majas',
		question: 'Konflik yang terjadi karena pertentangan dalam pikiran atau perasaan tokoh disebut ....',
		options: [
			{ key: 'A', text: 'Konflik eksternal', explanation: 'Konflik eksternal terjadi antara tokoh dengan pihak atau keadaan di luar dirinya.' },
			{ key: 'B', text: 'Konflik sosial', explanation: 'Konflik sosial berkaitan dengan pertentangan dalam hubungan masyarakat.' },
			{ key: 'C', text: 'Konflik internal', explanation: 'Benar. Konflik internal terjadi di dalam diri tokoh.' },
			{ key: 'D', text: 'Konflik lingkungan', explanation: 'Istilah ini bukan jawaban paling tepat untuk pertentangan batin tokoh.' }
		],
		correctAnswer: 'C',
		solution: [
			'Konflik internal terjadi di dalam diri tokoh.',
			'Contohnya kebimbangan, rasa bersalah, ketakutan, atau pertentangan batin.',
			'Konflik eksternal terjadi antara tokoh dan pihak atau keadaan di luar dirinya.'
		],
		conclusion: 'Konflik internal merupakan pertentangan yang terjadi dalam pikiran atau perasaan tokoh.'
	},
	{
		id: 31,
		topic: 'short-story',
		topicLabel: 'Cerpen dan Majas',
		question: 'Kalimat “Aku berjalan menyusuri lorong sekolah pada pagi hari” menggunakan sudut pandang ....',
		options: [
			{ key: 'A', text: 'Orang pertama', explanation: 'Benar. Kata aku menunjukkan bahwa pencerita menggunakan sudut pandang orang pertama.' },
			{ key: 'B', text: 'Orang kedua', explanation: 'Sudut pandang orang kedua menggunakan sapaan seperti kamu atau engkau.' },
			{ key: 'C', text: 'Orang ketiga', explanation: 'Sudut pandang orang ketiga umumnya menggunakan ia, dia, atau nama tokoh.' },
			{ key: 'D', text: 'Campuran', explanation: 'Tidak ada perpindahan sudut pandang dalam kalimat tersebut.' }
		],
		correctAnswer: 'A',
		solution: [
			'Sudut pandang menunjukkan posisi pencerita dalam menyampaikan cerita.',
			'Kata aku atau saya menjadi penanda umum sudut pandang orang pertama.',
			'Pencerita orang pertama dapat berperan sebagai tokoh utama atau tokoh sampingan.'
		],
		conclusion: 'Kata aku atau saya merupakan penanda umum sudut pandang orang pertama.'
	},
	{
		id: 32,
		topic: 'short-story',
		topicLabel: 'Cerpen dan Majas',
		question: 'Nilai yang berkaitan dengan hubungan antarmanusia, kepedulian, dan kerja sama disebut nilai ....',
		options: [
			{ key: 'A', text: 'Politik', explanation: 'Nilai politik berkaitan dengan kekuasaan, pemerintahan, atau kebijakan.' },
			{ key: 'B', text: 'Budaya', explanation: 'Nilai budaya berkaitan dengan adat, tradisi, dan kebiasaan masyarakat.' },
			{ key: 'C', text: 'Religius', explanation: 'Nilai religius berkaitan dengan kepercayaan dan ajaran agama.' },
			{ key: 'D', text: 'Sosial', explanation: 'Benar. Nilai sosial berkaitan dengan hubungan dan kehidupan antarmanusia.' }
		],
		correctAnswer: 'D',
		solution: [
			'Nilai sosial menggambarkan hubungan manusia dengan orang lain.',
			'Kerja sama, kepedulian, tolong-menolong, dan gotong royong merupakan contohnya.',
			'Nilai sosial dapat ditemukan melalui tindakan dan hubungan antartokoh.'
		],
		conclusion: 'Kerja sama dan kepedulian antarmanusia merupakan contoh nilai sosial.'
	},
	{
		id: 33,
		topic: 'short-story',
		topicLabel: 'Cerpen dan Majas',
		question: 'Kalimat “Angin malam berbisik di antara pepohonan” menggunakan majas ....',
		options: [
			{ key: 'A', text: 'Metafora', explanation: 'Metafora membandingkan dua hal secara langsung.' },
			{ key: 'B', text: 'Personifikasi', explanation: 'Benar. Angin diberi tindakan manusia, yaitu berbisik.' },
			{ key: 'C', text: 'Hiperbola', explanation: 'Hiperbola melebih-lebihkan suatu keadaan.' },
			{ key: 'D', text: 'Ironi', explanation: 'Ironi menyampaikan sindiran dengan makna yang berlawanan dari keadaan sebenarnya.' }
		],
		correctAnswer: 'B',
		solution: [
			'Angin merupakan unsur alam yang tidak dapat berbisik seperti manusia.',
			'Kalimat tersebut memberikan tindakan manusia kepada benda atau alam.',
			'Gaya bahasa tersebut disebut personifikasi.'
		],
		conclusion: 'Personifikasi memberikan sifat atau tindakan manusia kepada benda atau hal nonmanusia.'
	},
	{
		id: 34,
		topic: 'short-story',
		topicLabel: 'Cerpen dan Majas',
		question: 'Kalimat “Wajahnya bersinar seperti bulan” menggunakan majas ....',
		options: [
			{ key: 'A', text: 'Simile atau perumpamaan', explanation: 'Benar. Simile membandingkan dua hal dengan kata pembanding seperti, bagai, atau laksana.' },
			{ key: 'B', text: 'Metonimia', explanation: 'Metonimia menggunakan nama yang berkaitan untuk mewakili suatu benda atau hal.' },
			{ key: 'C', text: 'Litotes', explanation: 'Litotes merendahkan sesuatu sebagai bentuk kerendahan hati.' },
			{ key: 'D', text: 'Sarkasme', explanation: 'Sarkasme merupakan sindiran yang sangat tajam atau keras.' }
		],
		correctAnswer: 'A',
		solution: [
			'Kalimat tersebut membandingkan wajah dengan bulan.',
			'Kata seperti menjadi penanda perbandingan secara langsung.',
			'Perbandingan menggunakan kata seperti, bagai, bak, atau laksana disebut simile.'
		],
		conclusion: 'Simile merupakan majas perbandingan yang menggunakan kata seperti, bagai, bak, atau laksana.'
	},
	{
		id: 35,
		topic: 'short-story',
		topicLabel: 'Cerpen dan Majas',
		question: 'Kalimat “Ia adalah tulang punggung keluarga” menggunakan majas ....',
		options: [
			{ key: 'A', text: 'Personifikasi', explanation: 'Personifikasi memberikan sifat manusia kepada benda atau alam.' },
			{ key: 'B', text: 'Aliterasi', explanation: 'Aliterasi mengulang bunyi konsonan.' },
			{ key: 'C', text: 'Metafora', explanation: 'Benar. Ungkapan tulang punggung digunakan secara kiasan untuk menyebut penopang utama keluarga.' },
			{ key: 'D', text: 'Paradoks', explanation: 'Paradoks menampilkan pertentangan yang tampak tidak masuk akal.' }
		],
		correctAnswer: 'C',
		solution: [
			'Frasa tulang punggung tidak digunakan dalam makna harfiah.',
			'Frasa tersebut menggambarkan seseorang yang menjadi penopang utama keluarga.',
			'Perbandingan langsung tanpa kata pembanding merupakan metafora.'
		],
		conclusion: 'Metafora menyatakan perbandingan secara langsung tanpa menggunakan kata pembanding.'
	},
	{
		id: 36,
		topic: 'short-story',
		topicLabel: 'Cerpen dan Majas',
		question: 'Kalimat “Aku sudah menunggumu selama seribu tahun” menggunakan majas ....',
		options: [
			{ key: 'A', text: 'Litotes', explanation: 'Litotes merendahkan sesuatu untuk menunjukkan kerendahan hati.' },
			{ key: 'B', text: 'Antitesis', explanation: 'Antitesis memasangkan gagasan atau kata yang berlawanan.' },
			{ key: 'C', text: 'Eufemisme', explanation: 'Eufemisme menggunakan ungkapan yang lebih halus.' },
			{ key: 'D', text: 'Hiperbola', explanation: 'Benar. Waktu seribu tahun merupakan ungkapan yang dilebih-lebihkan.' }
		],
		correctAnswer: 'D',
		solution: [
			'Kalimat tersebut melebih-lebihkan lamanya waktu menunggu.',
			'Penulis tidak bermaksud menyampaikan jumlah waktu secara harfiah.',
			'Penggunaan ungkapan yang berlebihan untuk memberi penekanan disebut hiperbola.'
		],
		conclusion: 'Hiperbola menggunakan ungkapan yang dilebih-lebihkan untuk memberikan penekanan.'
	},
	{
		id: 37,
		topic: 'short-story',
		topicLabel: 'Cerpen dan Majas',
		question: 'Kalimat “Di tengah keramaian kota, ia justru merasa kesepian” menggunakan majas ....',
		options: [
			{ key: 'A', text: 'Paradoks', explanation: 'Benar. Kalimat tersebut menunjukkan pertentangan antara suasana ramai dan perasaan kesepian.' },
			{ key: 'B', text: 'Repetisi', explanation: 'Repetisi mengulang kata atau frasa untuk penegasan.' },
			{ key: 'C', text: 'Metonimia', explanation: 'Metonimia menggunakan nama yang berkaitan untuk mewakili suatu hal.' },
			{ key: 'D', text: 'Pleonasme', explanation: 'Pleonasme menggunakan kata berlebihan yang sebenarnya tidak diperlukan.' }
		],
		correctAnswer: 'A',
		solution: [
			'Keramaian biasanya menggambarkan banyak orang atau aktivitas.',
			'Namun, tokoh justru merasakan kesepian di tengah keadaan tersebut.',
			'Pertentangan yang tampak tidak selaras tetapi dapat mengandung kebenaran disebut paradoks.'
		],
		conclusion: 'Paradoks menghadirkan pertentangan yang tampak berlawanan, tetapi dapat menggambarkan kenyataan.'
	},
	{
		id: 38,
		topic: 'short-story',
		topicLabel: 'Cerpen dan Majas',
		question: 'Kalimat “Beliau telah berpulang” merupakan contoh majas ....',
		options: [
			{ key: 'A', text: 'Sarkasme', explanation: 'Sarkasme merupakan sindiran yang sangat tajam atau keras.' },
			{ key: 'B', text: 'Eufemisme', explanation: 'Benar. Berpulang merupakan ungkapan yang lebih halus untuk menggantikan kata meninggal.' },
			{ key: 'C', text: 'Hiperbola', explanation: 'Hiperbola menggunakan ungkapan yang berlebihan.' },
			{ key: 'D', text: 'Simile', explanation: 'Simile menggunakan kata pembanding seperti atau bagai.' }
		],
		correctAnswer: 'B',
		solution: [
			'Kata berpulang digunakan untuk menggantikan kata meninggal.',
			'Penggunaan ungkapan tersebut bertujuan membuat penyampaian lebih halus dan sopan.',
			'Penghalusan ungkapan disebut eufemisme.'
		],
		conclusion: 'Eufemisme menggunakan ungkapan yang lebih halus untuk menggantikan kata yang dianggap kurang pantas.'
	},
	{
		id: 39,
		topic: 'short-story',
		topicLabel: 'Cerpen dan Majas',
		question: 'Kalimat “Rapi sekali kamarmu!” yang diucapkan ketika melihat kamar sangat berantakan merupakan majas ....',
		options: [
			{ key: 'A', text: 'Metafora', explanation: 'Metafora merupakan perbandingan langsung tanpa kata pembanding.' },
			{ key: 'B', text: 'Simile', explanation: 'Simile menggunakan kata pembanding seperti, bagai, atau laksana.' },
			{ key: 'C', text: 'Ironi', explanation: 'Benar. Pujian yang disampaikan bertentangan dengan keadaan sebenarnya sehingga menjadi sindiran.' },
			{ key: 'D', text: 'Personifikasi', explanation: 'Personifikasi memberikan sifat manusia kepada benda atau alam.' }
		],
		correctAnswer: 'C',
		solution: [
			'Keadaan kamar sebenarnya sangat berantakan.',
			'Penutur justru mengatakan bahwa kamar tersebut sangat rapi.',
			'Pernyataan yang menyindir dengan makna berlawanan dari keadaan sebenarnya disebut ironi.'
		],
		conclusion: 'Ironi menyampaikan sindiran melalui ungkapan yang bertentangan dengan keadaan sebenarnya.'
	},
	{
		id: 40,
		topic: 'short-story',
		topicLabel: 'Cerpen dan Majas',
		question: 'Struktur umum resensi cerpen yang tepat adalah ....',
		options: [
			{ key: 'A', text: 'Orientasi, komplikasi, dan resolusi', explanation: 'Struktur tersebut merupakan pola umum alur cerita, bukan struktur resensi.' },
			{ key: 'B', text: 'Pernyataan umum, deskripsi bagian, dan manfaat', explanation: 'Struktur tersebut lebih dekat dengan teks laporan hasil observasi.' },
			{ key: 'C', text: 'Pembukaan, konflik, klimaks, dan antiklimaks', explanation: 'Bagian tersebut menggambarkan perkembangan alur cerita.' },
			{ key: 'D', text: 'Identitas karya, sinopsis, kelebihan, kekurangan, dan rekomendasi', explanation: 'Benar. Resensi memperkenalkan karya, merangkum isinya, menilai, lalu memberikan rekomendasi.' }
		],
		correctAnswer: 'D',
		solution: [
			'Resensi diawali dengan identitas karya agar pembaca mengetahui karya yang dibahas.',
			'Sinopsis memberikan gambaran isi cerita secara ringkas.',
			'Kelebihan dan kekurangan berisi penilaian yang disertai alasan, kemudian ditutup dengan simpulan atau rekomendasi.'
		],
		conclusion: 'Resensi cerpen umumnya memuat identitas karya, sinopsis, kelebihan, kekurangan, dan rekomendasi.'
	}
];

const fifthOptions: Record<number, BahasaIndonesiaQuizOption> = {
	1: {
		key: 'E',
		text: 'Mengurutkan kejadian berdasarkan waktu',
		explanation: 'Mengurutkan kejadian berdasarkan waktu merupakan ciri penyajian kronologis atau narasi, bukan tujuan utama teks argumentasi.'
	},
	2: {
		key: 'E',
		text: 'Roti, keju, dan mentega',
		explanation: 'Ketiganya merupakan bahan atau produk pangan, tetapi bukan contoh utama sumber karbohidrat lokal yang dimaksud.'
	},
	3: {
		key: 'E',
		text: 'Banyaknya makanan yang disajikan dalam acara',
		explanation: 'Jumlah makanan dalam satu acara tidak mencakup seluruh aspek ketahanan pangan.'
	},
	4: {
		key: 'E',
		text: 'Paragraf deskriptif',
		explanation: 'Paragraf tersebut bukan deskripsi karena gagasan utamanya disampaikan secara umum lalu dijelaskan.'
	},
	5: {
		key: 'E',
		text: 'Pangan lokal sebaiknya dijadikan satu-satunya makanan masyarakat.',
		explanation: 'Pernyataan tersebut merupakan saran yang bersifat mutlak, bukan fakta yang dapat dibuktikan.'
	},
	6: {
		key: 'E',
		text: 'Terbukti melalui penelitian',
		explanation: 'Ungkapan tersebut mengarah pada hasil penelitian atau bukti, bukan penilaian pribadi.'
	},
	7: {
		key: 'E',
		text: 'Unsur yang memiliki hubungan sebab dan akibat saja',
		explanation: 'Hubungan sebab-akibat dapat dibentuk oleh konjungsi tertentu, tetapi bukan pengertian umum konjungsi koordinatif.'
	},
	8: {
		key: 'E',
		text: 'Kami tidak memilih beras, tetapi memilih jagung.',
		explanation: 'Kalimat ini menggunakan tetapi, bukan melainkan. Pola bukan ..., melainkan ... lebih tepat untuk penggunaan melainkan.'
	},
	9: {
		key: 'E',
		text: 'Kohesi berkaitan dengan panjang teks, sedangkan koherensi berkaitan dengan jumlah paragraf',
		explanation: 'Kohesi dan koherensi tidak ditentukan oleh panjang teks atau jumlah paragraf.'
	},
	10: {
		key: 'E',
		text: 'Menceritakan pengalaman pribadi pembuat poster',
		explanation: 'Poster persuasi berfokus pada ajakan atau pesan kepada pembaca, bukan cerita pengalaman pribadi pembuatnya.'
	},
	11: {
		key: 'E',
		text: 'Poster pendidikan',
		explanation: 'Poster pendidikan berisi pesan pembelajaran atau pengetahuan. Ajakan menjaga kebersihan untuk kepentingan umum lebih tepat termasuk layanan masyarakat.'
	},
	12: {
		key: 'E',
		text: 'Menentukan topik, membuat kerangka, lalu mengembangkan teks tanpa mencari bukti',
		explanation: 'Teks argumentasi membutuhkan bukti yang relevan untuk memperkuat pendapat, sehingga langkah tersebut belum lengkap.'
	},
	13: {
		key: 'E',
		text: 'Penjelasan mengenai cara membuat suatu produk',
		explanation: 'Penjelasan langkah pembuatan produk merupakan ciri teks prosedur, bukan teks berita.'
	},
	14: {
		key: 'E',
		text: 'Apa, Di mana, Kapan, Siapa, Berapa, dan Apa akibatnya',
		explanation: 'ADIKSIMBA menggunakan unsur mengapa dan bagaimana, bukan berapa dan apa akibatnya sebagai pengganti.'
	},
	15: {
		key: 'E',
		text: 'Cara peristiwa disampaikan oleh media',
		explanation: 'Cara media menyampaikan berita berkaitan dengan penyajian atau sudut pemberitaan, bukan alasan terjadinya peristiwa.'
	},
	16: {
		key: 'E',
		text: 'Unsur mengapa',
		explanation: 'Mengapa menjelaskan alasan atau penyebab, sedangkan how many berkaitan dengan rincian jumlah.'
	},
	17: {
		key: 'E',
		text: 'Piramida normal',
		explanation: 'Piramida normal bukan istilah pola berita yang menempatkan informasi terpenting di bagian awal.'
	},
	18: {
		key: 'E',
		text: 'Orientasi tokoh',
		explanation: 'Orientasi tokoh merupakan istilah yang lebih dekat dengan pengenalan tokoh dalam cerita, bukan bagian inti berita.'
	},
	19: {
		key: 'E',
		text: 'Ditulis oleh wartawan yang sudah terkenal',
		explanation: 'Aktualitas berita ditentukan oleh kebaruan dan relevansi informasi, bukan popularitas penulisnya.'
	},
	20: {
		key: 'E',
		text: 'Menyampaikan kembali perkataan narasumber dengan tambahan opini wartawan',
		explanation: 'Kutipan langsung harus mempertahankan ucapan narasumber dan tidak boleh disisipi opini wartawan.'
	},
	21: {
		key: 'E',
		text: 'Informasi tersebut merupakan pendapat yang pasti benar',
		explanation: 'Kata diduga justru menunjukkan bahwa informasi belum dipastikan kebenarannya.'
	},
	22: {
		key: 'E',
		text: 'Menonjolkan informasi yang mendukung pandangan wartawan',
		explanation: 'Memilih informasi hanya untuk mendukung pandangan pribadi menunjukkan keberpihakan, bukan objektivitas.'
	},
	23: {
		key: 'E',
		text: 'Memercayai informasi karena dibagikan oleh teman',
		explanation: 'Identitas orang yang membagikan berita tidak menjamin kebenaran informasi. Sumber dan bukti tetap harus diperiksa.'
	},
	24: {
		key: 'E',
		text: 'Menampilkan daftar pustaka sebelum memperkenalkan peristiwa',
		explanation: 'Daftar pustaka bukan bagian pembukaan vlog berita. Pembukaan seharusnya memperkenalkan topik dan konteks.'
	},
	25: {
		key: 'E',
		text: 'Teks ilmiah yang menjelaskan hasil penelitian',
		explanation: 'Teks ilmiah menyampaikan hasil kajian atau penelitian, sedangkan cerpen merupakan prosa fiksi.'
	},
	26: {
		key: 'E',
		text: 'Amanat',
		explanation: 'Amanat merupakan pesan yang dapat dipetik dari cerita, bukan gagasan utama yang mendasarinya.'
	},
	27: {
		key: 'E',
		text: 'Penokohan berdasarkan penampilan fisik saja',
		explanation: 'Watak tokoh tidak hanya disimpulkan dari penampilan fisik, tetapi juga dari tindakan, dialog, dan tanggapannya.'
	},
	28: {
		key: 'E',
		text: 'Protagonis',
		explanation: 'Protagonis merupakan tokoh yang menjadi pusat cerita atau pihak yang umumnya didukung pembaca, bukan pihak penentang.'
	},
	29: {
		key: 'E',
		text: 'Latar',
		explanation: 'Latar menjelaskan tempat, waktu, dan suasana, bukan rangkaian peristiwa.'
	},
	30: {
		key: 'E',
		text: 'Konflik antartokoh',
		explanation: 'Konflik antartokoh merupakan konflik eksternal, sedangkan pertentangan dalam pikiran atau perasaan termasuk konflik internal.'
	},
	31: {
		key: 'E',
		text: 'Sudut pandang pengamat serba tahu',
		explanation: 'Kalimat menggunakan kata aku sehingga pencerita berada dalam sudut pandang orang pertama.'
	},
	32: {
		key: 'E',
		text: 'Nilai ekonomi',
		explanation: 'Nilai ekonomi berkaitan dengan kegiatan atau kebutuhan ekonomi, bukan terutama hubungan sosial, kepedulian, dan kerja sama.'
	},
	33: {
		key: 'E',
		text: 'Ironi',
		explanation: 'Kalimat tersebut tidak menyampaikan sindiran yang bertentangan dengan keadaan, melainkan memberikan sifat manusia kepada angin.'
	},
	34: {
		key: 'E',
		text: 'Hiperbola',
		explanation: 'Kalimat tersebut menggunakan kata seperti untuk membandingkan dua hal, bukan melebih-lebihkan keadaan.'
	},
	35: {
		key: 'E',
		text: 'Metonimia',
		explanation: 'Ungkapan tulang punggung menggambarkan seseorang sebagai penopang keluarga secara langsung, sehingga termasuk metafora.'
	},
	36: {
		key: 'E',
		text: 'Personifikasi',
		explanation: 'Kalimat tersebut melebih-lebihkan waktu menunggu, bukan memberikan sifat manusia kepada benda atau alam.'
	},
	37: {
		key: 'E',
		text: 'Hiperbola',
		explanation: 'Kalimat tersebut tidak melebih-lebihkan sesuatu, tetapi mempertentangkan suasana ramai dengan perasaan kesepian.'
	},
	38: {
		key: 'E',
		text: 'Litotes',
		explanation: 'Berpulang merupakan ungkapan penghalusan untuk menggantikan kata meninggal, bukan ungkapan merendahkan diri.'
	},
	39: {
		key: 'E',
		text: 'Hiperbola',
		explanation: 'Kalimat tersebut bukan ungkapan berlebihan, melainkan pujian yang bertentangan dengan keadaan sebenarnya.'
	},
	40: {
		key: 'E',
		text: 'Tesis, rangkaian argumen, dan penegasan ulang',
		explanation: 'Struktur tersebut merupakan struktur teks argumentasi, bukan struktur resensi cerpen.'
	}
};

export const bahasaIndonesiaQuiz: BahasaIndonesiaQuizQuestion[] =
	baseBahasaIndonesiaQuiz.map((question) => ({
		...question,
		options: [...question.options, fifthOptions[question.id]]
	}));