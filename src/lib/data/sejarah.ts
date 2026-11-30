
export type HistoryMaterialLesson = {
	title: string;
	explanation: string[];
	formulas?: string[];
	example?: {
		title: string;
		question: string;
		steps: string[];
		answer: string;
	};
};

export type HistoryMaterialTopic = {
	key: string;
	lessons: HistoryMaterialLesson[];
};

export const sejarahMaterials: HistoryMaterialTopic[] = [
	{
		key: 'colonialism',
		lessons: [
			{
				title: 'Latar Belakang Kedatangan Bangsa Barat',
				explanation: [
					'Kedatangan bangsa Barat ke Nusantara didorong oleh keinginan memperoleh rempah-rempah, mencari kekayaan, memperluas kekuasaan, dan menyebarkan agama.',
					'Semangat 3G menjadi pendorong penjelajahan samudra, yaitu Gold (kekayaan), Glory (kejayaan), dan Gospel (penyebaran agama).',
					'Jatuhnya Konstantinopel ke tangan Turki Utsmani pada tahun 1453 mengganggu jalur perdagangan antara Eropa dan Asia. Bangsa Eropa kemudian mencari jalur laut alternatif menuju pusat rempah-rempah.',
					'Kemajuan teknologi pelayaran, seperti kompas, peta, dan kapal, turut mendukung penjelajahan samudra.'
				]
			},
			{
				title: 'Penjelajahan Samudra dan Kedatangan Bangsa Barat',
				explanation: [
					'Bartolomeu Dias mencapai Tanjung Harapan pada tahun 1488. Peristiwa ini membuka peluang bagi Portugis untuk menemukan jalur laut menuju Asia.',
					'Vasco da Gama berhasil mencapai Kalikut, India, pada tahun 1498.',
					'Portugis menguasai Malaka pada tahun 1511 di bawah pimpinan Alfonso de Albuquerque, kemudian melanjutkan pelayaran menuju Maluku.',
					'Spanyol juga datang ke Maluku dan terlibat persaingan dengan Portugis. Perselisihan keduanya diselesaikan melalui Perjanjian Zaragoza tahun 1529.',
					'Belanda tiba di Banten pada tahun 1596 di bawah pimpinan Cornelis de Houtman. Kedatangan tersebut menjadi awal keterlibatan Belanda dalam perdagangan di Nusantara.'
				]
			},
			{
				title: 'VOC dan Monopoli Perdagangan',
				explanation: [
					'Vereenigde Oostindische Compagnie (VOC) didirikan pada 20 Maret 1602 untuk menyatukan perusahaan dagang Belanda dan memperkuat persaingan menghadapi bangsa Eropa lainnya.',
					'VOC memperoleh hak oktroi, yaitu hak istimewa dari pemerintah Belanda. Hak tersebut mencakup monopoli perdagangan, mencetak uang, membentuk tentara, membangun benteng, serta membuat perjanjian dengan penguasa setempat.',
					'VOC menerapkan berbagai kebijakan untuk mempertahankan monopoli, seperti contingenten, verplichte leverantie, ekstirpasi, dan pelayaran hongi.',
					'Korupsi, utang, biaya perang yang besar, serta perdagangan ilegal oleh pegawai VOC menyebabkan kemunduran perusahaan tersebut. VOC akhirnya dibubarkan pada tahun 1799.'
				]
			},
			{
				title: 'Pemerintahan Daendels dan Raffles',
				explanation: [
					'Setelah VOC dibubarkan, wilayah kekuasaannya diambil alih pemerintah Belanda. Herman Willem Daendels diangkat sebagai Gubernur Jenderal pada tahun 1808.',
					'Tugas utama Daendels adalah mempertahankan Pulau Jawa dari serangan Inggris. Ia membangun Jalan Raya Pos dari Anyer hingga Panarukan dan memperkuat sistem pertahanan.',
					'Pada tahun 1811, Inggris berhasil menguasai Jawa. Thomas Stamford Raffles kemudian menjalankan pemerintahan dan menerapkan sistem sewa tanah atau landrent.',
					'Melalui Konvensi London tahun 1814, Inggris sepakat mengembalikan wilayah Hindia Belanda kepada Belanda. Penyerahan kekuasaan dilaksanakan pada tahun 1816.'
				]
			},
			{
				title: 'Kebijakan Kolonial Belanda',
				explanation: [
					'Cultuurstelsel atau Sistem Tanam Paksa mulai diterapkan pada tahun 1830 oleh Gubernur Jenderal Johannes van den Bosch. Tujuannya adalah meningkatkan pemasukan pemerintah kolonial melalui penanaman tanaman ekspor.',
					'Pelaksanaan Tanam Paksa sering menyimpang dari aturan. Rakyat mengalami beban kerja berat, kehilangan lahan, dan menghadapi kesulitan pangan.',
					'Pada tahun 1870, pemerintah kolonial mulai menerapkan kebijakan ekonomi liberal melalui Undang-Undang Agraria dan Undang-Undang Gula. Kebijakan ini membuka kesempatan bagi perusahaan swasta untuk menanamkan modal di Hindia Belanda.',
					'Politik Etis mulai diperkenalkan pada tahun 1901. Kebijakan ini berkaitan dengan gagasan balas budi kepada rakyat pribumi melalui edukasi, irigasi, dan emigrasi.',
					'Pendidikan yang berkembang pada masa Politik Etis turut melahirkan kaum terpelajar yang kemudian berperan dalam pergerakan nasional.'
				]
			},
			{
				title: 'Perlawanan Rakyat terhadap Kolonialisme',
				explanation: [
					'Perlawanan rakyat Indonesia sebelum abad ke-20 umumnya bersifat kedaerahan, dipimpin oleh tokoh berpengaruh, mengandalkan kekuatan fisik, dan belum memiliki persatuan nasional.',
					'Perang Diponegoro berlangsung pada tahun 1825–1830. Belanda menerapkan strategi Benteng Stelsel dengan membangun benteng-benteng untuk mempersempit ruang gerak pasukan Diponegoro.',
					'Pada 28 Maret 1830, Pangeran Diponegoro ditangkap di Magelang ketika menghadiri perundingan dengan pihak Belanda.',
					'Di Aceh, Snouck Hurgronje menyarankan Belanda untuk menjalin kerja sama dengan uleebalang dan melemahkan pengaruh ulama yang memimpin perlawanan.',
					'Di Bali, konflik dengan Belanda berkaitan dengan hak Tawan Karang, yaitu hak kerajaan untuk mengambil kapal beserta muatannya yang terdampar di wilayahnya.',
					'Perang Padri awalnya merupakan konflik antara Kaum Padri dan Kaum Adat. Dalam perkembangannya, keduanya bekerja sama menghadapi campur tangan Belanda.'
				]
			},
			{
				title: 'Revolusi Dunia dan Pengaruhnya terhadap Indonesia',
				explanation: [
					'Revolusi di berbagai negara turut memengaruhi munculnya kesadaran mengenai kebebasan, persamaan hak, dan kemerdekaan di Indonesia.',
					'Revolusi Amerika berlangsung pada 1765–1783 dan melahirkan kemerdekaan Amerika Serikat pada tahun 1776.',
					'Revolusi Prancis berlangsung pada 1789–1799 dengan semboyan liberté, égalité, fraternité yang berarti kebebasan, persamaan, dan persaudaraan.',
					'Revolusi Rusia tahun 1917 mengakhiri kekuasaan Tsar dan membawa perubahan besar dalam sistem pemerintahan Rusia.',
					'Gagasan nasionalisme, demokrasi, dan hak menentukan nasib sendiri ikut memengaruhi pemikiran kaum terpelajar Indonesia.'
				]
			}
		]
	},
	{
		key: 'national-movement',
		lessons: [
			{
				title: 'Lahirnya Pergerakan Nasional',
				explanation: [
					'Pergerakan nasional merupakan bentuk perjuangan bangsa Indonesia yang mulai menggunakan organisasi modern, pendidikan, pers, dan strategi politik untuk mencapai kemajuan serta kemerdekaan.',
					'Pergerakan nasional berkembang karena munculnya kaum terpelajar, meningkatnya kesadaran kebangsaan, pengaruh pendidikan, serta inspirasi dari pergerakan bangsa lain.',
					'Tahun 1908 sering dijadikan penanda awal Kebangkitan Nasional karena berdirinya Budi Utomo pada 20 Mei 1908.'
				]
			},
			{
				title: 'Organisasi Pergerakan Nasional',
				explanation: [
					'Budi Utomo berdiri pada 20 Mei 1908 dan dipelopori oleh dr. Soetomo bersama para pelajar STOVIA. Organisasi ini bergerak terutama dalam bidang pendidikan dan kebudayaan.',
					'Taman Siswa didirikan oleh Ki Hadjar Dewantara pada 3 Juli 1922 di Yogyakarta. Organisasi ini memperjuangkan pendidikan bagi rakyat Indonesia.',
					'Parindra terbentuk pada tahun 1935 melalui penggabungan beberapa organisasi, termasuk Budi Utomo dan Persatuan Bangsa Indonesia. Organisasi ini dipimpin oleh dr. Soetomo.',
					'GAPI atau Gabungan Politik Indonesia dibentuk pada 21 Mei 1939. Salah satu tuntutan utamanya adalah Indonesia Berparlemen.'
				]
			},
			{
				title: 'Sumpah Pemuda',
				explanation: [
					'Kongres Pemuda II dilaksanakan pada 27–28 Oktober 1928. Dalam kongres tersebut, para pemuda menyatakan ikrar yang dikenal sebagai Sumpah Pemuda.',
					'Sumpah Pemuda menegaskan satu tanah air, satu bangsa, dan satu bahasa persatuan, yaitu Indonesia.',
					'Peristiwa ini menjadi tonggak penting dalam perkembangan identitas nasional dan memperkuat persatuan pemuda dari berbagai daerah.'
				]
			},
			{
				title: 'Strategi Perjuangan Organisasi Nasional',
				explanation: [
					'Organisasi pergerakan nasional memiliki strategi perjuangan yang berbeda. Ada organisasi yang memilih bekerja sama dengan pemerintah kolonial atau kooperatif, sedangkan organisasi lain menolak kerja sama atau bersikap nonkooperatif.',
					'Partindo atau Partai Indonesia dipimpin oleh Ir. Soekarno dan mengutamakan aksi massa serta perjuangan politik untuk mencapai kemerdekaan.',
					'PNI Baru atau Pendidikan Nasional Indonesia berkembang dengan tokoh Mohammad Hatta dan Sutan Sjahrir. Organisasi ini menekankan pendidikan politik dan pembentukan kader yang sadar akan tujuan kemerdekaan.',
					'Perbedaan utama keduanya terletak pada pendekatan perjuangan: Partindo lebih menekankan mobilisasi massa, sedangkan PNI Baru lebih menekankan pendidikan kader.'
				]
			},
			{
				title: 'Perkembangan Dunia dan Pergerakan Nasional',
				explanation: [
					'Perang Dunia I berlangsung pada tahun 1914–1918 dan melibatkan dua kelompok besar, yaitu Blok Sekutu dan Blok Sentral.',
					'Perang ini berakhir dengan gencatan senjata pada 11 November 1918. Perjanjian Versailles ditandatangani pada tahun 1919.',
					'Gagasan hak menentukan nasib sendiri setelah Perang Dunia I turut memengaruhi perjuangan bangsa-bangsa terjajah, termasuk Indonesia.',
					'Perkembangan tersebut ikut mendorong organisasi pergerakan nasional untuk memperjuangkan kemerdekaan melalui jalur politik dan pendidikan.'
				]
			}
		]
	},
	{
		key: 'japanese-occupation',
		lessons: [
			{
				title: 'Masuknya Jepang ke Indonesia',
				explanation: [
					'Jepang mulai menyerang wilayah Hindia Belanda dengan mendarat di Tarakan pada 11 Januari 1942.',
					'Belanda menyerah kepada Jepang melalui Perjanjian Kalijati pada 8 Maret 1942. Sejak saat itu, kekuasaan kolonial Belanda di Indonesia berakhir dan digantikan oleh pemerintahan militer Jepang.',
					'Jepang menggunakan propaganda untuk menarik simpati rakyat Indonesia. Salah satunya adalah Gerakan Tiga A yang menyebut Jepang sebagai pemimpin, pelindung, dan cahaya Asia.',
					'Jepang juga menjanjikan kemerdekaan kepada Indonesia ketika posisinya dalam Perang Pasifik semakin terdesak.'
				]
			},
			{
				title: 'Kebijakan Jepang dalam Bidang Sosial dan Ekonomi',
				explanation: [
					'Jepang membentuk tonarigumi, yaitu kelompok lingkungan yang terdiri atas sejumlah keluarga untuk membantu pengawasan masyarakat, pendataan, dan mobilisasi kebutuhan perang.',
					'Romusa merupakan pengerahan tenaga kerja secara paksa untuk mendukung kepentingan perang Jepang. Banyak rakyat mengalami penderitaan akibat kondisi kerja dan kehidupan yang buruk.',
					'Jepang mengeksploitasi hasil pertanian dan sumber daya alam Indonesia untuk memenuhi kebutuhan militernya.',
					'Dalam bidang pendidikan, Jepang menghapus sistem pendidikan kolonial Belanda yang bersifat diskriminatif dan memperluas penggunaan bahasa Indonesia. Namun, pendidikan tetap diarahkan untuk mendukung kepentingan Jepang.'
				]
			},
			{
				title: 'Organisasi pada Masa Pendudukan Jepang',
				explanation: [
					'Jepang membentuk berbagai organisasi untuk mengerahkan dukungan rakyat, seperti Putera, Jawa Hokokai, Seinendan, Keibodan, Fujinkai, Heiho, dan PETA.',
					'Putera dipimpin oleh tokoh nasional yang dikenal sebagai Empat Serangkai, yaitu Soekarno, Mohammad Hatta, Ki Hadjar Dewantara, dan K.H. Mas Mansyur.',
					'PETA atau Pembela Tanah Air dibentuk untuk membantu pertahanan Jepang. Pengalaman organisasi dan kemiliteran pada masa ini kemudian berguna bagi perjuangan Indonesia.',
					'Kempeitai merupakan polisi militer Jepang yang bertugas menjaga keamanan pemerintahan pendudukan dan melakukan pengawasan terhadap masyarakat.'
				]
			},
			{
				title: 'Peristiwa Menjelang Proklamasi',
				explanation: [
					'Setelah Jepang menyerah kepada Sekutu pada 15 Agustus 1945, terjadi perbedaan pendapat antara golongan tua dan golongan muda mengenai waktu pelaksanaan proklamasi.',
					'Golongan muda menginginkan proklamasi segera dilakukan tanpa campur tangan Jepang. Sementara itu, golongan tua mempertimbangkan situasi politik dan keselamatan bangsa.',
					'Perbedaan pendapat tersebut menyebabkan peristiwa Rengasdengklok pada 16 Agustus 1945. Soekarno dan Mohammad Hatta dibawa oleh golongan muda agar tidak terpengaruh oleh Jepang.',
					'Setelah tercapai kesepakatan, naskah proklamasi dirumuskan di rumah Laksamana Tadashi Maeda dan diketik oleh Sayuti Melik.'
				]
			},
			{
				title: 'Proklamasi Kemerdekaan Indonesia',
				explanation: [
					'Proklamasi Kemerdekaan Indonesia dibacakan oleh Soekarno didampingi Mohammad Hatta pada 17 Agustus 1945 di Jalan Pegangsaan Timur Nomor 56, Jakarta.',
					'Proklamasi menjadi pernyataan resmi bahwa bangsa Indonesia telah merdeka dan berhak menentukan nasib serta pemerintahannya sendiri.',
					'Proklamasi juga menjadi titik awal pembentukan negara Indonesia yang merdeka dan berdaulat.'
				]
			},
			{
				title: 'Pembentukan Pemerintahan Indonesia',
				explanation: [
					'PPKI mengadakan sidang pada 18, 19, dan 22 Agustus 1945 untuk membentuk dasar pemerintahan Indonesia setelah proklamasi.',
					'Pada 18 Agustus 1945, PPKI mengesahkan UUD 1945 serta memilih Soekarno sebagai presiden dan Mohammad Hatta sebagai wakil presiden.',
					'Pada 19 Agustus 1945, PPKI menetapkan pembagian wilayah Indonesia menjadi delapan provinsi dan membentuk dua belas kementerian.',
					'Pada 22 Agustus 1945, PPKI memutuskan pembentukan Komite Nasional, Partai Nasional Indonesia, dan Badan Keamanan Rakyat.',
					'KNIP kemudian dibentuk untuk membantu presiden sebelum lembaga perwakilan hasil pemilihan umum dapat terbentuk.'
				]
			},
			{
				title: 'Perkembangan Sistem Pemerintahan Awal',
				explanation: [
					'Pada awal kemerdekaan, Indonesia menggunakan sistem pemerintahan presidensial dengan presiden sebagai kepala negara sekaligus kepala pemerintahan.',
					'Pada 16 Oktober 1945, Maklumat Wakil Presiden Nomor X memberikan kewenangan legislatif kepada KNIP sebelum terbentuknya DPR dan MPR.',
					'Maklumat Pemerintah 3 November 1945 mendorong pembentukan partai-partai politik sebagai bagian dari kehidupan demokrasi.',
					'Pada 14 November 1945, sistem pemerintahan berubah menjadi parlementer dan Sutan Sjahrir diangkat sebagai perdana menteri.'
				]
			},
			{
				title: 'Perjuangan Mempertahankan Kemerdekaan',
				explanation: [
					'Setelah proklamasi, rakyat Indonesia menghadapi kedatangan kembali pasukan Sekutu yang disertai kepentingan Belanda untuk menguasai Indonesia.',
					'Insiden Hotel Yamato di Surabaya terjadi ketika rakyat Indonesia menurunkan bendera Belanda dan mengibarkan kembali Merah Putih sebagai bentuk penolakan terhadap simbol kekuasaan kolonial.',
					'Perebutan senjata dari Jepang dilakukan karena Indonesia membutuhkan persenjataan untuk mempertahankan kemerdekaan dan menghadapi ancaman dari luar.',
					'Perlawanan juga terjadi di berbagai daerah, seperti Pertempuran Lima Hari di Semarang dan pertempuran di Surabaya.'
				]
			},
			{
				title: 'Pergolakan pada Masa Republik Indonesia Serikat',
				explanation: [
					'Setelah pengakuan kedaulatan, Indonesia sempat berbentuk Republik Indonesia Serikat (RIS). Bentuk federal ini menimbulkan berbagai ketegangan politik dan militer.',
					'APRA yang dipimpin Raymond Westerling berusaha mempertahankan bentuk negara federal dan keberadaan negara Pasundan serta menolak pembentukan angkatan perang nasional yang menyatukan bekas pasukan bersenjata.',
					'Pemberontakan Andi Azis di Makassar pada April 1950 berkaitan dengan penolakan terhadap masuknya pasukan APRIS dari luar wilayah Negara Indonesia Timur. Ia menginginkan keamanan NIT ditangani oleh bekas pasukan KNIL.',
					'Berbagai pergolakan tersebut menunjukkan tantangan yang dihadapi Indonesia dalam mempertahankan persatuan setelah memperoleh pengakuan kedaulatan.'
				]
			}
		]
	}
];
