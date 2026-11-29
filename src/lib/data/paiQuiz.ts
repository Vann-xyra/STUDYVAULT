export type PAIQuizOption = {
	key: 'A' | 'B' | 'C' | 'D' | 'E';
	text: string;
	explanation: string;
};

export type PAIQuizQuestion = {
	id: number;
	topic:
		| 'critical-thinking'
		| 'love-of-knowledge'
		| 'honoring-others'
		| 'avoiding-harm'
		| 'dakwah'
		| 'islamic-scholars';
	topicLabel: string;
	question: string;
	options: PAIQuizOption[];
	correctAnswer: PAIQuizOption['key'];
	solution: string[];
	conclusion: string;
};

type RawQuestion = {
	question: string;
	options: [string, string, string, string, string];
	correct: 0 | 1 | 2 | 3 | 4;
	reason: string;
	wrongReason: string;
};

const topicById = (id: number): PAIQuizQuestion['topic'] => {
	if (id <= 5) return 'critical-thinking';
	if (id <= 9) return 'love-of-knowledge';
	if (id <= 16) return 'honoring-others';
	if (id <= 25) return 'avoiding-harm';
	if (id <= 32) return 'dakwah';
	return 'islamic-scholars';
};

const topicLabels: Record<PAIQuizQuestion['topic'], string> = {
	'critical-thinking': 'Berpikir Kritis & Ulil Albab',
	'love-of-knowledge': 'Mencintai IPTEK & Syukur',
	'honoring-others': 'Menjaga Lisan & Menutup Aib',
	'avoiding-harm': 'Menjauhi Perilaku Merugikan',
	dakwah: 'Khutbah, Tabligh & Dakwah',
	'islamic-scholars': 'Ulama Penyebar Islam di Indonesia'
};

const topicConclusions: Record<PAIQuizQuestion['topic'], string> = {
	'critical-thinking':
		'Gunakan akal untuk berpikir kritis, padukan zikir dan pikir, serta manfaatkan ilmu pengetahuan dengan landasan iman dan tanggung jawab.',
	'love-of-knowledge':
		'Ilmu dan kesehatan merupakan nikmat Allah yang perlu disyukuri melalui semangat belajar, perilaku yang baik, dan pemanfaatan ilmu untuk kemaslahatan.',
	'honoring-others':
		'Menjaga lisan, menepati janji, menutup aib, dan menghormati kehormatan orang lain merupakan bagian dari akhlak seorang muslim.',
	'avoiding-harm':
		'Islam mengajarkan umatnya menjaga akal, jiwa, dan keselamatan serta mencegah perilaku yang merugikan diri sendiri maupun masyarakat.',
	dakwah:
		'Khutbah, tabligh, dan dakwah harus dilaksanakan dengan ilmu, ketentuan yang benar, keteladanan, serta pendekatan yang santun dan bijaksana.',
	'islamic-scholars':
		'Ulama Nusantara memberikan teladan dalam keilmuan, istiqamah, perjuangan, persatuan, dan pengabdian kepada masyarakat.'
};

