
export type SejarahQuizOption = {
	key: 'A' | 'B' | 'C' | 'D' | 'E';
	text: string;
	explanation: string;
};

export type SejarahQuizQuestion = {
	id: number;
	topic: 'colonialism' | 'national-movement' | 'japanese-occupation';
	topicLabel: string;
	question: string;
	options: SejarahQuizOption[];
	correctAnswer: SejarahQuizOption['key'];
	solution: string[];
};

type OptionInput = [SejarahQuizOption['key'], string, string];

function makeQuestion(
	id: number,
	topic: SejarahQuizQuestion['topic'],
	question: string,
	correctAnswer: SejarahQuizOption['key'],
	options: OptionInput[],
	solution: string[]
): SejarahQuizQuestion {
	const topicLabels = {
		colonialism: 'Kolonialisme dan Imperialisme',
		'national-movement': 'Pergerakan Nasional',
		'japanese-occupation': 'Pendudukan Jepang dan Kemerdekaan'
	};

	return {
		id,
		topic,
		topicLabel: topicLabels[topic],
		question,
		options: options.map(([key, text, explanation]) => ({
			key,
			text,
			explanation
		})),
		correctAnswer,
		solution
	};
}

export const sejarahQuiz: SejarahQuizQuestion[] = [
	// BAB 1 — KOLONIALISME DAN IMPERIALISME
	makeQuestion(1, 'colonialism',
		'Apa tujuan utama bangsa Portugis melakukan penjelajahan samudra menuju Asia?',
		'B', [
			['A', 'Mencari wilayah untuk pengasingan penduduk Eropa', 'Kurang tepat. Tujuan utama ekspedisi Portugis berkaitan dengan perdagangan dan perluasan pengaruh.'],
			['B', 'Mencari sumber rempah-rempah dan menguasai jalur perdagangan', 'Benar. Rempah-rempah merupakan komoditas bernilai tinggi di pasar Eropa.'],
			['C', 'Membantu kerajaan Nusantara membentuk persatuan', 'Kurang tepat. Portugis datang untuk kepentingan negaranya sendiri.'],
			['D', 'Menghindari seluruh kegiatan perdagangan internasional', 'Kurang tepat. Penjelajahan justru bertujuan membuka jalur perdagangan baru.'],
			['E', 'Mendirikan organisasi pergerakan nasional', 'Kurang tepat. Organisasi pergerakan nasional muncul jauh setelah masa penjelajahan Portugis.']
		], [
			'Bangsa Portugis membutuhkan akses langsung terhadap perdagangan rempah-rempah.',
			'Penguasaan jalur perdagangan dapat memberikan keuntungan ekonomi dan memperluas pengaruh politik.',
			'Karena itu, Portugis melakukan penjelajahan samudra menuju Asia.'
		]),

	makeQuestion(2, 'colonialism',
		'Jatuhnya Konstantinopel ke tangan Turki Utsmani pada 1453 mendorong bangsa Eropa untuk ...',
		'C', [
			['A', 'Menghentikan perdagangan dengan Asia', 'Kurang tepat. Bangsa Eropa tetap membutuhkan komoditas dari Asia.'],
			['B', 'Memindahkan seluruh penduduk ke Afrika', 'Kurang tepat. Peristiwa tersebut tidak berkaitan dengan perpindahan penduduk.'],
			['C', 'Mencari jalur perdagangan alternatif menuju Asia', 'Benar. Jalur perdagangan lama terganggu sehingga bangsa Eropa mencari jalur laut baru.'],
			['D', 'Membentuk VOC', 'Kurang tepat. VOC baru didirikan pada 1602.'],
			['E', 'Mengakhiri penjelajahan samudra', 'Kurang tepat. Peristiwa tersebut justru mendorong penjelajahan samudra.']
		], [
			'Konstantinopel merupakan salah satu jalur penting perdagangan Eropa dan Asia.',
			'Setelah dikuasai Turki Utsmani, akses perdagangan bangsa Eropa menjadi lebih sulit.',
			'Bangsa Eropa kemudian mencari jalur laut alternatif menuju sumber rempah-rempah.'
		]),

	makeQuestion(3, 'colonialism',
		'Apa arti penting keberhasilan Bartolomeu Dias mencapai Tanjung Harapan pada 1488?',
		'A', [
			['A', 'Membuka peluang jalur pelayaran Portugis menuju Samudra Hindia', 'Benar. Pencapaian tersebut membuktikan adanya jalur laut mengitari ujung selatan Afrika.'],
			['B', 'Menandai berdirinya VOC', 'Kurang tepat. VOC berdiri pada 1602.'],
			['C', 'Mengakhiri kekuasaan Portugis di Malaka', 'Kurang tepat. Portugis justru menguasai Malaka pada 1511.'],
			['D', 'Menandai kedatangan Belanda di Banten', 'Kurang tepat. Belanda tiba di Banten pada 1596.'],
			['E', 'Menandai dimulainya Perang Diponegoro', 'Kurang tepat. Perang Diponegoro berlangsung pada 1825–1830.']
		], [
			'Bartolomeu Dias merupakan penjelajah Portugis.',
			'Pada 1488, ia mencapai ujung selatan Afrika yang kemudian dikenal sebagai Tanjung Harapan.',
			'Keberhasilan tersebut membuka peluang pelayaran Portugis menuju Samudra Hindia.'
		]),

	makeQuestion(4, 'colonialism',
		'VOC didirikan pada 20 Maret 1602. Tokoh yang dikenal sebagai gubernur jenderal pertama VOC adalah ...',
		'D', [
			['A', 'Cornelis de Houtman', 'Kurang tepat. Ia memimpin ekspedisi Belanda yang tiba di Banten pada 1596.'],
			['B', 'Jan Pieterszoon Coen', 'Kurang tepat. Ia merupakan gubernur jenderal VOC pada periode berikutnya.'],
			['C', 'Herman Willem Daendels', 'Kurang tepat. Daendels memerintah Hindia Belanda pada 1808–1811.'],
			['D', 'Pieter Both', 'Benar. Pieter Both merupakan gubernur jenderal pertama VOC.'],
			['E', 'Thomas Stamford Raffles', 'Kurang tepat. Raffles merupakan penguasa Inggris di Jawa.']
		], [
			'VOC dibentuk untuk menyatukan perusahaan dagang Belanda.',
			'Pieter Both diangkat sebagai gubernur jenderal pertama VOC.',
			'VOC kemudian memperoleh hak oktroi untuk memperkuat kegiatan dagang dan kekuasaannya.'
		]),

	makeQuestion(5, 'colonialism',
		'Salah satu penyebab utama kemunduran VOC adalah ...',
		'B', [
			['A', 'Tidak memiliki hak monopoli', 'Kurang tepat. VOC memiliki hak monopoli melalui hak oktroi.'],
			['B', 'Korupsi, utang, biaya perang, dan perdagangan ilegal pegawainya', 'Benar. Masalah internal dan keuangan tersebut melemahkan VOC.'],
			['C', 'Tidak adanya permintaan rempah-rempah di Eropa', 'Kurang tepat. Rempah-rempah tetap menjadi komoditas penting.'],
			['D', 'Seluruh wilayah jajahan menolak perdagangan', 'Kurang tepat. Penyebab kemunduran VOC tidak sesederhana itu.'],
			['E', 'VOC tidak pernah memiliki tentara', 'Kurang tepat. VOC memiliki kewenangan membentuk tentara melalui hak oktroi.']
		], [
			'VOC mengeluarkan biaya besar untuk perang dan administrasi.',
			'Korupsi dan perdagangan ilegal memperburuk keuangan perusahaan.',
			'Utang yang menumpuk menyebabkan VOC dibubarkan pada 1799.'
		]),

	makeQuestion(6, 'colonialism',
	'Apa tugas utama Daendels ketika diangkat menjadi Gubernur Jenderal pada 1808?',
	'A', [
		['A', 'Mempertahankan Pulau Jawa dari ancaman serangan Inggris', 'Benar. Daendels ditugaskan memperkuat pertahanan Jawa.'],
		['B', 'Mendirikan organisasi Budi Utomo', 'Kurang tepat. Budi Utomo berdiri pada 1908.'],
		['C', 'Mengusir Jepang dari Indonesia', 'Kurang tepat. Jepang menduduki Indonesia pada 1942.'],
		['D', 'Menerapkan sistem sewa tanah', 'Kurang tepat. Sistem sewa tanah diterapkan Raffles.'],
		['E', 'Membentuk pemerintahan Republik Indonesia', 'Kurang tepat. Republik Indonesia berdiri setelah proklamasi 1945.']
	], [
		'Daendels memerintah pada 1808–1811.',
		'Pada masa itu, Belanda menghadapi ancaman Inggris.',
		'Daendels memperkuat pertahanan, membangun Jalan Raya Pos, dan membenahi administrasi.'
	]),

	makeQuestion(7, 'colonialism',
		'Salah satu latar belakang perlawanan rakyat setelah Belanda kembali pada 1816 adalah ...',
		'C', [
			['A', 'Belanda memberikan kemerdekaan penuh kepada kerajaan daerah', 'Kurang tepat. Belanda justru berusaha memperkuat kembali kekuasaannya.'],
			['B', 'Rakyat menolak penggunaan bahasa Indonesia', 'Kurang tepat. Persoalan bahasa bukan latar utama perlawanan saat itu.'],
			['C', 'Campur tangan Belanda terhadap kekuasaan dan kehidupan ekonomi kerajaan setempat', 'Benar. Intervensi kolonial mengancam kedaulatan dan kepentingan penguasa serta rakyat daerah.'],
			['D', 'Jepang memaksa rakyat mengikuti romusa', 'Kurang tepat. Romusa terjadi pada masa pendudukan Jepang.'],
			['E', 'PPKI membubarkan kerajaan daerah', 'Kurang tepat. PPKI dibentuk pada 1945.']
		], [
			'Belanda kembali berkuasa setelah masa pemerintahan Inggris.',
			'Kebijakan kolonial dan campur tangan terhadap kerajaan menimbulkan ketidakpuasan.',
			'Ketegangan tersebut menjadi salah satu latar belakang perlawanan di berbagai daerah.'
		]),

	makeQuestion(8, 'colonialism',
		'Tujuan utama penerapan Cultuurstelsel oleh Johannes van den Bosch adalah ...',
		'D', [
			['A', 'Meningkatkan kesejahteraan petani tanpa kewajiban', 'Kurang tepat. Pelaksanaannya justru membebani rakyat.'],
			['B', 'Menghapus seluruh perdagangan tanaman ekspor', 'Kurang tepat. Tanaman ekspor menjadi fokus kebijakan ini.'],
			['C', 'Memberikan kemerdekaan ekonomi kepada rakyat', 'Kurang tepat. Kebijakan ini dirancang untuk kepentingan pemerintah kolonial.'],
			['D', 'Meningkatkan pemasukan pemerintah Belanda melalui hasil tanaman ekspor', 'Benar. Tanam Paksa bertujuan memperbaiki keuangan Belanda.'],
			['E', 'Mengurangi produksi komoditas perkebunan', 'Kurang tepat. Kebijakan ini justru mendorong produksi tanaman ekspor.']
		], [
			'Cultuurstelsel mulai diterapkan pada 1830.',
			'Rakyat diwajibkan menyediakan tanah atau tenaga untuk tanaman ekspor.',
			'Hasilnya digunakan untuk meningkatkan pemasukan pemerintah kolonial.'
		]),

	makeQuestion(9, 'colonialism',
		'Politik Etis dikenal dengan Trias van Deventer. Tiga program utamanya adalah ...',
		'B', [
			['A', 'Monopoli, kerja rodi, dan pajak', 'Kurang tepat. Ketiganya bukan program Trias van Deventer.'],
			['B', 'Edukasi, irigasi, dan emigrasi', 'Benar. Ketiga program tersebut merupakan isi Trias van Deventer.'],
			['C', 'Perdagangan, militer, dan industri', 'Kurang tepat. Ketiganya bukan rumusan Trias van Deventer.'],
			['D', 'Pendidikan, wajib militer, dan kerja paksa', 'Kurang tepat. Wajib militer dan kerja paksa bukan bagian dari Trias.'],
			['E', 'Pertanian, monopoli, dan pelayaran', 'Kurang tepat. Ketiganya bukan program Politik Etis.']
		], [
			'Politik Etis mulai diperkenalkan pada 1901.',
			'Trias van Deventer terdiri atas edukasi, irigasi, dan emigrasi.',
			'Pelaksanaannya mengalami penyimpangan karena tetap berada dalam kepentingan kolonial.'
		]),

	makeQuestion(10, 'colonialism',
		'Dampak Politik Etis yang berpengaruh terhadap tumbuhnya nasionalisme Indonesia adalah ...',
		'A', [
			['A', 'Munculnya kaum terpelajar yang mendorong pergerakan nasional', 'Benar. Pendidikan melahirkan kelompok yang memiliki kesadaran kebangsaan.'],
			['B', 'Berakhirnya penjajahan Belanda pada 1901', 'Kurang tepat. Belanda masih berkuasa hingga 1942.'],
			['C', 'Dibubarkannya seluruh organisasi masyarakat', 'Kurang tepat. Organisasi pergerakan justru berkembang.'],
			['D', 'Terbentuknya pemerintahan Indonesia merdeka', 'Kurang tepat. Kemerdekaan diproklamasikan pada 1945.'],
			['E', 'Hilangnya seluruh diskriminasi sosial', 'Kurang tepat. Diskriminasi kolonial masih berlangsung.']
		], [
			'Program edukasi memperluas kesempatan belajar bagi sebagian penduduk pribumi.',
			'Pendidikan melahirkan kaum terpelajar dengan wawasan yang lebih luas.',
			'Mereka kemudian berperan dalam organisasi dan pergerakan nasional.'
		]),

	makeQuestion(11, 'colonialism',
		'Ciri umum perlawanan rakyat Indonesia sebelum abad ke-20 adalah ...',
		'C', [
			['A', 'Terkoordinasi secara nasional', 'Kurang tepat. Perlawanan masih berlangsung secara terpisah di berbagai daerah.'],
			['B', 'Selalu menggunakan jalur diplomasi internasional', 'Kurang tepat. Perlawanan fisik lebih umum dilakukan.'],
			['C', 'Bersifat kedaerahan dan bergantung pada tokoh pemimpin', 'Benar. Perlawanan umumnya dipimpin tokoh lokal dan belum terkoordinasi secara nasional.'],
			['D', 'Menggunakan partai politik modern', 'Kurang tepat. Organisasi modern berkembang pada awal abad ke-20.'],
			['E', 'Tidak pernah melibatkan rakyat', 'Kurang tepat. Rakyat menjadi bagian penting dalam perlawanan.']
		], [
			'Perlawanan biasanya muncul akibat kebijakan kolonial di wilayah tertentu.',
			'Kepemimpinan tokoh lokal sangat menentukan jalannya perlawanan.',
			'Kurangnya koordinasi antardaerah memudahkan Belanda menghadapi perlawanan.'
		]),

	makeQuestion(12, 'colonialism',
		'Strategi Benteng Stelsel yang diterapkan Belanda dalam Perang Diponegoro bertujuan untuk ...',
		'D', [
			['A', 'Membantu pasukan Diponegoro memperluas wilayah', 'Kurang tepat. Strategi ini ditujukan untuk melemahkan pasukan Diponegoro.'],
			['B', 'Memberikan senjata kepada rakyat', 'Kurang tepat. Belanda justru berusaha membatasi kekuatan lawan.'],
			['C', 'Menghentikan seluruh pembangunan benteng', 'Kurang tepat. Pembangunan benteng menjadi inti strategi tersebut.'],
			['D', 'Mempersempit ruang gerak pasukan Diponegoro dengan jaringan benteng', 'Benar. Benteng digunakan untuk mengisolasi dan membatasi pergerakan pasukan.'],
			['E', 'Memindahkan perang ke luar Pulau Jawa', 'Kurang tepat. Strategi tersebut diterapkan di wilayah perang di Jawa.']
		], [
			'Perang Diponegoro berlangsung pada 1825–1830.',
			'Belanda membangun benteng-benteng yang saling terhubung.',
			'Strategi ini mempersempit ruang gerak dan jalur logistik pasukan Diponegoro.'
		]),

	makeQuestion(13, 'colonialism',
		'Strategi Snouck Hurgronje untuk melemahkan perlawanan rakyat Aceh adalah ...',
		'B', [
			['A', 'Menyatukan ulama dan uleebalang dalam satu komando', 'Kurang tepat. Strateginya justru memanfaatkan perbedaan kedua kelompok.'],
			['B', 'Bekerja sama dengan uleebalang dan melemahkan pengaruh ulama pemimpin perlawanan', 'Benar. Belanda berusaha memisahkan kekuatan politik dan keagamaan yang melawan kolonialisme.'],
			['C', 'Memberikan kemerdekaan penuh kepada Aceh', 'Kurang tepat. Tujuannya adalah memperkuat kekuasaan Belanda.'],
			['D', 'Menghentikan seluruh kegiatan pemerintahan', 'Kurang tepat. Belanda justru ingin mengendalikan pemerintahan setempat.'],
			['E', 'Memindahkan seluruh penduduk Aceh ke Jawa', 'Kurang tepat. Hal tersebut bukan strategi yang disarankan Snouck Hurgronje.']
		], [
			'Snouck Hurgronje mempelajari kondisi sosial dan politik masyarakat Aceh.',
			'Ia menyarankan Belanda bekerja sama dengan uleebalang.',
			'Pada saat yang sama, Belanda berusaha melemahkan pengaruh ulama yang memimpin perlawanan.'
		]),

	makeQuestion(14, 'colonialism',
		'Apa yang dimaksud dengan hak Tawan Karang dalam tradisi kerajaan Bali?',
		'A', [
			['A', 'Hak mengambil kapal dan muatannya yang terdampar di wilayah kerajaan', 'Benar. Tawan Karang merupakan hak tradisional kerajaan Bali atas kapal terdampar beserta muatannya.'],
			['B', 'Kewajiban mengirim hasil bumi kepada Belanda', 'Kurang tepat. Hal tersebut berkaitan dengan kebijakan ekonomi kolonial.'],
			['C', 'Hak memilih gubernur jenderal', 'Kurang tepat. Tawan Karang bukan sistem pemilihan pejabat kolonial.'],
			['D', 'Larangan rakyat Bali melakukan pelayaran', 'Kurang tepat. Tawan Karang bukan larangan berlayar.'],
			['E', 'Kewajiban membangun benteng Belanda', 'Kurang tepat. Tawan Karang merupakan hak adat kerajaan Bali.']
		], [
			'Tawan Karang merupakan hak tradisional kerajaan-kerajaan Bali.',
			'Hak tersebut berkaitan dengan kapal yang terdampar di wilayah kerajaan beserta muatannya.',
			'Perselisihan mengenai hak ini menjadi salah satu pemicu konflik dengan Belanda.'
		]),

	makeQuestion(15, 'colonialism',
		'Perubahan hubungan Kaum Padri dan Kaum Adat ketika menghadapi Belanda menunjukkan bahwa ...',
		'C', [
			['A', 'Keduanya tidak pernah mengalami konflik', 'Kurang tepat. Pada awalnya, kedua kelompok terlibat konflik.'],
			['B', 'Kaum Padri sejak awal merupakan bagian dari pemerintah Belanda', 'Kurang tepat. Kaum Padri justru terlibat perlawanan terhadap Belanda.'],
			['C', 'Kelompok yang sebelumnya berkonflik dapat bekerja sama menghadapi ancaman bersama', 'Benar. Campur tangan Belanda mendorong perubahan hubungan kedua kelompok.'],
			['D', 'Kaum Adat selalu menolak semua bentuk kerja sama', 'Kurang tepat. Hubungan kedua kelompok berubah seiring perkembangan perang.'],
			['E', 'Perang Padri hanya disebabkan persaingan dagang', 'Kurang tepat. Konflik awal berkaitan dengan perbedaan pandangan sosial dan keagamaan.']
		], [
			'Perang Padri pada awalnya melibatkan konflik antara Kaum Padri dan Kaum Adat.',
			'Campur tangan Belanda membuat keduanya menghadapi ancaman kolonial yang sama.',
			'Keduanya kemudian menjalin kerja sama melawan Belanda.'
		]),

	// BAB 2 — PERGERAKAN NASIONAL
	makeQuestion(16, 'national-movement',
		'Siapakah tokoh yang dikenal sebagai pendiri sekaligus penggerak awal Budi Utomo?',
		'D', [
			['A', 'Ki Hadjar Dewantara', 'Kurang tepat. Ia dikenal sebagai pendiri Taman Siswa.'],
			['B', 'Mohammad Hatta', 'Kurang tepat. Hatta merupakan tokoh pergerakan nasional dan proklamator.'],
			['C', 'Ir. Soekarno', 'Kurang tepat. Soekarno merupakan tokoh pergerakan nasional dan proklamator.'],
			['D', 'dr. Soetomo', 'Benar. dr. Soetomo bersama pelajar STOVIA berperan dalam pendirian Budi Utomo.'],
			['E', 'Sutan Sjahrir', 'Kurang tepat. Sjahrir dikenal sebagai tokoh pergerakan dan perdana menteri pertama.']
		], [
			'Budi Utomo berdiri pada 20 Mei 1908.',
			'Organisasi ini dipelopori oleh dr. Soetomo dan para pelajar STOVIA.',
			'Tujuan awalnya berkaitan dengan kemajuan pendidikan dan kebudayaan.'
		]),

	makeQuestion(17, 'national-movement',
		'Organisasi yang memilih strategi kooperatif dalam pergerakan nasional berarti ...',
		'B', [
			['A', 'Menolak semua bentuk kegiatan politik', 'Kurang tepat. Organisasi kooperatif tetap melakukan perjuangan politik.'],
			['B', 'Memanfaatkan lembaga yang tersedia dan bekerja sama dengan pemerintah kolonial', 'Benar. Sikap kooperatif menggunakan jalur kerja sama sebagai sarana perjuangan.'],
			['C', 'Mengutamakan perang bersenjata', 'Kurang tepat. Perang bersenjata bukan ciri utama strategi kooperatif.'],
			['D', 'Mendukung penjajahan tanpa syarat', 'Kurang tepat. Kooperatif tidak sama dengan menyetujui seluruh kebijakan kolonial.'],
			['E', 'Menghapus semua organisasi pergerakan', 'Kurang tepat. Organisasi merupakan sarana utama perjuangan nasional.']
		], [
			'Kooperatif berarti bersedia bekerja sama.',
			'Dalam pergerakan nasional, organisasi kooperatif memanfaatkan lembaga kolonial untuk menyampaikan tuntutan.',
			'Strategi ini berbeda dari nonkooperatif yang menolak bekerja sama dengan pemerintah kolonial.'
		]),

	makeQuestion(18, 'national-movement',
		'Apa makna terpenting Sumpah Pemuda bagi perjuangan bangsa Indonesia?',
		'A', [
			['A', 'Menegaskan persatuan tanah air, bangsa, dan bahasa Indonesia', 'Benar. Sumpah Pemuda memperkuat identitas dan persatuan nasional.'],
			['B', 'Menetapkan bentuk negara republik', 'Kurang tepat. Bentuk republik ditetapkan setelah proklamasi kemerdekaan.'],
			['C', 'Membentuk kabinet pertama Indonesia', 'Kurang tepat. Kabinet dibentuk setelah kemerdekaan.'],
			['D', 'Mengakhiri kekuasaan Belanda secara langsung', 'Kurang tepat. Belanda masih berkuasa setelah 1928.'],
			['E', 'Membubarkan seluruh organisasi pemuda', 'Kurang tepat. Sumpah Pemuda tidak bertujuan membubarkan organisasi pemuda.']
		], [
			'Kongres Pemuda II berlangsung pada 27–28 Oktober 1928.',
			'Ikrar tersebut menegaskan satu tanah air, satu bangsa, dan satu bahasa persatuan.',
			'Persatuan ini memperkuat perjuangan menuju kemerdekaan.'
		]),

	makeQuestion(19, 'national-movement',
		'Perbedaan pendekatan perjuangan Partindo dan PNI Baru adalah ...',
		'C', [
			['A', 'Partindo berfokus pada perdagangan, PNI Baru pada pertanian', 'Kurang tepat. Perbedaan utama keduanya bukan pada bidang ekonomi.'],
			['B', 'Partindo mendukung kolonialisme, PNI Baru mendukung Belanda', 'Kurang tepat. Keduanya merupakan bagian dari perjuangan nasional.'],
			['C', 'Partindo menekankan aksi massa, sedangkan PNI Baru menekankan pendidikan kader', 'Benar. Keduanya memiliki pendekatan perjuangan yang berbeda.'],
			['D', 'Partindo menolak kemerdekaan, PNI Baru mendukung kemerdekaan', 'Kurang tepat. Keduanya memperjuangkan kemerdekaan Indonesia.'],
			['E', 'Partindo hanya bergerak di luar negeri', 'Kurang tepat. Partindo merupakan organisasi pergerakan di Indonesia.']
		], [
			'Partindo yang dipimpin Soekarno mengutamakan mobilisasi dan aksi massa.',
			'PNI Baru yang berkaitan dengan Mohammad Hatta dan Sutan Sjahrir menekankan pendidikan politik serta pembentukan kader.',
			'Keduanya memperjuangkan kemerdekaan dengan pendekatan yang berbeda.'
		]),

	makeQuestion(20, 'national-movement',
		'Taman Siswa didirikan oleh Ki Hadjar Dewantara pada 3 Juli 1922. Tujuan utama organisasi ini adalah ...',
		'D', [
			['A', 'Membentuk pasukan militer untuk melawan Jepang', 'Kurang tepat. Taman Siswa merupakan organisasi pendidikan.'],
			['B', 'Mendirikan perusahaan perdagangan rempah-rempah', 'Kurang tepat. Taman Siswa tidak bergerak dalam bidang perdagangan.'],
			['C', 'Mendukung pendidikan yang hanya diperuntukkan bagi bangsa Eropa', 'Kurang tepat. Taman Siswa memperjuangkan pendidikan bagi rakyat Indonesia.'],
			['D', 'Memperjuangkan pendidikan nasional yang dapat diakses rakyat Indonesia', 'Benar. Taman Siswa berupaya mengembangkan pendidikan yang berjiwa kebangsaan.'],
			['E', 'Membentuk pemerintahan kolonial baru', 'Kurang tepat. Taman Siswa bergerak dalam bidang pendidikan.']
		], [
			'Taman Siswa didirikan Ki Hadjar Dewantara di Yogyakarta pada 3 Juli 1922.',
			'Organisasi ini memperjuangkan pendidikan bagi rakyat Indonesia.',
			'Pendidikan dipandang sebagai sarana membangun kesadaran dan kemajuan bangsa.'
		]),

	// BAB 3 — PENDUDUKAN JEPANG DAN KEMERDEKAAN
	makeQuestion(21, 'japanese-occupation',
		'Salah satu motif utama Jepang menduduki Indonesia pada 1942 adalah ...',
		'B', [
			['A', 'Membantu Belanda mempertahankan wilayah jajahannya', 'Kurang tepat. Jepang datang untuk mengalahkan dan menggantikan kekuasaan Belanda.'],
			['B', 'Menguasai sumber daya alam untuk mendukung kebutuhan perang', 'Benar. Indonesia memiliki minyak bumi dan sumber daya strategis lainnya.'],
			['C', 'Mendirikan pemerintahan demokratis tanpa kepentingan militer', 'Kurang tepat. Pendudukan Jepang berorientasi pada kepentingan perang.'],
			['D', 'Mengakhiri seluruh konflik di Asia', 'Kurang tepat. Ekspansi Jepang justru merupakan bagian dari Perang Pasifik.'],
			['E', 'Membentuk organisasi pergerakan nasional Indonesia', 'Kurang tepat. Tujuan utama Jepang adalah kepentingan militernya.']
		], [
			'Jepang membutuhkan bahan mentah untuk mendukung industri dan militernya.',
			'Indonesia memiliki minyak bumi, karet, dan hasil bumi strategis.',
			'Penguasaan Indonesia menjadi bagian dari ekspansi Jepang di Asia Tenggara.'
		]),

	makeQuestion(22, 'japanese-occupation',
		'Romusa pada masa pendudukan Jepang merupakan ...',
		'A', [
			['A', 'Pengerahan tenaga kerja untuk kepentingan perang Jepang', 'Benar. Romusa merupakan pengerahan tenaga kerja yang banyak dilakukan secara paksa.'],
			['B', 'Organisasi pendidikan pemuda', 'Kurang tepat. Organisasi pemuda Jepang antara lain Seinendan.'],
			['C', 'Lembaga perwakilan rakyat', 'Kurang tepat. KNIP merupakan lembaga yang dibentuk setelah kemerdekaan.'],
			['D', 'Pasukan khusus untuk menjaga istana kaisar', 'Kurang tepat. Romusa berkaitan dengan tenaga kerja.'],
			['E', 'Organisasi perdagangan hasil bumi', 'Kurang tepat. Romusa bukan organisasi perdagangan.']
		], [
			'Romusa merupakan pengerahan tenaga kerja pada masa pendudukan Jepang.',
			'Tenaga kerja digunakan untuk membangun fasilitas dan mendukung kebutuhan militer Jepang.',
			'Banyak pekerja mengalami penderitaan akibat kondisi kerja dan kehidupan yang buruk.'
		]),

	makeQuestion(23, 'japanese-occupation',
		'Perubahan pendidikan pada masa Jepang dibandingkan masa kolonial Belanda adalah ...',
		'C', [
			['A', 'Bahasa Belanda menjadi satu-satunya bahasa pengantar', 'Kurang tepat. Penggunaan bahasa Belanda justru dibatasi.'],
			['B', 'Seluruh sekolah ditutup secara permanen', 'Kurang tepat. Sekolah tetap beroperasi meskipun mengalami perubahan.'],
			['C', 'Sistem pendidikan kolonial yang dualistis dihapus dan penggunaan bahasa Indonesia diperluas', 'Benar. Jepang mengubah sistem pendidikan kolonial Belanda, meskipun pendidikan tetap diarahkan untuk kepentingan Jepang.'],
			['D', 'Pendidikan hanya diberikan kepada bangsa Eropa', 'Kurang tepat. Sistem pendidikan Jepang tidak mempertahankan pembagian sekolah kolonial seperti sebelumnya.'],
			['E', 'Tidak ada perubahan kurikulum', 'Kurang tepat. Jepang mengubah kurikulum, bahasa pengantar, dan sistem sekolah.']
		], [
			'Pendidikan pada masa Belanda dibedakan berdasarkan golongan masyarakat.',
			'Jepang menghapus sistem pendidikan kolonial yang bersifat dualistis dan memperluas penggunaan bahasa Indonesia.',
			'Namun, pendidikan tetap diarahkan untuk mendukung kepentingan pendudukan Jepang.'
		]),

	makeQuestion(24, 'japanese-occupation',
		'Tonarigumi yang dibentuk Jepang memiliki fungsi utama sebagai ...',
		'D', [
			['A', 'Organisasi pergerakan untuk menuntut kemerdekaan', 'Kurang tepat. Tonarigumi merupakan bagian dari sistem administrasi Jepang.'],
			['B', 'Lembaga pendidikan tinggi', 'Kurang tepat. Tonarigumi bukan lembaga pendidikan.'],
			['C', 'Pasukan khusus untuk menyerang Sekutu', 'Kurang tepat. Tonarigumi bukan organisasi militer.'],
			['D', 'Kelompok lingkungan untuk pengawasan dan mobilisasi masyarakat', 'Benar. Tonarigumi membantu pengawasan penduduk hingga tingkat lingkungan.'],
			['E', 'Lembaga peradilan bagi tentara Jepang', 'Kurang tepat. Tonarigumi bukan lembaga peradilan.']
		], [
			'Tonarigumi merupakan kelompok masyarakat dalam lingkungan tempat tinggal.',
			'Kelompok ini membantu pendataan, pengawasan, dan mobilisasi penduduk.',
			'Keberadaannya memudahkan Jepang mengendalikan masyarakat.'
		]),

	makeQuestion(25, 'japanese-occupation',
		'Mengapa golongan muda membawa Soekarno dan Hatta ke Rengasdengklok pada 16 Agustus 1945?',
		'B', [
			['A', 'Agar keduanya membatalkan kemerdekaan', 'Kurang tepat. Golongan muda justru ingin mempercepat proklamasi.'],
			['B', 'Agar proklamasi segera dilakukan tanpa campur tangan Jepang', 'Benar. Golongan muda ingin memanfaatkan kekosongan kekuasaan setelah Jepang menyerah.'],
			['C', 'Agar keduanya menyerahkan kekuasaan kepada Belanda', 'Kurang tepat. Tujuannya bukan mengembalikan kekuasaan kolonial.'],
			['D', 'Agar PPKI dibubarkan oleh Jepang', 'Kurang tepat. Peristiwa tersebut berkaitan dengan desakan proklamasi.'],
			['E', 'Agar Jepang kembali menguasai Indonesia', 'Kurang tepat. Golongan muda ingin Indonesia segera merdeka.']
		], [
			'Jepang menyerah kepada Sekutu pada 15 Agustus 1945.',
			'Golongan muda ingin proklamasi dilakukan segera tanpa melalui pengaruh Jepang.',
			'Soekarno dan Hatta dibawa ke Rengasdengklok agar menyetujui pelaksanaan proklamasi.'
		]),

	makeQuestion(26, 'japanese-occupation',
		'Apa makna utama Proklamasi Kemerdekaan Indonesia pada 17 Agustus 1945?',
		'A', [
			['A', 'Pernyataan resmi bahwa bangsa Indonesia merdeka dan berhak menentukan nasib sendiri', 'Benar. Proklamasi menyatakan kemerdekaan sekaligus menjadi awal pembentukan negara Indonesia.'],
			['B', 'Pernyataan bahwa Indonesia tetap menjadi wilayah Jepang', 'Kurang tepat. Proklamasi menegaskan kemerdekaan Indonesia.'],
			['C', 'Pengumuman bahwa Indonesia kembali menjadi jajahan Belanda', 'Kurang tepat. Proklamasi menyatakan berakhirnya kekuasaan kolonial.'],
			['D', 'Pembentukan kembali VOC', 'Kurang tepat. VOC telah dibubarkan pada 1799.'],
			['E', 'Pernyataan penolakan terhadap seluruh hubungan internasional', 'Kurang tepat. Proklamasi tidak berarti menolak hubungan internasional.']
		], [
			'Proklamasi dibacakan Soekarno didampingi Mohammad Hatta pada 17 Agustus 1945.',
			'Proklamasi menyatakan bahwa bangsa Indonesia telah merdeka.',
			'Peristiwa tersebut menjadi dasar pembentukan pemerintahan dan negara Indonesia.'
		]),

	makeQuestion(27, 'japanese-occupation',
		'Salah satu hasil sidang PPKI tanggal 18 Agustus 1945 adalah ...',
		'C', [
			['A', 'Pembentukan delapan provinsi', 'Kurang tepat. Pembagian delapan provinsi diputuskan pada 19 Agustus 1945.'],
			['B', 'Pembentukan BKR', 'Kurang tepat. Pembentukan BKR diputuskan pada 22 Agustus 1945.'],
			['C', 'Pengesahan UUD 1945 serta pemilihan presiden dan wakil presiden', 'Benar. Soekarno dan Mohammad Hatta dipilih sebagai presiden dan wakil presiden.'],
			['D', 'Pembentukan kabinet parlementer', 'Kurang tepat. Sistem parlementer berkembang pada November 1945.'],
			['E', 'Pembentukan APRA', 'Kurang tepat. APRA muncul pada masa Republik Indonesia Serikat.']
		], [
			'PPKI mengadakan sidang pertama pada 18 Agustus 1945.',
			'Sidang mengesahkan UUD 1945.',
			'Soekarno dan Mohammad Hatta dipilih sebagai presiden dan wakil presiden.'
		]),

	makeQuestion(28, 'japanese-occupation',
		'Keputusan penting PPKI pada 19 Agustus 1945 adalah ...',
		'D', [
			['A', 'Mengesahkan UUD 1945', 'Kurang tepat. Keputusan tersebut diambil pada 18 Agustus 1945.'],
			['B', 'Membentuk BKR', 'Kurang tepat. Pembentukan BKR diputuskan pada 22 Agustus 1945.'],
			['C', 'Mengangkat Sutan Sjahrir sebagai perdana menteri', 'Kurang tepat. Sjahrir menjadi perdana menteri pada November 1945.'],
			['D', 'Menetapkan pembagian wilayah menjadi delapan provinsi dan membentuk kementerian', 'Benar. Keputusan tersebut merupakan hasil sidang PPKI kedua.'],
			['E', 'Membentuk APRA', 'Kurang tepat. APRA muncul pada masa RIS.']
		], [
			'PPKI mengadakan sidang kedua pada 19 Agustus 1945.',
			'Sidang menetapkan delapan provinsi beserta gubernurnya.',
			'PPKI juga memutuskan pembentukan dua belas kementerian.'
		]),

	makeQuestion(29, 'japanese-occupation',
		'Apa hasil sidang PPKI pada 22 Agustus 1945?',
		'B', [
			['A', 'Pengesahan UUD 1945 dan pemilihan presiden', 'Kurang tepat. Keputusan tersebut diambil pada 18 Agustus 1945.'],
			['B', 'Pembentukan Komite Nasional, PNI, dan BKR', 'Benar. Ketiganya merupakan keputusan penting sidang PPKI pada 22 Agustus.'],
			['C', 'Pembentukan delapan provinsi', 'Kurang tepat. Pembagian provinsi diputuskan pada 19 Agustus.'],
			['D', 'Pembentukan sistem parlementer', 'Kurang tepat. Perubahan sistem pemerintahan terjadi pada November 1945.'],
			['E', 'Pembentukan VOC', 'Kurang tepat. VOC berdiri pada 1602.']
		], [
			'PPKI melanjutkan pembentukan perangkat negara setelah proklamasi.',
			'Pada 22 Agustus 1945 diputuskan pembentukan Komite Nasional, PNI, dan BKR.',
			'Keputusan tersebut menjadi bagian dari upaya membangun pemerintahan awal Indonesia.'
		]),

	makeQuestion(30, 'japanese-occupation',
		'Tugas awal KNIP setelah dibentuk adalah ...',
		'A', [
			['A', 'Membantu presiden sebelum lembaga perwakilan hasil pemilihan umum terbentuk', 'Benar. KNIP membantu penyelenggaraan pemerintahan pada masa awal kemerdekaan.'],
			['B', 'Menggantikan seluruh pemerintah daerah Belanda', 'Kurang tepat. KNIP bukan lembaga yang khusus mengambil alih pemerintahan daerah.'],
			['C', 'Mengatur perdagangan rempah-rempah', 'Kurang tepat. KNIP merupakan lembaga politik dan perwakilan.'],
			['D', 'Memimpin pasukan Jepang', 'Kurang tepat. KNIP merupakan lembaga Indonesia setelah proklamasi.'],
			['E', 'Mengelola perusahaan VOC', 'Kurang tepat. VOC telah dibubarkan jauh sebelumnya.']
		], [
			'KNIP dibentuk untuk membantu presiden dalam menjalankan pemerintahan.',
			'Pada awal kemerdekaan, lembaga perwakilan hasil pemilihan umum belum terbentuk.',
			'KNIP kemudian memperoleh kewenangan legislatif melalui Maklumat Wakil Presiden Nomor X.'
		]),

	makeQuestion(31, 'japanese-occupation',
		'Badan Keamanan Rakyat (BKR) dibentuk pada 22 Agustus 1945 dengan tujuan awal ...',
		'C', [
			['A', 'Menjadi tentara kolonial Belanda', 'Kurang tepat. BKR merupakan badan yang dibentuk pemerintah Indonesia.'],
			['B', 'Menguasai perdagangan internasional', 'Kurang tepat. BKR bergerak dalam bidang keamanan.'],
			['C', 'Menjaga keamanan dan ketertiban setelah proklamasi', 'Benar. BKR menjadi wadah awal untuk membantu menjaga keamanan masyarakat.'],
			['D', 'Menggantikan seluruh lembaga pendidikan', 'Kurang tepat. BKR bukan lembaga pendidikan.'],
			['E', 'Membantu Jepang melawan Sekutu', 'Kurang tepat. BKR dibentuk setelah proklamasi untuk kepentingan Indonesia.']
		], [
			'Setelah proklamasi, Indonesia membutuhkan badan untuk menjaga keamanan.',
			'BKR dibentuk pada 22 Agustus 1945.',
			'BKR menjadi salah satu cikal bakal perkembangan organisasi ketentaraan Indonesia.'
		]),

	makeQuestion(32, 'japanese-occupation',
		'Mengapa Sutan Sjahrir menolak gagasan pembentukan PNI sebagai satu-satunya partai pada awal kemerdekaan?',
		'D', [
			['A', 'Karena tidak ingin Indonesia memiliki organisasi politik', 'Kurang tepat. Sjahrir mendukung kehidupan politik yang demokratis.'],
			['B', 'Karena ingin mengembalikan kekuasaan Jepang', 'Kurang tepat. Sjahrir merupakan tokoh yang menentang fasisme Jepang.'],
			['C', 'Karena ingin menghapus KNIP', 'Kurang tepat. Sjahrir justru mendorong penguatan peran KNIP.'],
			['D', 'Karena menghendaki kehidupan politik yang demokratis dan tidak didominasi satu partai', 'Benar. Ia mendukung sistem multipartai dan penguatan lembaga perwakilan.'],
			['E', 'Karena ingin membentuk kembali VOC', 'Kurang tepat. Hal tersebut tidak berkaitan dengan gagasan politik Sjahrir.']
		], [
			'Sjahrir menginginkan sistem politik yang lebih demokratis.',
			'Gagasan satu partai dianggap dapat membatasi kehidupan politik.',
			'Pada masa itu, ia juga mendukung penguatan KNIP sebagai lembaga perwakilan.'
		]),

	makeQuestion(33, 'japanese-occupation',
		'Maklumat Pemerintah 14 November 1945 membawa perubahan berupa ...',
		'B', [
			['A', 'Perubahan sistem parlementer menjadi presidensial', 'Kurang tepat. Perubahan yang terjadi justru dari presidensial menuju parlementer.'],
			['B', 'Perubahan sistem presidensial menjadi parlementer', 'Benar. Pemerintahan sehari-hari dipimpin oleh perdana menteri.'],
			['C', 'Pembubaran seluruh partai politik', 'Kurang tepat. Kehidupan multipartai justru didorong sebelumnya.'],
			['D', 'Pembentukan kembali pemerintahan Jepang', 'Kurang tepat. Maklumat tersebut merupakan kebijakan pemerintah Indonesia.'],
			['E', 'Penghapusan UUD 1945', 'Kurang tepat. Maklumat tersebut tidak menghapus UUD 1945.']
		], [
			'Pada awal kemerdekaan, Indonesia menggunakan sistem presidensial.',
			'Maklumat 14 November 1945 mengubah praktik pemerintahan menjadi parlementer.',
			'Sutan Sjahrir kemudian diangkat sebagai perdana menteri.'
		]),

	makeQuestion(34, 'japanese-occupation',
		'Apa yang memicu Insiden Hotel Yamato di Surabaya pada September 1945?',
		'A', [
			['A', 'Pengibaran bendera Belanda di atas hotel yang memicu kemarahan rakyat Indonesia', 'Benar. Rakyat menolak simbol kembalinya kekuasaan kolonial Belanda.'],
			['B', 'Pengibaran bendera Jepang oleh PPKI', 'Kurang tepat. Insiden tersebut berkaitan dengan bendera Belanda.'],
			['C', 'Penolakan rakyat terhadap Proklamasi', 'Kurang tepat. Insiden ini merupakan bentuk dukungan terhadap kemerdekaan.'],
			['D', 'Pembentukan Budi Utomo', 'Kurang tepat. Budi Utomo berdiri pada 1908.'],
			['E', 'Penandatanganan Perjanjian Kalijati', 'Kurang tepat. Perjanjian Kalijati berlangsung pada 1942.']
		], [
			'Setelah proklamasi, bendera Belanda dikibarkan di Hotel Yamato.',
			'Tindakan tersebut dianggap sebagai simbol upaya mengembalikan kekuasaan kolonial.',
			'Rakyat kemudian merobek bagian biru bendera sehingga tersisa Merah Putih.'
		]),

	makeQuestion(35, 'japanese-occupation',
		'Mengapa rakyat Indonesia berusaha merebut senjata dari markas Kempeitai dan fasilitas Jepang setelah proklamasi?',
		'C', [
			['A', 'Untuk membantu Jepang mempertahankan pendudukannya', 'Kurang tepat. Rakyat Indonesia telah memproklamasikan kemerdekaan.'],
			['B', 'Untuk mengembalikan kekuasaan Belanda', 'Kurang tepat. Perebutan senjata dilakukan demi kepentingan Indonesia.'],
			['C', 'Untuk memperoleh persenjataan dan memperkuat pertahanan dalam mempertahankan kemerdekaan', 'Benar. Senjata diperlukan untuk menghadapi ancaman dan menjaga keamanan.'],
			['D', 'Untuk membentuk perusahaan perdagangan baru', 'Kurang tepat. Tujuan perebutan senjata berkaitan dengan pertahanan.'],
			['E', 'Untuk membubarkan seluruh organisasi pemuda', 'Kurang tepat. Perebutan senjata tidak bertujuan membubarkan organisasi pemuda.']
		], [
			'Kempeitai merupakan polisi militer Jepang.',
			'Setelah proklamasi, Indonesia masih menghadapi ancaman dan belum memiliki persenjataan yang memadai.',
			'Perebutan senjata menjadi salah satu upaya memperkuat pertahanan dan mempertahankan kemerdekaan.'
		]),

	makeQuestion(36, 'japanese-occupation',
		'Peristiwa APRA yang dipimpin Raymond Westerling pada 1950 bertujuan untuk ...',
		'D', [
			['A', 'Memperkuat pembentukan negara kesatuan Indonesia', 'Kurang tepat. APRA menentang penyatuan kekuatan bersenjata dalam negara kesatuan.'],
			['B', 'Mendukung pembubaran seluruh negara bagian RIS', 'Kurang tepat. APRA berusaha mempertahankan bentuk federal.'],
			['C', 'Membentuk pemerintahan demokratis tanpa kekuatan militer', 'Kurang tepat. APRA merupakan gerakan bersenjata.'],
			['D', 'Mempertahankan negara federal dan keberadaan negara Pasundan serta pasukan sendiri', 'Benar. APRA berusaha mempertahankan struktur federal dan kepentingan bekas KNIL.'],
			['E', 'Mengembalikan pemerintahan Jepang', 'Kurang tepat. APRA muncul pada masa RIS, bukan masa pendudukan Jepang.']
		], [
			'APRA dipimpin Raymond Westerling dan bergerak pada Januari 1950.',
			'Gerakan ini menentang penyatuan kekuatan bersenjata dalam APRIS.',
			'Tujuannya berkaitan dengan upaya mempertahankan bentuk federal dan kepentingan kelompok tertentu.'
		]),

	makeQuestion(37, 'japanese-occupation',
		'Tuntutan utama Andi Azis dalam peristiwa 5 April 1950 adalah ...',
		'A', [
			['A', 'Keamanan Negara Indonesia Timur ditangani oleh bekas pasukan KNIL dan menolak kedatangan pasukan APRIS dari luar', 'Benar. Andi Azis ingin keamanan NIT tetap ditangani oleh pasukan yang telah berada di wilayah tersebut.'],
			['B', 'Indonesia kembali menjadi koloni Jepang', 'Kurang tepat. Tuntutannya berkaitan dengan keamanan NIT dan pasukan APRIS.'],
			['C', 'Belanda menguasai seluruh wilayah Republik Indonesia', 'Kurang tepat. Tuntutannya secara khusus berkaitan dengan NIT.'],
			['D', 'PPKI dibentuk kembali', 'Kurang tepat. PPKI telah selesai menjalankan tugasnya pada 1945.'],
			['E', 'KNIP dibubarkan dan diganti VOC', 'Kurang tepat. Tuntutan tersebut tidak berkaitan dengan lembaga itu.']
		], [
			'Andi Azis merupakan bekas perwira KNIL di Makassar.',
			'Pada April 1950, ia menolak kedatangan pasukan APRIS dari luar wilayah NIT.',
			'Ia menginginkan keamanan NIT ditangani oleh bekas pasukan KNIL yang telah berada di wilayah tersebut.'
		]),

	makeQuestion(38, 'japanese-occupation',
		'Mengapa Jepang membentuk berbagai organisasi seperti Seinendan, Keibodan, dan PETA?',
		'B', [
			['A', 'Untuk memberikan kemerdekaan langsung kepada Indonesia', 'Kurang tepat. Organisasi tersebut dibentuk dalam rangka kepentingan pendudukan Jepang.'],
			['B', 'Untuk memobilisasi rakyat dan membantu kepentingan pertahanan serta perang Jepang', 'Benar. Organisasi tersebut digunakan untuk mengerahkan tenaga dan dukungan masyarakat.'],
			['C', 'Untuk menghidupkan kembali VOC', 'Kurang tepat. VOC telah dibubarkan pada 1799.'],
			['D', 'Untuk menghapus semua kegiatan militer', 'Kurang tepat. Sebagian organisasi justru berkaitan dengan pertahanan dan kemiliteran.'],
			['E', 'Untuk membentuk parlemen Indonesia', 'Kurang tepat. Organisasi tersebut bukan lembaga perwakilan.']
		], [
			'Jepang membutuhkan dukungan masyarakat untuk menghadapi Perang Pasifik.',
			'Seinendan dan Keibodan merupakan organisasi yang membantu mobilisasi pemuda dan keamanan.',
			'PETA dibentuk sebagai organisasi pertahanan yang juga memberikan pengalaman militer kepada orang Indonesia.'
		]),

	makeQuestion(39, 'japanese-occupation',
		'Mengapa proklamasi kemerdekaan Indonesia dilakukan pada 17 Agustus 1945, setelah Jepang menyerah kepada Sekutu?',
		'C', [
			['A', 'Karena Belanda memerintahkan Indonesia untuk merdeka', 'Kurang tepat. Proklamasi merupakan hasil perjuangan bangsa Indonesia.'],
			['B', 'Karena Jepang masih menguasai seluruh pemerintahan dengan keadaan normal', 'Kurang tepat. Jepang telah menyerah kepada Sekutu pada 15 Agustus 1945.'],
			['C', 'Karena kekalahan Jepang menciptakan kesempatan untuk memproklamasikan kemerdekaan', 'Benar. Kekalahan Jepang menciptakan situasi kekosongan kekuasaan yang dimanfaatkan bangsa Indonesia.'],
			['D', 'Karena PPKI dibentuk oleh pemerintah Belanda', 'Kurang tepat. PPKI dibentuk pada masa pendudukan Jepang.'],
			['E', 'Karena Sekutu meminta Indonesia kembali dijajah', 'Kurang tepat. Proklamasi merupakan keputusan bangsa Indonesia sendiri.']
		], [
			'Jepang menyerah kepada Sekutu pada 15 Agustus 1945.',
			'Kekalahan Jepang menciptakan kesempatan bagi bangsa Indonesia untuk menyatakan kemerdekaan.',
			'Golongan muda mendesak agar kesempatan tersebut segera dimanfaatkan.'
		]),

	makeQuestion(40, 'japanese-occupation',
		'Hubungan antara pembentukan KNIP dan Maklumat Wakil Presiden Nomor X tanggal 16 Oktober 1945 adalah ...',
		'D', [
			['A', 'KNIP dibubarkan melalui maklumat tersebut', 'Kurang tepat. Maklumat justru memperkuat peran KNIP.'],
			['B', 'KNIP diubah menjadi organisasi militer', 'Kurang tepat. KNIP merupakan lembaga perwakilan, bukan organisasi militer.'],
			['C', 'KNIP diberi tugas mengelola seluruh perusahaan swasta', 'Kurang tepat. Maklumat tersebut berkaitan dengan kewenangan legislatif.'],
			['D', 'KNIP memperoleh kewenangan legislatif sebelum DPR dan MPR terbentuk', 'Benar. Maklumat tersebut memperluas peran KNIP dalam penyelenggaraan pemerintahan.'],
			['E', 'KNIP dikembalikan menjadi bagian dari pemerintahan Jepang', 'Kurang tepat. KNIP merupakan lembaga Indonesia setelah kemerdekaan.']
		], [
			'KNIP dibentuk untuk membantu presiden pada awal kemerdekaan.',
			'Maklumat Wakil Presiden Nomor X dikeluarkan pada 16 Oktober 1945.',
			'Maklumat tersebut memberikan kewenangan legislatif kepada KNIP sebelum DPR dan MPR terbentuk.'
		])
];
