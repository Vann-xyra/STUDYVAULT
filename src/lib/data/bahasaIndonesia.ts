export type BahasaIndonesiaExample = {
	question: string;
	steps: string[];
	answer: string;
};

export type BahasaIndonesiaLesson = {
	title: string;
	explanation: string[];
	formulas?: string[];
	example?: BahasaIndonesiaExample;
};

export type BahasaIndonesiaTopic = {
	key: string;
	lessons: BahasaIndonesiaLesson[];
};

export const bahasaIndonesiaMaterials: BahasaIndonesiaTopic[] = [
	{
		key: 'argumentation',
		lessons: [
			{
				title: 'Mengenal Teks Argumentasi',
				explanation: [
					'Teks argumentasi adalah teks yang menyampaikan pendapat atau pandangan penulis disertai alasan, fakta, dan bukti yang logis. Tujuannya adalah meyakinkan pembaca agar memahami atau mempertimbangkan pendapat yang disampaikan.',
					'Dalam Bab 1, teks argumentasi digunakan untuk membahas ketahanan pangan lokal Indonesia. Salah satu persoalan yang diangkat adalah ketergantungan masyarakat terhadap beras, padahal Indonesia memiliki sumber pangan lokal lain seperti sagu, jagung, singkong, dan umbi-umbian.',
					'Pendapat dalam teks argumentasi tidak boleh hanya berupa dugaan. Penulis perlu menyertakan data, hasil pengamatan, contoh peristiwa, atau informasi dari sumber tepercaya agar argumennya dapat dipertanggungjawabkan.',
					'Ketahanan pangan adalah kondisi terpenuhinya kebutuhan pangan dari tingkat negara hingga perseorangan. Pangan harus tersedia dalam jumlah dan mutu yang cukup, aman, beragam, bergizi, merata, serta terjangkau agar masyarakat dapat hidup sehat, aktif, dan produktif secara berkelanjutan.',
					'Pemanfaatan pangan lokal merupakan salah satu upaya mendukung keberagaman pangan dan mengurangi ketergantungan pada satu bahan pokok. Namun, ketahanan pangan tidak hanya ditentukan oleh keberadaan pangan lokal; ketersediaan, akses, mutu, keamanan, pemerataan, dan keterjangkauan juga perlu diperhatikan.'
				],
				formulas: [
					'Pendapat + alasan logis + fakta atau bukti = argumen yang kuat',
					'Tema Bab 1: ketahanan pangan dan pemanfaatan pangan lokal',
					'Contoh pangan lokal: sagu, jagung, singkong, talas, sukun, ganyong, dan uwi'
				],
				example: {
					question:
						'Perhatikan pernyataan berikut: Indonesia memiliki sumber pangan lokal yang beragam, tetapi masyarakat masih sangat bergantung pada beras. Mengapa keadaan tersebut dapat menjadi persoalan ketahanan pangan?',
					steps: [
						'Identifikasi persoalan utama, yaitu ketergantungan terhadap satu jenis bahan pangan.',
						'Hubungkan persoalan tersebut dengan keberagaman sumber pangan lokal yang belum dimanfaatkan secara maksimal.',
						'Jelaskan akibatnya: ketika pasokan beras terganggu, kebutuhan pangan masyarakat menjadi lebih rentan.'
					],
					answer:
						'Ketergantungan terhadap beras dapat membuat ketahanan pangan rentan ketika pasokan beras terganggu. Pemanfaatan pangan lokal perlu dikembangkan agar sumber pangan masyarakat lebih beragam.'
				}
			},
			{
				title: 'Ide Pokok dan Ide Pendukung',
				explanation: [
					'Ide pokok adalah gagasan utama yang menjadi dasar pembahasan dalam sebuah paragraf. Ide pokok menunjukkan hal yang paling penting untuk dipahami pembaca.',
					'Ide pendukung adalah gagasan yang menjelaskan, memperkuat, memberikan contoh, atau merinci ide pokok. Ide pendukung biasanya disampaikan melalui kalimat-kalimat penjelas.',
					'Ide pokok dapat ditemukan melalui kalimat utama. Namun, kalimat utama tidak selalu berada di awal paragraf. Ada paragraf yang menempatkan gagasan utamanya di akhir.',
					'Paragraf deduktif menempatkan ide pokok di awal, kemudian diikuti penjelasan khusus. Sebaliknya, paragraf induktif menyajikan penjelasan khusus terlebih dahulu, kemudian diakhiri ide pokok atau simpulan umum.',
					'Saat menentukan ide pokok, perhatikan keseluruhan isi paragraf. Jangan langsung memilih kalimat pertama tanpa memeriksa hubungan kalimat-kalimat lainnya.'
				],
				formulas: [
					'Paragraf deduktif: umum → khusus',
					'Paragraf induktif: khusus → umum',
					'Ide pokok = inti pembahasan paragraf',
					'Ide pendukung = penjelasan, bukti, contoh, atau rincian ide pokok'
				],
				example: {
					question:
						'Tentukan jenis paragraf dan ide pokok dari contoh berikut: “Sagu dapat menjadi salah satu sumber pangan alternatif. Tanaman ini banyak ditemukan di wilayah Papua dan Maluku. Sagu dapat diolah menjadi berbagai makanan. Pemanfaatannya juga berpotensi mendukung perekonomian masyarakat setempat.”',
					steps: [
						'Perhatikan kalimat pertama karena menyampaikan gagasan yang masih umum.',
						'Kalimat berikutnya menjelaskan persebaran, pengolahan, dan manfaat sagu.',
						'Karena gagasan utama berada di awal, paragraf tersebut termasuk paragraf deduktif.'
					],
					answer:
						'Jenis paragraf: deduktif. Ide pokok: sagu dapat menjadi salah satu sumber pangan alternatif.'
				}
			},
			{
				title: 'Kalimat Fakta dan Opini',
				explanation: [
					'Kalimat fakta menyampaikan sesuatu yang benar-benar terjadi atau dapat dibuktikan kebenarannya. Fakta dapat berupa informasi kualitatif maupun kuantitatif, seperti nama tempat, waktu kejadian, hasil pengamatan, dan angka statistik.',
					'Kalimat opini menyampaikan pendapat, penilaian, perkiraan, keyakinan, atau saran seseorang. Opini dapat didukung oleh fakta, tetapi isi pendapatnya tetap merupakan pandangan penulis.',
					'Kata-kata seperti menurut saya, sebaiknya, tampaknya, dan seharusnya sering menjadi petunjuk adanya opini. Kata diperkirakan atau diduga tidak otomatis menjadikan seluruh kalimat sebagai opini; dalam berita, kata tersebut dapat menandai informasi yang masih menunggu kepastian atau konfirmasi. Penentuan fakta atau opini tetap harus memperhatikan makna dan sumber pernyataannya.',
					'Dalam teks argumentasi, fakta digunakan sebagai bukti untuk memperkuat opini. Penulis harus memastikan data yang digunakan berasal dari sumber yang jelas dan sesuai dengan pembahasan.'
				],
				formulas: [
					'Fakta: dapat diperiksa atau dibuktikan kebenarannya',
					'Opini: pendapat, penilaian, atau saran; periksa konteks sebelum menggolongkan perkiraan',
					'Fakta + penalaran yang tepat dapat memperkuat opini'
				],
				example: {
					question:
						'Tentukan apakah kalimat berikut termasuk fakta atau opini: “Menurut saya, sagu merupakan pilihan pangan lokal yang paling menarik untuk dikembangkan.”',
					steps: [
						'Perhatikan penanda pendapat “Menurut saya”.',
						'Kalimat tersebut berisi penilaian pribadi tentang sagu.',
						'Penilaian bahwa sagu merupakan pilihan yang paling menarik bersifat subjektif dan dapat berbeda antara satu orang dengan orang lain.'
					],
					answer:
						'Termasuk opini karena menyampaikan penilaian pribadi, bukan informasi yang dapat dibuktikan secara langsung.'
				}
			},
			{
				title: 'Membangun Paragraf Argumentasi',
				explanation: [
					'Paragraf argumentasi yang baik memiliki hubungan antarkalimat yang jelas. Setiap kalimat harus mendukung pembahasan utama, bukan sekadar kumpulan informasi yang tidak saling berkaitan.',
					'Kohesi adalah keterkaitan bentuk bahasa dalam sebuah teks. Keterkaitan tersebut dapat dibangun melalui pengulangan kata penting, penggunaan kata ganti, dan konjungsi yang tepat.',
					'Koherensi adalah keterkaitan makna atau hubungan logis antargagasan. Paragraf yang koheren memiliki urutan pemikiran yang masuk akal sehingga pembaca dapat mengikuti pembahasannya.',
					'Kohesi dan koherensi saling melengkapi. Penggunaan kata penghubung saja belum tentu membuat paragraf menjadi padu apabila hubungan gagasannya tidak logis.',
					'Untuk menyusun teks argumentasi tentang ketahanan pangan lokal, tentukan topik, rumuskan pendapat utama, kumpulkan fakta pendukung, susun kerangka, kemudian kembangkan menjadi paragraf yang saling berhubungan.'
				],
				formulas: [
					'Kohesi = keterkaitan bentuk atau unsur bahasa',
					'Koherensi = keterkaitan makna dan hubungan logis gagasan',
					'Struktur latihan Bab 1: pendahuluan → isi → penutup',
					'Teks argumentasi Bab 1: lima paragraf, dengan pendahuluan, pembahasan, dan penutup'
				],
				example: {
					question:
						'“Indonesia memiliki banyak sumber pangan lokal. Oleh karena itu, masyarakat perlu mengenal dan memanfaatkannya.” Apa hubungan kedua kalimat tersebut?',
					steps: [
						'Kalimat pertama menyampaikan fakta umum tentang keberagaman pangan lokal.',
						'Kalimat kedua menyampaikan saran sebagai tindak lanjut dari informasi sebelumnya.',
						'Frasa “oleh karena itu” menghubungkan kedua kalimat dengan hubungan simpulan atau akibat.'
					],
					answer:
						'Kedua kalimat memiliki hubungan logis. Kalimat kedua merupakan tindak lanjut atau simpulan dari informasi pada kalimat pertama.'
				}
			},
			{
				title: 'Konjungsi dan Hubungan Antarkalimat',
				explanation: [
					'Konjungsi adalah kata penghubung yang digunakan untuk menghubungkan satuan bahasa, seperti kata, frasa, klausa, atau kalimat. Penggunaannya membantu memperjelas hubungan antargagasan.',
					'Konjungsi koordinatif menghubungkan dua unsur atau lebih yang memiliki kedudukan setara. Contohnya adalah dan untuk penambahan, atau untuk pilihan, serta tetapi dan melainkan untuk hubungan perlawanan.',
					'Konjungsi pertentangan menunjukkan adanya perbedaan atau perlawanan gagasan. Tetapi menghubungkan unsur setara dalam satu kalimat. Melainkan juga termasuk konjungsi koordinatif yang lazim digunakan untuk mengoreksi atau mengganti unsur sebelumnya, terutama dalam pola bukan ..., melainkan .... Namun dan akan tetapi lazim digunakan sebagai penghubung antarkalimat.',
					'Perhatikan perbedaannya: “Pangan lokal beragam, tetapi pemanfaatannya belum maksimal.” menggunakan tetapi di dalam satu kalimat. Sementara itu, “Pangan lokal beragam. Namun, pemanfaatannya belum maksimal.” menggunakan namun untuk menghubungkan kalimat berikutnya.',
					'Konjungsi subordinatif menghubungkan unsur yang tidak setara, misalnya hubungan sebab, waktu, syarat, tujuan, atau konsesi. Contohnya karena, ketika, jika, agar, dan meskipun.',
					'Konjungsi antarkalimat menghubungkan satu kalimat dengan kalimat sebelumnya. Contohnya akan tetapi, sebaliknya, selain itu, oleh karena itu, dan dengan demikian. Penghubung ini umumnya berada di awal kalimat dan diikuti tanda koma.',
					'Pemilihan konjungsi harus sesuai dengan hubungan makna yang ingin disampaikan. Jangan menggunakan dua konjungsi pertentangan sekaligus jika membuat struktur kalimat menjadi tidak tepat.'
				],
				formulas: [
					'Koordinatif: menghubungkan unsur yang setara',
					'Subordinatif: menghubungkan unsur yang tidak setara',
					'Penambahan: dan, serta, juga',
					'Pilihan: atau',
					'Perlawanan dalam satu kalimat: tetapi',
					'Koreksi atau perlawanan setelah bukan/tidak: melainkan',
					'Pertentangan antarkalimat: namun, akan tetapi, sebaliknya',
					'Sebab: karena, sebab',
					'Akibat atau simpulan: akibatnya, oleh karena itu, jadi'
				],
				example: {
					question:
						'“Singkong mudah ditemukan di berbagai daerah. Namun, pemanfaatannya sebagai bahan pangan masih perlu dikembangkan.” Mengapa kata “namun” tepat digunakan?',
					steps: [
						'Kalimat pertama menyatakan bahwa singkong mudah ditemukan.',
						'Kalimat kedua menunjukkan keadaan yang berlawanan dengan potensi tersebut, yaitu pemanfaatannya yang belum maksimal.',
						'Kata “namun” menghubungkan dua kalimat dengan hubungan pertentangan.'
					],
					answer:
						'Kata “namun” tepat karena menghubungkan dua kalimat yang memiliki gagasan berlawanan atau bertentangan.'
				}
			},
			{
				title: 'Memahami Poster Persuasi',
				explanation: [
					'Poster adalah media publikasi berupa tulisan dan gambar yang dipasang di tempat yang dapat dilihat banyak orang. Poster digunakan untuk menyampaikan informasi, pengumuman, promosi, atau ajakan.',
					'Poster persuasi bertujuan memengaruhi pembaca agar tertarik, memahami, atau melakukan tindakan tertentu. Dalam Bab 1, poster digunakan untuk mempromosikan pangan lokal Indonesia.',
					'Poster yang baik memiliki pesan singkat, jelas, dan mudah dipahami. Kalimat ajakan harus sesuai dengan tujuan poster, sedangkan gambar perlu mendukung pesan yang disampaikan.',
					'Komposisi tulisan dan gambar perlu seimbang. Pemilihan warna harus menarik dan memiliki kontras yang cukup agar informasi tetap mudah dibaca.',
					'Jenis poster berdasarkan tujuannya antara lain poster niaga atau komersial, poster kegiatan, poster layanan masyarakat, dan poster pendidikan atau kelas.',
					'Poster niaga digunakan untuk menawarkan produk atau jasa. Poster kegiatan menginformasikan acara. Poster layanan masyarakat menyampaikan pesan untuk kepentingan umum, sedangkan poster pendidikan berisi informasi atau ajakan yang berkaitan dengan pembelajaran.'
				],
				formulas: [
					'Poster = pesan tertulis + visual pendukung',
					'Unsur utama: judul atau slogan, informasi, gambar, dan identitas penyelenggara jika diperlukan',
					'Ciri poster efektif: singkat, jelas, menarik, terbaca, dan sesuai sasaran pembaca',
					'Jenis: niaga, kegiatan, layanan masyarakat, dan pendidikan'
				],
				example: {
					question:
						'Buatlah kalimat persuasif untuk poster yang mengajak masyarakat mengonsumsi pangan lokal.',
					steps: [
						'Tentukan tindakan yang ingin didorong, yaitu mengenal dan mengonsumsi pangan lokal.',
						'Gunakan kalimat singkat dengan kata ajakan.',
						'Pastikan pesan mudah dipahami dan sesuai dengan gambar poster.'
					],
					answer:
						'“Kenali Pangan Lokal, Dukung Ketahanan Pangan Indonesia!”'
				}
			},
			{
				title: 'Menyusun Teks Argumentasi dan Poster',
				explanation: [
					'Penulisan teks argumentasi diawali dengan menentukan topik dan pendapat utama. Untuk Bab 1, topik yang dapat dipilih adalah pentingnya mengonsumsi sumber karbohidrat selain beras.',
					'Setelah menentukan pendapat, kumpulkan fakta dan data yang relevan. Periksa sumber informasi, tahun penerbitan, serta kesesuaian data dengan pernyataan yang akan disampaikan.',
					'Susun kerangka yang terdiri atas pendahuluan, beberapa paragraf pembahasan, dan penutup. Bagian pembahasan berisi alasan serta bukti yang mendukung pendapat utama.',
					'Kembangkan kerangka menjadi lima paragraf. Setiap paragraf harus memiliki satu gagasan utama dan kalimat pendukung yang saling berkaitan.',
					'Periksa kembali ejaan, tanda baca, pilihan kata, kohesi, dan koherensi. Pastikan simpulan sesuai dengan pembahasan dan tidak memperkenalkan klaim baru yang belum didukung.',
					'Poster dapat dibuat sebagai media pendukung untuk menyampaikan pesan utama secara lebih ringkas. Pilih satu pesan penting, gunakan visual yang relevan, dan susun teks agar dapat dibaca dengan cepat.'
				],
				formulas: [
					'Langkah menulis: tentukan topik → susun pendapat → kumpulkan bukti → buat kerangka → kembangkan → sunting',
					'Kerangka teks: pendahuluan → pembahasan → penutup',
					'Poster: satu pesan utama yang disampaikan secara ringkas dan menarik'
				],
				example: {
					question:
						'Tentukan gagasan utama untuk teks argumentasi bertema “Pentingnya Diversifikasi Pangan”.',
					steps: [
						'Tentukan persoalan: masyarakat terlalu bergantung pada beras.',
                        						'Pilih pendapat utama yang dapat dibuktikan melalui alasan dan data.',
						'Rumuskan gagasan yang mencakup manfaat keberagaman sumber pangan.'
					],
					answer:
						'Diversifikasi pangan perlu dikembangkan agar masyarakat tidak hanya bergantung pada beras dan dapat memanfaatkan sumber pangan lokal secara lebih optimal.'
				}
			}
		]
	},
	{
		key: 'news',
		lessons: [
			{
				title: 'Pengertian dan Karakteristik Teks Berita',
				explanation: [
					'Teks berita adalah teks yang menyampaikan informasi mengenai peristiwa atau kejadian yang penting dan menarik bagi masyarakat. Berita disusun berdasarkan fakta yang diperoleh melalui pengumpulan dan pemeriksaan informasi.',
					'Berita yang baik harus akurat, aktual, jelas, dan dapat dipercaya. Akurat berarti informasi sesuai dengan keadaan sebenarnya, sedangkan aktual berarti memiliki nilai kebaruan atau berkaitan dengan peristiwa yang sedang menjadi perhatian.',
					'Berita perlu disampaikan secara objektif. Penulis atau wartawan harus membedakan fakta dari pendapat pribadi dan tidak mengubah informasi agar sesuai dengan kepentingan tertentu.',
					'Informasi berita dapat berasal dari pengamatan langsung, wawancara narasumber, dokumen, laporan resmi, atau sumber lain yang dapat dipertanggungjawabkan.',
					'Pembaca juga perlu memiliki literasi media. Periksa isi berita, identitas media, sumber informasi, tanggal penerbitan, dan kesesuaian judul dengan isi sebelum mempercayai atau menyebarkannya.'
				],
				formulas: [
					'Berita = informasi peristiwa yang disampaikan berdasarkan fakta',
					'Ciri utama: faktual, aktual, akurat, jelas, dan objektif',
					'Periksa berita: sumber → tanggal → isi → bukti → kesesuaian judul'
				],
				example: {
					question:
						'Mengapa sebuah berita harus berdasarkan fakta dan tidak boleh hanya berisi pendapat penulis?',
					steps: [
						'Berita bertujuan menyampaikan informasi kepada masyarakat.',
						'Informasi perlu dapat diperiksa kebenarannya agar pembaca tidak menerima kabar yang keliru.',
						'Pendapat pribadi yang tidak dibuktikan dapat membuat berita menjadi tidak objektif.'
					],
					answer:
						'Karena berita harus dapat dipercaya dan dipertanggungjawabkan. Fakta membantu pembaca memahami peristiwa sesuai keadaan sebenarnya.'
				}
			},
			{
				title: 'Unsur Berita: ADIKSIMBA',
				explanation: [
					'Unsur berita dikenal melalui rumus 5W+1H, yang dalam pembelajaran Bahasa Indonesia sering disebut ADIKSIMBA: Apa, Di mana, Kapan, Siapa, Mengapa, dan Bagaimana.',
					'Apa menjelaskan peristiwa yang terjadi. Di mana menunjukkan lokasi peristiwa. Kapan menerangkan waktu kejadian. Siapa menyebutkan orang atau pihak yang terlibat.',
					'Mengapa menjelaskan alasan atau penyebab terjadinya peristiwa. Bagaimana menjelaskan proses, kronologi, atau keadaan peristiwa tersebut.',
					'Keenam unsur membantu pembaca memperoleh informasi secara lengkap. Namun, tidak semua berita memiliki keenam unsur dengan panjang yang sama. Penulis menyesuaikan kedalaman informasi dengan peristiwa yang diberitakan.',
					'Informasi jumlah, misalnya berapa banyak peserta atau benda yang terlibat, dapat muncul dalam berita. Akan tetapi, “How many” bukan salah satu dari enam unsur ADIKSIMBA. Angka tersebut menjadi rincian yang melengkapi unsur siapa atau apa, sesuai konteks kalimat.',
					'Saat menganalisis berita, jangan menyamakan unsur apa dengan mengapa. Apa menjawab peristiwa yang terjadi, sedangkan mengapa menjawab alasan atau penyebabnya.'
				],
				formulas: [
					'Apa = peristiwa',
					'Di mana = tempat',
					'Kapan = waktu',
					'Siapa = pihak yang terlibat',
					'Mengapa = alasan atau penyebab',
					'Bagaimana = proses atau kronologi'
				],
				example: {
					question:
						'“Pada Senin pagi, siswa SMK Negeri 8 mengadakan kegiatan penghijauan di halaman sekolah untuk menciptakan lingkungan yang lebih sejuk.” Tentukan unsur kapan, siapa, apa, di mana, dan mengapa.',
					steps: [
						'Kapan: Senin pagi.',
						'Siapa: siswa SMK Negeri 8.',
						'Apa: kegiatan penghijauan.',
						'Di mana: halaman sekolah.',
						'Mengapa: untuk menciptakan lingkungan yang lebih sejuk.'
					],
					answer:
						'Kapan: Senin pagi; Siapa: siswa SMK Negeri 8; Apa: penghijauan; Di mana: halaman sekolah; Mengapa: menciptakan lingkungan yang lebih sejuk.'
				}
			},
			{
				title: 'Struktur Teks Berita',
				explanation: [
					'Teks berita umumnya disusun menggunakan pola piramida terbalik. Informasi yang paling penting ditempatkan di bagian awal, kemudian diikuti informasi pendukung dan rincian tambahan.',
					'Bagian kepala berita atau lead memuat inti peristiwa dan informasi paling penting. Lead membantu pembaca memahami pokok berita meskipun belum membaca keseluruhan teks.',
					'Tubuh berita berisi penjelasan lebih rinci, seperti kronologi, keterangan narasumber, data, dan latar belakang peristiwa.',
					'Ekor berita memuat informasi tambahan yang tingkat kepentingannya lebih rendah dibandingkan bagian awal. Tidak semua berita memiliki bagian ekor yang panjang.',
					'Judul berita harus mewakili isi dan tidak menyesatkan. Judul yang sensasional tetapi tidak sesuai dengan isi dapat membuat pembaca salah memahami peristiwa.'
				],
				formulas: [
					'Pola piramida terbalik: informasi terpenting → penjelasan → informasi tambahan',
					'Judul: ringkas dan sesuai isi',
					'Lead: inti peristiwa',
					'Tubuh berita: rincian dan bukti pendukung',
					'Ekor berita: informasi tambahan'
				],
				example: {
					question:
						'Mengapa informasi paling penting diletakkan pada bagian awal teks berita?',
					steps: [
						'Pembaca dapat mengetahui inti peristiwa sejak awal.',
						'Informasi utama tetap tersampaikan meskipun pembaca tidak menyelesaikan seluruh bacaan.',
						'Rincian tambahan dapat ditempatkan setelah informasi utama.'
					],
					answer:
						'Karena struktur piramida terbalik mengutamakan informasi terpenting agar pembaca cepat memahami inti berita.'
				}
			},
			{
				title: 'Bahasa dan Penyajian Berita',
				explanation: [
					'Bahasa berita harus jelas, lugas, efektif, dan mudah dipahami. Pilihan kata harus sesuai dengan peristiwa serta tidak menimbulkan penafsiran yang membingungkan.',
					'Berita dapat menggunakan kutipan langsung untuk menyampaikan perkataan narasumber secara persis. Kutipan langsung biasanya ditandai dengan tanda petik dan mencantumkan identitas sumber perkataan.',
					'Keterangan seperti diduga, diperkirakan, atau menurut saksi digunakan ketika informasi masih memerlukan pemeriksaan atau ketika sumber pernyataannya perlu dijelaskan.',
					'Penulis perlu memeriksa data, angka, nama, lokasi, dan waktu. Angka dalam berita bukan sekadar hiasan, tetapi informasi yang harus memiliki sumber jelas.',
					'Konjungsi juga digunakan untuk menghubungkan informasi. Melainkan merupakan konjungsi koordinatif yang menyatakan koreksi atau perlawanan terhadap unsur sebelumnya. Kata ini lazim digunakan dalam pola “bukan ..., melainkan ...”, misalnya: “Kegiatan itu bukan berlangsung di aula, melainkan di lapangan sekolah.” Berbeda dengan namun dan akan tetapi yang lazim menghubungkan kalimat.'
				],
				formulas: [
					'Bahasa berita: jelas, lugas, efektif, dan objektif',
					'Kutipan langsung: perkataan narasumber yang ditulis sesuai ucapan',
					'Diduga / diperkirakan: penanda informasi yang belum dipastikan',
					'Melainkan: penanda perlawanan atau koreksi, biasanya mengikuti bentuk bukan atau tidak'
				],
				example: {
					question:
						'“Tim siswa tidak membuat robot untuk perlombaan sepak bola, melainkan robot untuk membantu proses penyelamatan.” Apa fungsi kata “melainkan” dalam kalimat tersebut?',
					steps: [
						'Perhatikan bagian sebelum kata melainkan: “tidak membuat robot untuk perlombaan sepak bola”.',
						'Perhatikan bagian setelahnya yang mengoreksi atau mengganti informasi sebelumnya.',
						'Kata melainkan menghubungkan dua unsur yang berlawanan atau saling mengoreksi.'
					],
					answer:
						'Melainkan berfungsi sebagai konjungsi koordinatif yang menyatakan perlawanan atau koreksi terhadap informasi sebelumnya.'
				}
			},
			{
				title: 'Menilai Kredibilitas dan Kelengkapan Berita',
				explanation: [
					'Berita perlu diperiksa sebelum dipercaya atau dibagikan. Pembaca harus menilai apakah sumbernya jelas, informasinya didukung bukti, dan isi berita sesuai dengan judul.',
					'Keseimbangan pemberitaan berarti informasi disajikan dengan mempertimbangkan pihak-pihak yang relevan. Jika terdapat perbedaan pendapat, berita sebaiknya memberi ruang bagi keterangan yang diperlukan agar pembaca memperoleh gambaran yang lebih utuh.',
					'Keterangan narasumber perlu dicatat dengan benar. Identitas, jabatan, dan hubungan narasumber dengan peristiwa harus jelas.',
					'Judul yang menyesatkan dapat membuat pembaca menarik kesimpulan yang tidak sesuai dengan isi berita. Karena itu, baca isi berita secara utuh dan jangan hanya mengandalkan judul.',
					'Periksa pula tanggal penerbitan. Informasi lama yang dibagikan kembali tanpa konteks dapat disalahartikan sebagai kejadian baru.'
				],
				formulas: [
					'Kredibilitas: sumber jelas + bukti + konteks + tanggal',
					'Keseimbangan: informasi relevan disajikan secara proporsional',
					'Jangan menyimpulkan isi berita hanya dari judul'
				],
				example: {
					question:
						'Sebuah judul berita menyatakan “Sekolah Ditutup Total!”, tetapi isi beritanya menjelaskan bahwa hanya satu ruang kelas yang sementara tidak digunakan. Apa yang harus dilakukan pembaca?',
					steps: [
						'Bandingkan judul dengan isi berita.',
						'Periksa informasi utama dan keterangan yang menjelaskan keadaan sebenarnya.',
						'Jangan menyebarkan judul sebelum memahami konteks dan memastikan informasinya.'
					],
					answer:
						'Pembaca perlu membaca isi berita secara lengkap, memeriksa sumbernya, dan tidak langsung mempercayai judul yang tidak sesuai dengan isi.'
				}
			},
			{
				title: 'Menyajikan Berita melalui Vlog',
				explanation: [
					'Vlog adalah konten video yang menyampaikan pengalaman, informasi, atau kegiatan dengan gaya penyajian yang dapat melibatkan narasi, gambar, dan suara.',
					'Dalam pembelajaran Bab 2, vlog digunakan untuk menyajikan berita inovasi dan kegiatan yang menarik, misalnya perkembangan teknologi, kegiatan kewirausahaan, serta layanan publik.',
					'Pembuatan vlog berita diawali dengan menentukan topik dan tujuan. Setelah itu, kumpulkan informasi, tentukan narasumber jika diperlukan, lalu susun alur penyajian.',
					'Isi vlog perlu disampaikan secara runtut. Pembukaan memperkenalkan topik, bagian utama menjelaskan informasi dan bukti, sedangkan penutup merangkum pesan penting.',
					'Kualitas informasi tetap lebih penting daripada efek visual. Pastikan narasi sesuai fakta, gambar relevan, suara terdengar jelas, dan identitas sumber informasi dicantumkan apabila diperlukan.'
				],
				formulas: [
					'Persiapan vlog: tentukan topik → kumpulkan informasi → buat naskah → rekam → sunting → periksa',
					'Struktur penyajian: pembukaan → isi → penutup',
					'Prioritas: akurasi informasi, kejelasan suara, visual relevan, dan alur runtut'
				],
				example: {
					question:
						'Buatlah rancangan singkat vlog berita tentang kegiatan pelatihan kewirausahaan di sekolah.',
					steps: [
						'Pembukaan: perkenalkan kegiatan, lokasi, dan waktu pelaksanaan.',
						'Isi: jelaskan tujuan kegiatan, peserta, materi pelatihan, serta keterangan narasumber.',
						'Penutup: sampaikan manfaat kegiatan dan simpulan berdasarkan informasi yang diperoleh.'
					],
					answer:
						'Vlog disusun dengan pembukaan yang memperkenalkan kegiatan, isi yang menjelaskan fakta dan keterangan narasumber, serta penutup yang merangkum manfaat kegiatan.'
				}
			}
		]
	},
	{
		key: 'short-story',
		lessons: [
			{
				title: 'Pengertian dan Karakteristik Cerpen',
				explanation: [
					'Cerpen atau cerita pendek adalah karya sastra berbentuk prosa fiksi yang menyajikan rangkaian peristiwa secara relatif singkat dan berpusat pada satu konflik utama.',
					'Cerpen memiliki tokoh, latar, alur, tema, sudut pandang, gaya bahasa, dan amanat. Unsur-unsur tersebut saling berkaitan dalam membangun cerita.',
					'Cerpen dapat mengangkat pengalaman sehari-hari, persoalan keluarga, kehidupan sosial, sejarah, atau peristiwa yang bersifat imajinatif. Cerita yang berlatar sejarah dapat membantu pembaca memahami kehidupan masyarakat pada masa tertentu.',
					'Cerpen yang baik tidak hanya menyampaikan rangkaian kejadian, tetapi juga membangun konflik dan perubahan keadaan tokoh sehingga pembaca dapat menangkap makna cerita.'
				],
				formulas: [
					'Cerpen = prosa fiksi dengan cerita relatif singkat dan konflik utama',
					'Unsur utama: tema, tokoh, penokohan, alur, latar, sudut pandang, gaya bahasa, dan amanat'
				],
				example: {
					question:
						'Mengapa cerpen biasanya berpusat pada satu konflik utama?',
					steps: [
						'Cerpen memiliki ruang penceritaan yang relatif terbatas.',
						'Konflik utama membantu cerita tetap terarah dan tidak melebar ke terlalu banyak persoalan.',
						'Peristiwa, tokoh, dan latar kemudian dikembangkan untuk mendukung konflik tersebut.'
					],
					answer:
						'Agar cerita tetap terfokus, runtut, dan memiliki perkembangan peristiwa yang jelas dalam ruang penceritaan yang relatif singkat.'
				}
			},
			{
				title: 'Unsur Intrinsik Cerpen',
				explanation: [
					'Unsur intrinsik adalah unsur pembangun cerita yang terdapat di dalam karya sastra. Unsur ini membentuk isi dan cara cerita disampaikan kepada pembaca.',
                    					'Tema adalah gagasan utama yang mendasari cerita. Tema dapat berkaitan dengan keluarga, persahabatan, perjuangan, kejujuran, kehidupan sosial, atau persoalan lainnya.',
					'Tokoh adalah pelaku dalam cerita, sedangkan penokohan merupakan cara pengarang menggambarkan sifat dan karakter tokoh. Tokoh protagonis umumnya menjadi tokoh yang mendapat perhatian atau membawa nilai yang didukung cerita; antagonis menjadi pihak yang menentang atau menimbulkan pertentangan; sedangkan tritagonis dapat berperan sebagai penengah atau tokoh pendukung.',
					'Watak dapat ditampilkan secara langsung melalui penjelasan narator atau tidak langsung melalui tindakan, dialog, pikiran, tanggapan tokoh lain, dan keadaan yang dialami tokoh. Karena itu, pembaca perlu menggunakan bukti dalam cerita ketika menyimpulkan sifat tokoh.',
					'Alur adalah rangkaian peristiwa dalam cerita. Alur maju bergerak dari peristiwa awal menuju akhir, alur mundur menghadirkan kembali peristiwa masa lalu, sedangkan alur campuran menggabungkan keduanya.',
					'Latar menunjukkan tempat, waktu, dan suasana terjadinya peristiwa. Sudut pandang menunjukkan posisi pencerita. Sudut pandang orang pertama menggunakan kata aku atau saya; pencerita dapat menjadi tokoh utama atau tokoh sampingan. Sudut pandang orang ketiga menggunakan nama tokoh atau kata ia dan dia; pencerita dapat mengetahui banyak hal tentang tokoh atau hanya mengikuti informasi yang diketahui tokoh tertentu.',
					'Gaya bahasa merupakan cara pengarang menggunakan bahasa untuk membangun suasana, penekanan, atau keindahan cerita. Amanat adalah pesan atau nilai yang dapat dipahami pembaca melalui keseluruhan cerita.'
				],
				formulas: [
					'Tema = gagasan utama cerita',
					'Tokoh = pelaku cerita; penokohan = penggambaran watak',
					'Protagonis = tokoh yang umumnya didukung cerita; antagonis = pihak penentang; tritagonis = tokoh penengah atau pendukung',
					'Penokohan langsung = watak dijelaskan; tidak langsung = watak disimpulkan dari bukti cerita',
					'Alur = rangkaian peristiwa',
					'Latar = tempat, waktu, dan suasana',
					'Sudut pandang = posisi pencerita (orang pertama atau orang ketiga)',
					'Amanat = pesan yang dapat dipetik dari cerita'
				],
				example: {
					question:
						'“Rani mengembalikan dompet yang ditemukannya kepada pemiliknya meskipun tidak ada orang yang melihat.” Unsur intrinsik apa yang paling jelas ditunjukkan oleh tindakan Rani?',
					steps: [
						'Perhatikan tindakan tokoh, yaitu mengembalikan dompet.',
						'Tindakan tersebut menunjukkan sifat jujur dan bertanggung jawab.',
						'Penggambaran sifat melalui tindakan termasuk penokohan tidak langsung.'
					],
					answer:
						'Penokohan tidak langsung. Watak jujur Rani diketahui melalui tindakannya.'
				}
			},
			{
				title: 'Unsur Ekstrinsik dan Nilai Kehidupan',
				explanation: [
					'Unsur ekstrinsik adalah unsur dari luar karya sastra yang memengaruhi penciptaan atau pemaknaan cerita. Unsur tersebut dapat berkaitan dengan latar belakang pengarang, keadaan masyarakat, sejarah, budaya, dan nilai kehidupan.',
					'Nilai moral berkaitan dengan sikap baik dan buruk, tanggung jawab, kejujuran, serta perilaku manusia. Nilai sosial berkaitan dengan hubungan antarmanusia dan kehidupan bermasyarakat.',
					'Nilai budaya berkaitan dengan adat istiadat, kebiasaan, tradisi, dan pandangan hidup suatu kelompok masyarakat. Nilai politik berhubungan dengan kekuasaan, pemerintahan, kebijakan, dan kehidupan bernegara.',
					'Nilai agama atau religius berkaitan dengan kepercayaan, hubungan manusia dengan Tuhan, dan penerapan ajaran agama dalam kehidupan.',
					'Satu cerpen dapat mengandung beberapa nilai sekaligus. Untuk menemukannya, perhatikan tindakan tokoh, konflik, dialog, latar sosial, dan akibat dari keputusan tokoh.'
				],
				formulas: [
					'Moral: baik-buruk perilaku dan tanggung jawab',
					'Sosial: hubungan dan kepedulian antarmanusia',
					'Budaya: adat, tradisi, dan kebiasaan masyarakat',
					'Politik: kekuasaan, pemerintahan, dan kebijakan',
					'Religius: kepercayaan dan nilai keagamaan'
				],
				example: {
					question:
						'“Warga desa bekerja bersama membersihkan saluran air agar lingkungan mereka tidak mudah banjir.” Nilai kehidupan apa yang paling menonjol?',
					steps: [
						'Perhatikan tindakan warga yang dilakukan secara bersama-sama.',
						'Kegiatan tersebut menunjukkan kerja sama dan kepedulian terhadap lingkungan.',
						'Kerja sama dalam kehidupan masyarakat termasuk nilai sosial.'
					],
					answer:
						'Nilai sosial, karena menggambarkan kerja sama dan kepedulian warga terhadap kepentingan bersama.'
				}
			},
			{
				title: 'Konflik, Alur, dan Perkembangan Tokoh',
				explanation: [
					'Konflik adalah pertentangan atau persoalan yang dihadapi tokoh dalam cerita. Konflik membuat cerita berkembang dan mendorong tokoh mengambil keputusan.',
					'Konflik internal terjadi di dalam diri tokoh, misalnya kebimbangan, rasa bersalah, atau pertentangan batin. Konflik eksternal terjadi antara tokoh dengan tokoh lain, masyarakat, atau lingkungan.',
					'Alur cerita dapat dibagi menjadi tahap pengenalan, munculnya konflik, peningkatan konflik, klimaks, dan penyelesaian. Tidak semua cerpen menampilkan setiap tahap secara terpisah atau berurutan secara sederhana.',
					'Perkembangan tokoh dapat dilihat dari perubahan sikap, cara berpikir, atau keputusan setelah mengalami konflik. Tokoh yang awalnya ragu dapat menjadi berani setelah menghadapi persoalan tertentu.',
					'Saat menganalisis cerpen, hubungkan konflik dengan tindakan tokoh dan akhir cerita. Jangan menentukan amanat hanya dari satu kalimat tanpa mempertimbangkan keseluruhan peristiwa.'
				],
				formulas: [
					'Konflik internal: pertentangan dalam diri tokoh',
					'Konflik eksternal: pertentangan dengan pihak atau keadaan di luar diri tokoh',
					'Alur umum: pengenalan → konflik → peningkatan konflik → klimaks → penyelesaian',
					'Perkembangan tokoh: keadaan awal → pengalaman atau konflik → perubahan'
				],
				example: {
					question:
						'“Dimas ingin mengakui kesalahannya, tetapi ia takut mengecewakan teman-temannya.” Termasuk jenis konflik apakah persoalan yang dialami Dimas?',
					steps: [
						'Perhatikan bahwa persoalan terjadi di dalam pikiran dan perasaan Dimas.',
						'Dimas mengalami pertentangan antara keinginan mengakui kesalahan dan rasa takut.',
						'Pertentangan yang terjadi dalam diri tokoh disebut konflik internal.'
					],
					answer:
						'Konflik internal, karena Dimas mengalami pertentangan batin dalam menentukan sikap.'
				}
			},
			{
				title: 'Mengenal Gaya Bahasa atau Majas',
				explanation: [
					'Majas adalah penggunaan bahasa secara khas untuk menimbulkan efek tertentu, seperti memperindah cerita, memperkuat makna, memberikan penekanan, atau menyampaikan sindiran.',
					'Majas perbandingan menghubungkan suatu hal dengan hal lain. Contohnya metafora, simile atau asosiasi, personifikasi, alegori, metonimia, dan eufemisme.',
					'Majas metafora membandingkan dua hal secara langsung tanpa kata pembanding. Simile membandingkan dua hal menggunakan kata seperti, bagai, laksana, atau bak. Personifikasi memberikan sifat atau tindakan manusia kepada benda atau hal nonmanusia.',
					'Alegori menyampaikan gagasan melalui gambaran atau cerita kiasan. Metonimia menggunakan nama yang berkaitan erat dengan suatu benda atau hal untuk mewakilinya. Eufemisme menggunakan ungkapan yang lebih halus untuk menggantikan ungkapan yang dianggap kasar atau kurang pantas.',
					'Majas pertentangan menampilkan makna yang berlawanan atau melebih-lebihkan keadaan. Contohnya hiperbola, litotes, paradoks, dan antitesis.',
					'Hiperbola melebih-lebihkan sesuatu untuk memberikan penekanan. Litotes merendahkan sesuatu sebagai bentuk kerendahan hati. Paradoks menghadirkan pertentangan yang tampak tidak masuk akal, tetapi dapat mengandung kebenaran. Antitesis memasangkan gagasan atau kata yang berlawanan.',
					'Majas penegasan digunakan untuk memperkuat pesan. Contohnya repetisi, pleonasme, retorika, dan aliterasi.',
					'Repetisi mengulang kata atau frasa untuk memberi penekanan. Pleonasme menggunakan kata berlebihan yang sebenarnya tidak diperlukan. Retorika berupa pertanyaan yang tidak menuntut jawaban. Aliterasi mengulang bunyi konsonan untuk menciptakan efek tertentu.',
					'Majas sindiran digunakan untuk menyampaikan kritik atau teguran. Contohnya ironi, sinisme, dan sarkasme. Ironi menyampaikan sindiran dengan makna yang berlawanan dari keadaan sebenarnya, sinisme menyampaikan sindiran secara lebih langsung, sedangkan sarkasme menggunakan ungkapan yang sangat tajam atau keras.',
					'Pengelompokan majas dapat sedikit berbeda di antara buku atau referensi. Untuk pembelajaran ini, gunakan pengelompokan yang diberikan dalam materi kelas dan perhatikan fungsi majas dalam konteks kalimat.'
				],
				formulas: [
					'Perbandingan: metafora ("Ia tulang punggung keluarga"), simile ("Wajahnya bersinar seperti bulan"), personifikasi ("Angin berbisik")',
					'Alegori: "Dalam perjalanan hidup, ia melewati jembatan kesabaran, menghadapi badai cobaan, lalu menemukan cahaya harapan"; metonimia: "Ia membaca berita melalui Kompas"; eufemisme: "Beliau telah berpulang"',
					'Pertentangan: hiperbola ("Aku menunggumu seribu tahun"), litotes ("Silakan mampir ke gubuk kami"), paradoks ("Di tengah keramaian, ia merasa kesepian"), antitesis ("Tua-muda ikut bergotong royong")',
					'Penegasan: repetisi ("Kita harus belajar, belajar, dan belajar"), pleonasme ("Ia turun ke bawah"), retorika ("Siapa yang tidak ingin hidup damai?"), aliterasi ("Budi berburu burung biru")',
					'Sindiran: ironi ("Rapi sekali kamarmu" untuk kamar yang berantakan), sinisme ("Kamu memang tidak pernah serius mengerjakan tugas"), sarkasme ("Hebat sekali, hal sesederhana itu saja kamu abaikan!")'
				],
				example: {
					question:
						'“Angin malam berbisik di antara pepohonan.” Termasuk majas apakah kalimat tersebut?',
					steps: [
						'Perhatikan subjek kalimat, yaitu angin.',
						'Angin digambarkan melakukan tindakan manusia, yaitu berbisik.',
						'Pemberian sifat atau tindakan manusia kepada benda atau alam disebut personifikasi.'
					],
					answer:
						'Personifikasi, karena angin digambarkan seolah-olah dapat berbisik seperti manusia.'
				}
			},
			{
				title: 'Menulis Cerpen dari Pengalaman Sehari-hari',
				explanation: [
					'Cerpen dapat dikembangkan dari pengalaman pribadi atau peristiwa yang diamati dalam kehidupan sehari-hari. Pengalaman sederhana dapat menjadi cerita menarik apabila memiliki tokoh, konflik, dan perubahan keadaan.',
					'Tentukan tema dan pesan yang ingin disampaikan. Setelah itu, pilih tokoh, latar tempat dan waktu, serta konflik yang sesuai dengan tema.',
					'Susun alur agar peristiwa berkembang secara masuk akal. Tokoh sebaiknya memiliki tujuan atau persoalan yang mendorong terjadinya tindakan dan perubahan.',
					'Gunakan dialog dan deskripsi secara seimbang. Dialog dapat memperlihatkan hubungan antartokoh, sedangkan deskripsi membantu pembaca membayangkan suasana dan keadaan.',
					'Setelah selesai menulis, periksa kembali keterpaduan cerita, konsistensi sudut pandang, pilihan kata, ejaan, dan tanda baca. Pastikan akhir cerita memberikan penyelesaian atau makna yang sesuai.'
				],
				formulas: [
					'Proses menulis: pengalaman → tema → tokoh dan latar → konflik → alur → draf → penyuntingan',
					'Cerita yang runtut memiliki hubungan sebab-akibat yang masuk akal',
					'Dialog dan deskripsi digunakan sesuai kebutuhan cerita'
				],
				example: {
					question:
						'Buatlah kerangka sederhana cerpen bertema kejujuran di lingkungan sekolah.',
					steps: [
						'Tema: kejujuran.',
						'Tokoh: seorang siswa yang menemukan barang milik temannya.',
						'Konflik: tokoh tergoda untuk menyimpan barang tersebut, tetapi merasa bersalah.',
						'Klimaks: tokoh memutuskan mengembalikan barang kepada pemiliknya.',
						'Penyelesaian: pemilik barang berterima kasih dan hubungan mereka menjadi lebih baik.'
					],
					answer:
						'Kerangka tersebut menggambarkan konflik tentang kejujuran, keputusan tokoh, dan penyelesaian yang sesuai dengan tema cerita.'
				}
			},
			{
				title: 'Menulis Resensi Cerpen',
				explanation: [
					'Resensi adalah tulisan yang membahas dan menilai sebuah karya. Resensi cerpen membantu pembaca mengenal isi cerita sekaligus mengetahui kelebihan dan kekurangannya.',
					'Bagian awal resensi memuat judul resensi dan identitas karya, seperti judul cerpen atau buku, nama pengarang, penerbit, dan tahun terbit apabila tersedia.',
					'Sinopsis berisi ringkasan isi cerita secara singkat. Sinopsis perlu menyampaikan gambaran cerita tanpa harus mengungkap seluruh detail atau akhir cerita.',
					'Bagian kelebihan menjelaskan hal yang dinilai baik, misalnya pengembangan tokoh, alur, tema, gaya bahasa, atau pesan cerita. Bagian kekurangan menyampaikan hal yang masih dapat diperbaiki dengan alasan yang jelas.',
					'Penutup berisi simpulan dan rekomendasi. Penilaian harus disampaikan secara objektif dan disertai alasan, bukan hanya menyatakan suka atau tidak suka.'
				],
				formulas: [
					'Struktur resensi: judul → identitas karya → sinopsis → kelebihan → kekurangan → penutup atau rekomendasi',
					'Penilaian yang baik: pendapat + alasan yang jelas',
					'Sinopsis: ringkas, runtut, dan tidak harus membocorkan seluruh akhir cerita'
				],
				example: {
					question:
						'Mengapa bagian kelebihan dan kekurangan perlu disertai alasan dalam sebuah resensi?',
					steps: [
						'Resensi bertujuan memberikan penilaian terhadap suatu karya.',
						'Penilaian tanpa alasan hanya berupa pendapat yang belum dijelaskan.',
						'Alasan membantu pembaca memahami dasar penilaian dan mempertimbangkan rekomendasi.'
					],
					answer:
						'Agar penilaian lebih objektif, jelas, dan dapat dipertanggungjawabkan kepada pembaca.'
				}
			},
			{
				title: 'Menganalisis Cerpen dan Nilai yang Terkandung',
				explanation: [
					'Analisis cerpen dilakukan dengan membaca cerita secara utuh, kemudian mengidentifikasi unsur intrinsik dan ekstrinsiknya. Jangan mengambil kesimpulan hanya dari judul atau satu bagian cerita.',
					'Dalam pembelajaran Bab 3, cerita seperti “Mengapa Mereka Berdoa kepada Pohon” karya Faisal Oddang, “Tukang Cukur” karya Budi Darma, dan “Tanah Air” karya Martin Aleida dapat digunakan untuk mengamati hubungan antara tokoh, konflik, latar, dan kondisi sosial.',
					'Cerita yang berlatar sejarah dapat memuat keadaan politik, sosial, dan budaya pada masa tertentu. Pembaca perlu membedakan peristiwa dalam cerita dengan fakta sejarah yang dapat diverifikasi melalui sumber lain.',
					'Saat menemukan nilai kehidupan, sertakan bukti berupa tindakan tokoh, dialog, atau peristiwa yang mendukung penafsiran. Dengan begitu, analisis tidak hanya berupa dugaan pembaca.',
					'Kesimpulan analisis sebaiknya menjelaskan hubungan tema, konflik, karakter, dan amanat. Perhatikan bagaimana keseluruhan cerita membangun pesan yang ingin disampaikan pengarang.'
				],
				formulas: [
					'Analisis: baca utuh → temukan unsur → cari bukti cerita → tafsirkan → simpulkan',
					'Gunakan tindakan, dialog, dan peristiwa sebagai bukti penafsiran',
					'Fakta sejarah perlu dibedakan dari unsur fiksi dalam cerpen'
				],
				example: {
					question:
						'Mengapa analisis nilai sosial dalam cerpen harus disertai bukti dari cerita?',
					steps: [
						'Nilai sosial merupakan hasil penafsiran terhadap hubungan dan tindakan tokoh.',
						'Bukti cerita menunjukkan dasar penafsiran tersebut.',
						'Bukti membuat analisis lebih kuat dan tidak sekadar menjadi pendapat pribadi.'
					],
					answer:
						'Agar penafsiran dapat dipertanggungjawabkan dan sesuai dengan peristiwa yang benar-benar digambarkan dalam cerpen.'
				}
			}
		]
	}
];