const rawQuestions: RawQuestion[] = [
	// 01–05 | Berpikir kritis, QS. Ali Imran 190–191, Ulil Albab, dan IPTEK
	{
		question:
			'Disajikan kandungan QS. Ali Imran ayat 190, sikap Ulil Albab yang paling tepat dalam menyikapi perkembangan teknologi adalah ...',
		options: [
			'Menganggap semua teknologi pasti membawa keburukan',
			'Mengamati, menelaah manfaat dan risikonya, lalu menggunakannya secara bertanggung jawab',
			'Menerima semua informasi teknologi tanpa pemeriksaan',
			'Menolak ilmu pengetahuan karena cukup beribadah',
			'Menggunakan teknologi hanya untuk memperoleh popularitas'
		],
		correct: 1,
		reason:
			'Zikir dan pikir mendorong manusia merenungkan tanda kebesaran Allah sekaligus menggunakan akal untuk menilai manfaat dan risiko perkembangan teknologi.',
		wrongReason:
			'Pilihan tersebut tidak mencerminkan sikap kritis dan bertanggung jawab dalam memahami perkembangan ilmu pengetahuan.'
	},
	{
		question:
			'Hakikat menuntut ilmu dalam kerangka berpikir kritis adalah ...',
		options: [
			'Menghafal sebanyak mungkin tanpa memahami maknanya',
			'Mencari pembenaran bagi semua pendapat pribadi',
			'Mencari pengetahuan dengan terbuka, memeriksa bukti, dan mengamalkannya secara bertanggung jawab',
			'Mengikuti pendapat yang paling populer',
			'Menghindari pertanyaan agar tidak berbeda pendapat'
		],
		correct: 2,
		reason:
			'Menuntut ilmu memerlukan keterbukaan, pemeriksaan bukti, pemahaman, dan tanggung jawab dalam mengamalkan pengetahuan.',
		wrongReason:
			'Pilihan tersebut belum menunjukkan proses mencari ilmu secara kritis, terbuka, dan bertanggung jawab.'
	},
	{
		question:
			'Salah satu ciri Ulil Albab berdasarkan QS. Ali Imran ayat 190–191 adalah ...',
		options: [
			'Hanya memikirkan urusan dunia',
			'Mengingat Allah dan merenungkan penciptaan langit serta bumi',
			'Menghindari pengamatan terhadap alam',
			'Merasa paling benar karena memiliki ilmu',
			'Menggunakan akal tanpa memperhatikan nilai moral'
		],
		correct: 1,
		reason:
			'QS. Ali Imran ayat 190–191 menggambarkan Ulil Albab sebagai orang yang senantiasa mengingat Allah dan memikirkan penciptaan langit serta bumi.',
		wrongReason:
			'Pilihan tersebut tidak sesuai dengan ciri Ulil Albab yang menggabungkan zikir, pikir, dan kesadaran terhadap kebesaran Allah.'
	},
	{
		question:
			'Contoh sikap integratif antara iman dan penguasaan IPTEK adalah ...',
		options: [
			'Membuat teknologi untuk menipu pengguna',
			'Menggunakan kemampuan digital untuk membantu masyarakat dengan menjaga etika dan privasi',
			'Menyebarkan berita yang belum jelas kebenarannya',
			'Menganggap kemajuan teknologi membuat manusia tidak membutuhkan Tuhan',
			'Menggunakan data pribadi orang lain tanpa izin'
		],
		correct: 1,
		reason:
			'Kemampuan teknologi seharusnya diarahkan untuk kemaslahatan dengan tetap berpedoman pada iman, kejujuran, etika, dan tanggung jawab.',
		wrongReason:
			'Pilihan tersebut bertentangan dengan nilai keimanan, amanah, dan tanggung jawab dalam menggunakan teknologi.'
	},
	{
		question:
			'Esensi berpikir kritis dalam pengembangan ilmu pengetahuan adalah ...',
		options: [
			'Menolak hasil penelitian yang berbeda dari pendapat pribadi tanpa memeriksanya',
			'Menerima klaim karena disampaikan orang terkenal',
			'Menguji klaim melalui bukti, penalaran, dan metode yang dapat dipertanggungjawabkan',
			'Mengutamakan dugaan daripada data',
			'Menghindari evaluasi agar proses berlangsung lebih cepat'
		],
		correct: 2,
		reason:
			'Ilmu pengetahuan berkembang melalui pengujian bukti, penalaran yang logis, dan evaluasi yang dapat dipertanggungjawabkan.',
		wrongReason:
			'Pilihan tersebut tidak menunjukkan pemeriksaan bukti dan penalaran yang menjadi dasar berpikir kritis.'
	},

	// 06–09 | QS. Ar-Rahman 55:33, ayat kauniyah, tajwid, hadis, dan syukur
	{
		question:
			'Hubungan ayat kauniyah dan ayat qauliyah yang tepat adalah ...',
		options: [
			'Keduanya saling bertentangan',
			'Ayat kauniyah adalah wahyu tertulis, sedangkan ayat qauliyah adalah fenomena alam',
			'Ayat qauliyah berupa wahyu Al-Qur’an, sedangkan ayat kauniyah berupa tanda kebesaran Allah di alam',
			'Hanya ayat kauniyah yang perlu dipelajari',
			'Keduanya tidak berkaitan dengan keimanan'
		],
		correct: 2,
		reason:
			'Ayat qauliyah merupakan wahyu Allah dalam Al-Qur’an, sedangkan ayat kauniyah merupakan tanda kebesaran Allah yang dapat diamati pada alam semesta.',
		wrongReason:
			'Pilihan tersebut keliru dalam membedakan pengertian ayat qauliyah dan ayat kauniyah.'
	},
	{
		question:
			'Perhatikan lafaz السَّمَاوَاتِ dalam QS. Ali Imran ayat 190. Hukum bacaan alif lam pada lafaz tersebut adalah ...',
		options: [
			'Alif lam qamariyah karena huruf lam dibaca jelas',
			'Alif lam syamsiyah karena lam tidak dibaca jelas dan melebur pada huruf setelahnya',
			'Ikhfa karena nun sukun bertemu huruf syamsiyah',
			'Idgham bighunnah karena tanwin bertemu ya',
			'Iqlab karena nun sukun bertemu ba'
		],
		correct: 1,
		reason:
			'Pada lafaz السَّمَاوَاتِ, alif lam bertemu huruf sin (س), yaitu salah satu huruf syamsiyah. Karena itu, lam tidak dibaca jelas dan terjadi alif lam syamsiyah.',
		wrongReason:
			'Pilihan tersebut tidak sesuai dengan susunan huruf pada lafaz السَّمَاوَاتِ dan kaidah bacaan alif lam.'
	},
	{
		question:
			'Perumpamaan keutamaan ahli ilmu dibandingkan ahli ibadah dalam hadis yang dipelajari melalui riwayat Katsir bin Qais mengajarkan bahwa ...',
		options: [
			'Ilmu tidak diperlukan jika seseorang rajin beribadah',
			'Ilmu yang bermanfaat dapat membimbing diri dan memberi manfaat kepada orang lain',
			'Orang berilmu boleh meninggalkan ibadah',
			'Ibadah dan ilmu harus dipertentangkan',
			'Keutamaan seseorang hanya ditentukan oleh banyaknya pengikut'
		],
		correct: 1,
		reason:
			'Keutamaan ahli ilmu berkaitan dengan manfaat ilmu sebagai petunjuk bagi diri sendiri dan orang lain. Ilmu dan ibadah tetap harus berjalan beriringan.',
		wrongReason:
			'Pilihan tersebut tidak mencerminkan kedudukan ilmu yang bermanfaat dan hubungannya dengan ibadah.'
	},
	{
		question:
			'Bentuk nyata syukur atas nikmat kesehatan adalah ...',
		options: [
			'Menggunakan tubuh untuk kegiatan yang merusak',
			'Menunda semua aktivitas yang bermanfaat',
			'Menjaga kesehatan dan menggunakan tenaga untuk belajar serta membantu sesama',
			'Menganggap kesehatan semata-mata hasil usaha sendiri',
			'Mengabaikan kebutuhan istirahat'
		],
		correct: 2,
		reason:
			'Menjaga kesehatan dan memanfaatkan tubuh untuk belajar, beribadah, serta membantu sesama merupakan bentuk syukur melalui tindakan.',
		wrongReason:
			'Pilihan tersebut tidak menunjukkan pemeliharaan dan pemanfaatan nikmat kesehatan secara bertanggung jawab.'
	},

	// 10–16 | Cabang iman, menjaga lisan, janji, syukur harta, dan menutup aib
	{
		question:
			'Seseorang mengunggah tangkapan layar percakapan pribadi temannya untuk mempermalukannya. Dampak sosial yang paling mungkin terjadi adalah ...',
		options: [
			'Meningkatnya rasa saling percaya',
			'Terjaganya kehormatan semua pihak',
			'Rusaknya reputasi, hubungan sosial, dan rasa aman orang yang menjadi korban',
			'Tidak ada dampak karena peristiwa terjadi di internet',
			'Terciptanya komunikasi yang lebih sehat'
		],
		correct: 2,
		reason:
			'Penyebaran aib secara digital dapat meluas, merusak reputasi, menghilangkan kepercayaan, dan membuat korban merasa tidak aman.',
		wrongReason:
			'Pilihan tersebut mengabaikan dampak sosial dan psikologis dari penyebaran aib di ruang digital.'
	},
	{
		question:
			'Saat menghadapi perdebatan panas di media sosial, sikap menjaga lisan yang tepat adalah ...',
		options: [
			'Membalas dengan hinaan agar menang',
			'Menyebarkan identitas pribadi orang yang berbeda pendapat',
			'Berhenti sejenak, memeriksa fakta, lalu menanggapi dengan santun atau tidak melanjutkan perdebatan',
			'Mengajak orang lain menyerang akun tersebut',
			'Menyebarkan kabar yang belum terverifikasi'
		],
		correct: 2,
		reason:
			'Mengendalikan diri, memeriksa fakta, dan menjaga kesantunan merupakan penerapan menjaga lisan meskipun komunikasi dilakukan melalui media digital.',
		wrongReason:
			'Pilihan tersebut justru memperbesar konflik dan bertentangan dengan ajaran menjaga lisan.'
	},
	{
		question:
			'Dampak psikologis yang mungkin dialami seseorang yang berulang kali mengingkari janji adalah ...',
		options: [
			'Semakin dipercaya oleh semua orang',
			'Hubungan menjadi lebih kuat tanpa perlu usaha',
			'Munculnya rasa bersalah dan hilangnya kepercayaan dari lingkungan',
			'Tidak pernah mengalami konsekuensi',
			'Orang lain selalu menganggapnya bertanggung jawab'
		],
		correct: 2,
		reason:
			'Kebiasaan mengingkari janji dapat menimbulkan rasa bersalah, merusak hubungan, dan membuat orang lain kehilangan kepercayaan.',
		wrongReason:
			'Pilihan tersebut tidak sesuai dengan dampak perilaku ingkar janji terhadap kepercayaan dan hubungan sosial.'
	},
	{
		question:
			'Hubungan syukur atas harta dengan zakat, infak, dan sedekah adalah ...',
		options: [
			'Harta harus disimpan seluruhnya untuk kepentingan pribadi',
			'Berbagi merupakan salah satu cara menggunakan nikmat harta untuk kebaikan dan membantu sesama',
			'Zakat, infak, dan sedekah dilakukan hanya untuk mencari pujian',
			'Sedekah otomatis menggantikan seluruh kewajiban zakat',
			'Syukur atas harta cukup diucapkan tanpa tindakan'
		],
		correct: 1,
		reason:
			'Mengeluarkan zakat sesuai ketentuan serta melakukan infak dan sedekah merupakan bentuk pemanfaatan harta untuk kebaikan dan kepedulian sosial.',
		wrongReason:
			'Pilihan tersebut tidak mencerminkan syukur atas harta dan ketentuan berbagi dalam ajaran Islam.'
	},
	{
		question:
			'Jika tidak sengaja mengetahui aib seorang teman, tindakan paling bijak adalah ...',
		options: [
			'Menceritakannya kepada kelompok lain',
			'Menjadikannya bahan candaan',
			'Menjaga informasi tersebut dan tidak menyebarkannya; mencari bantuan yang tepat jika terdapat bahaya nyata',
			'Mengunggahnya secara anonim di media sosial',
			'Memaksa teman mengakui kesalahannya di depan umum'
		],
		correct: 2,
		reason:
			'Menutup aib berarti tidak menyebarkan keburukan orang lain. Namun, jika terdapat bahaya atau tindakan yang merugikan, bantuan perlu dicari melalui pihak yang tepat.',
		wrongReason:
			'Pilihan tersebut dapat mempermalukan orang lain dan tidak menyelesaikan persoalan secara bijaksana.'
	},
	{
		question:
			'QS. Al-Hujurat ayat 12 mengumpamakan ghibah seperti memakan daging saudara yang telah meninggal. Perumpamaan tersebut menekankan bahwa ghibah ...',
		options: [
			'Merupakan tindakan terpuji jika dilakukan bersama-sama',
			'Sangat buruk, merendahkan kehormatan, dan orang yang dibicarakan tidak dapat membela dirinya',
			'Diperbolehkan selama dilakukan di media sosial',
			'Tidak berdampak terhadap hubungan sosial',
			'Sama dengan memberikan nasihat secara langsung'
		],
		correct: 1,
		reason:
			'Perumpamaan tersebut menggambarkan betapa buruk dan hinanya ghibah karena merusak kehormatan seseorang yang tidak hadir untuk membela dirinya.',
		wrongReason:
			'Pilihan tersebut tidak sesuai dengan kandungan QS. Al-Hujurat ayat 12 yang melarang ghibah.'
	},
	{
		question:
			'Mengungkap kesalahan seseorang dapat dibenarkan apabila ...',
		options: [
			'Bertujuan mempermalukan orang tersebut',
		'Dilakukan demi hiburan',
			'Diperlukan untuk mencegah bahaya atau mencari keadilan melalui pihak yang tepat, dengan informasi secukupnya',
			'Bertujuan mendapatkan banyak komentar',
			'Ingin dijadikan bahan gosip'
		],
		correct: 2,
		reason:
			'Pengungkapan kesalahan dapat diperlukan untuk mencegah bahaya, meminta perlindungan, atau mencari keadilan melalui pihak yang berwenang. Informasi yang disampaikan harus relevan dan tidak berlebihan.',
		wrongReason:
			'Pilihan tersebut menjadikan aib sebagai bahan hiburan atau penghinaan, bukan sebagai upaya mencegah bahaya dan mencari keadilan.'
	},

	// 17–25 | Perkelahian pelajar, khamr, narkoba, dan pencegahan
	{
		question:
			'Dari sudut pandang akhlak, tawuran antarpelajar harus dihindari karena ...',
		options: [
			'Memperkuat persaudaraan',
			'Mengajarkan penyelesaian konflik secara damai',
			'Menimbulkan permusuhan, kerugian, dan membahayakan keselamatan',
			'Selalu menyelesaikan masalah dengan cepat',
			'Tidak memengaruhi masa depan pelajar'
		],
		correct: 2,
		reason:
			'Tawuran menimbulkan permusuhan, kerusakan, cedera, dan gangguan pendidikan. Perbedaan atau konflik seharusnya diselesaikan melalui dialog dan cara damai.',
		wrongReason:
			'Pilihan tersebut mengabaikan dampak buruk kekerasan terhadap keselamatan, persaudaraan, dan masa depan pelajar.'
	},
	{
		question:
			'Hikmah utama pelarangan khamr dan narkoba dalam Islam adalah ...',
		options: [
			'Membatasi seluruh bentuk pergaulan manusia',
			'Menjaga akal, jiwa, dan kehidupan sosial dari kerusakan',
			'Menghalangi manusia memperoleh ilmu',
			'Mendorong ketergantungan terhadap zat tertentu',
			'Mengutamakan kesenangan sesaat'
		],
		correct: 1,
		reason:
			'Pelarangan khamr dan narkoba berkaitan dengan perlindungan akal dan jiwa serta pencegahan kerusakan yang dapat menimpa individu, keluarga, dan masyarakat.',
		wrongReason:
			'Pilihan tersebut tidak sesuai dengan tujuan perlindungan akal, jiwa, dan kemaslahatan dalam ajaran Islam.'
	},
	{
		question:
			'Seorang remaja mengalami masalah penyalahgunaan narkoba. Langkah pemulihan yang tepat adalah ...',
		options: [
			'Mengucilkannya agar merasa jera',
			'Menyebarkan identitasnya kepada orang lain',
			'Mendorongnya memperoleh bantuan orang dewasa tepercaya dan tenaga kesehatan atau layanan rehabilitasi resmi',
			'Menganggap dirinya tidak mungkin pulih',
			'Menyelesaikan masalah tanpa pendampingan'
		],
		correct: 2,
		reason:
			'Pemulihan memerlukan dukungan, pendampingan, dan bantuan profesional. Remaja yang mengalami masalah perlu dibantu tanpa stigma dan tanpa mempermalukan dirinya.',
		wrongReason:
			'Pilihan tersebut tidak mendukung pemulihan dan dapat membuat seseorang semakin sulit memperoleh pertolongan.'
	},
	{
		question:
			'Tujuan penetapan sanksi preventif dalam Islam adalah ...',
		options: [
			'Membalas dendam kepada pelanggar',
			'Mencegah terjadinya pelanggaran dan melindungi masyarakat',
			'Mempermalukan seseorang di hadapan umum',
			'Menghilangkan proses pendidikan dan pembinaan',
			'Mendorong orang melakukan pelanggaran'
		],
		correct: 1,
		reason:
			'Sanksi preventif berorientasi pada pencegahan agar pelanggaran tidak terjadi dan masyarakat terlindungi.',
		wrongReason:
			'Pilihan tersebut tidak sesuai dengan tujuan pencegahan dan perlindungan masyarakat.'
	},
	{
		question:
			'Peredaran gelap narkoba dapat mengancam ketahanan nasional karena ...',
		options: [
			'Meningkatkan kualitas sumber daya manusia',
			'Tidak memiliki dampak terhadap keamanan',
			'Merusak kesehatan masyarakat, meningkatkan kejahatan, dan melemahkan produktivitas',
			'Hanya menjadi urusan pribadi pengguna',
			'Selalu meningkatkan kesejahteraan masyarakat'
		],
		correct: 2,
		reason:
			'Peredaran gelap narkoba dapat merusak kesehatan, melemahkan kualitas sumber daya manusia, memicu kejahatan, dan mengganggu keamanan serta perekonomian.',
		wrongReason:
			'Pilihan tersebut mengabaikan dampak luas peredaran gelap narkoba terhadap masyarakat dan negara.'
	},
	{
		question:
			'Salah satu faktor psikologis yang dapat mendorong remaja melakukan tindakan destruktif adalah ...',
		options: [
			'Kemampuan mengelola emosi dengan baik',
			'Dukungan keluarga dan lingkungan yang sehat',
			'Tekanan teman sebaya dan kesulitan mengelola emosi',
			'Kebiasaan berdiskusi secara terbuka',
			'Lingkungan pergaulan yang aman'
		],
		correct: 2,
		reason:
			'Tekanan teman sebaya dan kesulitan mengelola emosi dapat menjadi faktor risiko. Dukungan keluarga, komunikasi, dan kemampuan mengendalikan diri dapat membantu mencegah perilaku destruktif.',
		wrongReason:
			'Pilihan tersebut justru menggambarkan faktor pelindung atau tidak sesuai dengan faktor risiko psikologis.'
	},
	{
		question:
			'Peran strategis sekolah dalam mencegah tawuran dan penyalahgunaan narkoba adalah ...',
		options: [
			'Menutupi semua masalah agar nama sekolah tetap baik',
			'Membangun edukasi, konseling, lingkungan aman, dan kerja sama dengan keluarga',
			'Memberikan hukuman tanpa memeriksa persoalan',
			'Membiarkan konflik antarsiswa berlangsung',
			'Menyebarkan identitas siswa yang sedang bermasalah'
		],
		correct: 1,
		reason:
			'Sekolah berperan melalui pendidikan pencegahan, layanan konseling, lingkungan yang aman, pengawasan, dan kerja sama dengan keluarga serta pihak terkait.',
		wrongReason:
			'Pilihan tersebut tidak menyelesaikan akar masalah dan dapat memperburuk kondisi siswa.'
	},
	{
		question:
			'Kegiatan yang diperbolehkan dan bermanfaat dalam menangani masalah narkoba adalah ...',
		options: [
			'Perdagangan narkoba secara ilegal',
			'Promosi penyalahgunaan zat berbahaya',
			'Edukasi pencegahan dan rehabilitasi melalui layanan resmi',
			'Mengajak teman mencoba zat berbahaya',
			'Menyembunyikan peredaran narkoba'
		],
		correct: 2,
		reason:
			'Edukasi pencegahan, pendampingan, dan rehabilitasi melalui layanan resmi merupakan upaya yang bertujuan melindungi dan memulihkan masyarakat.',
		wrongReason:
			'Pilihan tersebut mendukung atau membiarkan penyalahgunaan, bukan mencegah dan menangani dampaknya.'
	},
	{
		question:
			'Berdasarkan pembelajaran hadis riwayat Thabrani mengenai hukuman bagi peminum khamr, pemahaman yang tepat adalah ...',
		options: [
			'Setiap orang boleh memberikan hukuman sendiri kepada peminum khamr',
			'Hukuman dapat dilakukan oleh siapa saja tanpa aturan',
			'Riwayat tersebut membahas hukuman dera, sedangkan penerapan hukum merupakan kewenangan otoritas yang sah, bukan tindakan pribadi',
			'Hukuman agama dapat dijadikan alasan melakukan kekerasan pribadi',
			'Ancaman kepada orang lain merupakan cara menegakkan ajaran agama'
		],
		correct: 2,
		reason:
			'Pembahasan fikih mengenai hukuman khamr harus dipahami sesuai dalil, konteks hukum, dan kewenangan yang sah. Riwayat tentang hukuman tidak memberikan hak kepada individu untuk menghukum orang lain.',
		wrongReason:
			'Pilihan tersebut keliru karena menganggap hukuman agama dapat dilakukan secara pribadi tanpa kewenangan dan ketentuan hukum.'
	},

	// 26–32 | Ketentuan khutbah, tabligh, dan dakwah
	{
		question:
			'Perbedaan konseptual khutbah dengan ceramah umum yang paling tepat adalah ...',
		options: [
			'Khutbah selalu bebas dari ketentuan',
			'Khutbah, seperti khutbah Jumat, terkait ibadah tertentu dan memiliki ketentuan khusus, sedangkan ceramah umum lebih luas bentuknya',
			'Ceramah umum hanya boleh dilakukan ketika salat Jumat',
			'Khutbah tidak berisi nasihat agama',
			'Keduanya selalu identik dalam semua hal'
		],
		correct: 1,
		reason:
			'Khutbah tertentu, seperti khutbah Jumat, berkaitan dengan pelaksanaan ibadah dan memiliki rukun serta ketentuan khusus. Ceramah umum memiliki ruang lingkup yang lebih luas.',
		wrongReason:
			'Pilihan tersebut tidak membedakan ketentuan ibadah dalam khutbah dengan bentuk penyampaian materi agama secara umum.'
	},
	{
		question:
			'Rukun khutbah Jumat yang berkaitan dengan puji-pujian kepada Allah dan salawat kepada Nabi adalah ...',
		options: [
			'Hamdalah dan membaca salawat kepada Nabi Muhammad saw.',
			'Membacakan pengumuman sekolah',
			'Menyampaikan berita olahraga',
			'Menyebutkan nama seluruh jamaah',
			'Membacakan puisi bebas'
		],
		correct: 0,
		reason:
			'Hamdalah merupakan pujian kepada Allah, sedangkan salawat merupakan bagian dari rukun khutbah Jumat menurut ketentuan fikih yang dipelajari.',
		wrongReason:
			'Pilihan tersebut bukan rukun khutbah Jumat yang berkaitan dengan pujian kepada Allah dan salawat kepada Nabi.'
	},
	{
		question:
			'Karakteristik utama seorang mubaligh yang baik adalah ...',
		options: [
			'Hanya mengejar jumlah penonton',
			'Menyampaikan ajaran dengan ilmu, akhlak baik, santun, dan memberi teladan',
			'Menghina orang yang memiliki pendapat berbeda',
			'Menyampaikan informasi tanpa memeriksa kebenarannya',
			'Menggunakan ancaman untuk memaksakan pendapat'
		],
		correct: 1,
		reason:
			'Mubaligh yang baik memiliki pemahaman agama, kejujuran, kesantunan, keteladanan, dan kemampuan menyampaikan pesan dengan benar.',
		wrongReason:
			'Pilihan tersebut tidak menunjukkan ilmu, akhlak, dan keteladanan yang diperlukan seorang mubaligh.'
	},
	{
		question:
			'Tantangan dakwah di era digital yang perlu diantisipasi dai masa kini adalah ...',
		options: [
			'Tidak adanya media komunikasi',
			'Informasi palsu, potongan ceramah tanpa konteks, dan komentar provokatif',
			'Semua pengguna internet selalu memahami agama dengan benar',
			'Tidak perlunya verifikasi sumber',
			'Tidak adanya perbedaan pendapat di ruang digital'
		],
		correct: 1,
		reason:
			'Dakwah digital menghadapi tantangan berupa hoaks, potongan ceramah tanpa konteks, komentar kasar, dan polarisasi. Dai perlu memeriksa sumber serta memahami audiens.',
		wrongReason:
			'Pilihan tersebut tidak menggambarkan tantangan nyata dalam menyampaikan dakwah melalui media digital.'
	},
	{
		question:
			'Contoh penerapan metode wal-mau’iẓah al-ḥasanah dalam kehidupan sehari-hari adalah ...',
		options: [
			'Menegur seseorang dengan hinaan di depan umum',
			'Memberikan nasihat yang baik, lembut, dan sesuai keadaan orang yang dinasihati',
			'Mengancam orang agar mengikuti pendapat pribadi',
			'Menyebarkan kesalahan orang lain',
			'Memaksa seseorang tanpa memberikan penjelasan'
		],
		correct: 1,
		reason:
			'Al-mau’iẓah al-ḥasanah berarti memberikan nasihat atau pelajaran yang baik dengan cara yang lembut, bijaksana, dan memperhatikan keadaan orang yang dinasihati.',
		wrongReason:
			'Pilihan tersebut menggunakan penghinaan atau pemaksaan, bukan nasihat yang baik dan bijaksana.'
	},
	{
		question:
			'Fungsi strategis khutbah, tabligh, dan dakwah bagi kehidupan masyarakat adalah ...',
		options: [
			'Memecah belah masyarakat',
			'Menyebarkan kebencian terhadap kelompok lain',
			'Menjaga nilai moral, membangun akhlak, dan memperkuat solidaritas sosial',
			'Menghambat pendidikan dan perkembangan ilmu',
			'Menghapus kepedulian sosial'
		],
		correct: 2,
		reason:
			'Khutbah, tabligh, dan dakwah berperan menyampaikan nilai agama, membangun akhlak, memperkuat persaudaraan, serta menjaga kehidupan sosial yang baik.',
		wrongReason:
			'Pilihan tersebut bertentangan dengan fungsi dakwah sebagai ajakan menuju kebaikan dan kemaslahatan.'
	},
	{
		question:
			'Pernyataan yang tepat mengenai ruang lingkup tabligh dan dakwah adalah ...',
		options: [
			'Tabligh berarti menyampaikan ajaran, sedangkan dakwah lebih luas sebagai usaha mengajak menuju kebaikan dengan beragam metode',
			'Dakwah hanya dapat dilakukan melalui khutbah Jumat',
			'Tabligh tidak berkaitan dengan penyampaian pesan agama',
			'Keduanya hanya boleh dilakukan oleh ulama terkenal',
			'Dakwah harus selalu dilakukan melalui media sosial'
		],
		correct: 0,
		reason:
			'Tabligh menekankan kegiatan menyampaikan ajaran, sedangkan dakwah memiliki cakupan lebih luas, yaitu mengajak manusia menuju kebaikan melalui berbagai cara.',
		wrongReason:
			'Pilihan tersebut tidak sesuai dengan pengertian dan ruang lingkup tabligh maupun dakwah.'
	},

	// 33–40 | Ulama penyebar Islam di Indonesia
	{
		question:
			'Kontribusi intelektual Syekh Nawawi al-Bantani di tingkat internasional terutama tampak melalui ...',
		options: [
			'Karya keilmuan dan pengajaran yang dikenal dalam jaringan pendidikan Islam dunia',
			'Penemuan mesin industri modern',
			'Kepemimpinan dalam pemerintahan kolonial',
			'Pendirian perusahaan perdagangan',
			'Pengembangan teknologi penerbangan'
		],
		correct: 0,
		reason:
			'Syekh Nawawi al-Bantani dikenal sebagai ulama dan penulis karya-karya keislaman yang dipelajari secara luas dalam jaringan pendidikan Islam internasional.',
		wrongReason:
			'Pilihan tersebut tidak sesuai dengan bidang keilmuan dan kontribusi Syekh Nawawi al-Bantani.'
	},
	{
		question:
			'Sikap istiqamah Buya Hamka dalam membela kebenaran dapat diteladani dengan cara ...',
		options: [
			'Mengubah prinsip demi memperoleh popularitas',
			'Tetap berpegang pada kebenaran dengan ilmu, keberanian, dan akhlak',
			'Menghina semua orang yang memiliki pendapat berbeda',
			'Menyebarkan tuduhan tanpa bukti',
			'Menghindari tanggung jawab terhadap masyarakat'
		],
		correct: 1,
		reason:
			'Buya Hamka memberikan teladan keteguhan dalam menyampaikan kebenaran melalui ilmu, tulisan, keberanian, dan sikap yang tetap berakhlak.',
		wrongReason:
			'Pilihan tersebut tidak mencerminkan istiqamah dan keteguhan dalam membela kebenaran.'
	},
	{
		question:
			'Salah satu ciri pendekatan dakwah K.H. Soleh Darat yang membuat ajaran lebih mudah dipahami masyarakat adalah ...',
		options: [
			'Menggunakan bahasa dan media penjelasan yang dekat dengan masyarakat setempat',
			'Menolak pendidikan masyarakat',
			'Menyampaikan ajaran dengan bahasa yang sengaja dibuat sulit',
			'Menghindari penulisan karya keagamaan',
			'Memutus hubungan antara guru dan murid'
		],
		correct: 0,
		reason:
			'K.H. Soleh Darat dikenal menggunakan bahasa Jawa dan karya beraksara Pegon untuk membantu masyarakat memahami ajaran Islam.',
		wrongReason:
			'Pilihan tersebut tidak mencerminkan pendekatan pendidikan dan dakwah K.H. Soleh Darat yang memperhatikan kondisi masyarakat.'
	},
	{
		question:
			'Relevansi Resolusi Jihad K.H. Hasyim Asy’ari bagi pelajar masa kini dapat diwujudkan melalui ...',
		options: [
			'Melakukan kekerasan terhadap pihak yang berbeda pendapat',
			'Belajar sungguh-sungguh, menjaga persatuan, dan berkontribusi positif bagi bangsa',
			'Mengabaikan tanggung jawab sosial',
			'Menyebarkan permusuhan di lingkungan sekolah',
			'Menolak kerja sama dengan orang lain'
		],
		correct: 1,
		reason:
			'Nilai perjuangan dan tanggung jawab terhadap bangsa dapat diterapkan oleh pelajar melalui pendidikan, persatuan, kepedulian, dan kontribusi yang damai.',
		wrongReason:
			'Pilihan tersebut tidak sesuai dengan nilai persatuan, tanggung jawab, dan kontribusi positif bagi bangsa.'
	},
	{
		question:
			'Karakteristik pendekatan dakwah Walisongo yang sering diteladani adalah ...',
		options: [
			'Memaksakan perubahan dengan kekerasan',
			'Memanfaatkan pendidikan, keteladanan, dan pendekatan budaya secara bijaksana',
			'Menolak komunikasi dengan masyarakat',
			'Menghina tradisi tanpa memahami konteksnya',
			'Mengutamakan kepentingan pribadi'
		],
		correct: 1,
		reason:
			'Pendekatan dakwah Walisongo dikenal memperhatikan kondisi masyarakat melalui pendidikan, keteladanan, dan pendekatan sosial-budaya yang bijaksana.',
		wrongReason:
			'Pilihan tersebut tidak sesuai dengan pendekatan dakwah yang santun dan memperhatikan keadaan masyarakat.'
	},
	{
		question:
			'Hikmah dari keteguhan iman Syekh Yusuf al-Makassari selama menjalani pengasingan adalah ...',
		options: [
			'Mudah meninggalkan prinsip ketika menghadapi kesulitan',
			'Tetap teguh dalam keyakinan, sabar, dan terus memberi manfaat meskipun jauh dari tanah air',
			'Menghindari semua bentuk pengabdian',
			'Mengutamakan kemarahan dalam menghadapi masalah',
			'Menyerah pada keadaan'
		],
		correct: 1,
		reason:
			'Kisah Syekh Yusuf al-Makassari mengajarkan keteguhan iman, kesabaran, dan konsistensi dalam berdakwah meskipun menghadapi pengasingan.',
		wrongReason:
			'Pilihan tersebut tidak mencerminkan keteguhan iman dan kesabaran yang dapat diteladani dari Syekh Yusuf al-Makassari.'
	},
	{
		question:
			'Sikap kritis ulama dalam meluruskan penyimpangan pemahaman umat seharusnya dilakukan dengan ...',
		options: [
			'Celaan dan penghinaan',
			'Ilmu yang kuat, bukti, adab, dan penjelasan yang bijaksana',
			'Kabar yang belum diperiksa',
			'Ancaman kepada masyarakat',
			'Menolak dialog dan penjelasan'
		],
		correct: 1,
		reason:
			'Ulama meluruskan pemahaman dengan landasan ilmu, dalil, dan adab. Kritik disampaikan secara bijaksana agar menjadi jalan perbaikan, bukan penghinaan.',
		wrongReason:
			'Pilihan tersebut tidak mencerminkan sikap ilmiah dan adab dalam menyampaikan kebenaran.'
	},
	{
		question:
			'Nilai universal dari kiprah ulama Nusantara bagi generasi muda Indonesia adalah ...',
		options: [
			'Menghindari ilmu dan tanggung jawab',
			'Cinta ilmu, istiqamah, kepedulian, persatuan, dan dakwah yang bijaksana',
			'Mengutamakan popularitas daripada pengabdian',
			'Menolak semua perbedaan budaya',
			'Mengabaikan kehidupan masyarakat'
		],
		correct: 1,
		reason:
			'Kiprah ulama Nusantara memberikan teladan cinta ilmu, keteguhan iman, keberanian membela kebenaran, kepedulian sosial, persatuan, dan dakwah yang bijaksana.',
		wrongReason:
			'Pilihan tersebut bertentangan dengan nilai keilmuan, keteladanan, dan pengabdian yang diwariskan para ulama Nusantara.'
	}
];

const answerKeys: PAIQuizOption['key'][] = ['A', 'B', 'C', 'D', 'E'];

export const paiQuiz: PAIQuizQuestion[] = rawQuestions.map((item, index) => {
	const id = index + 1;
	const topic = topicById(id);
	const correctAnswer = answerKeys[item.correct];

	return {
		id,
		topic,
		topicLabel: topicLabels[topic],
		question: item.question,
		options: item.options.map((option, optionIndex) => ({
			key: answerKeys[optionIndex],
			text: option,
			explanation:
				optionIndex === item.correct
					? `Tepat. ${item.reason}`
					: `Kurang tepat. ${item.wrongReason}`
		})),
		correctAnswer,
		solution: [item.reason, topicConclusions[topic]],
		conclusion: topicConclusions[topic]
	};
});