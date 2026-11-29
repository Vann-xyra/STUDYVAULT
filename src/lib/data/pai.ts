export type PAIDalil = {
	title: string;
	reference: string;
	arabic?: string;
	transliteration?: string;
	translation: string;
	note?: string;
};

export type PAIExample = {
	title: string;
	description: string;
};

export type PAIMaterialTopic = {
	id: string;
	title: string;
	content: string[];
	examples?: PAIExample[];
	dalil?: PAIDalil[];
};

export type PAIMaterialLesson = {
	id: string;
	title: string;
	subtitle: string;
	summary: string;
	topics: PAIMaterialTopic[];
};

export type PAIQuizOption = {
	key: 'A' | 'B' | 'C' | 'D' | 'E';
	text: string;
	explanation: string;
};

export type PAIQuizQuestion = {
	id: number;
	topic: string;
	topicLabel: string;
	question: string;
	options: PAIQuizOption[];
	correctAnswer: PAIQuizOption['key'];
	explanation: string;
};

export const paiMaterials: PAIMaterialLesson[] = [
	{
		id: 'bab-1',
		title: 'Membiasakan Berpikir Kritis dan Semangat Mencintai Iptek',
		subtitle: 'Menggunakan akal, memperkuat iman, dan mengembangkan ilmu pengetahuan',
		summary:
			'Islam mendorong umatnya untuk berpikir, mengamati alam, mencari ilmu, dan mengembangkan teknologi. Berpikir kritis tidak bertentangan dengan iman. Justru, penggunaan akal yang benar dapat mengantarkan manusia untuk semakin mengenal kebesaran Allah Swt.',
		topics: [
			{
				id: 'berpikir-kritis',
				title: 'Pengertian dan Sikap Berpikir Kritis',
				content: [
					'Berpikir kritis adalah kemampuan menggunakan akal secara cermat untuk memahami suatu persoalan, memeriksa informasi, menilai bukti, dan mengambil kesimpulan yang dapat dipertanggungjawabkan.',
					'Dalam Islam, manusia diperintahkan untuk menggunakan akalnya dan tidak menerima informasi secara tergesa-gesa. Sikap kritis harus disertai kejujuran, keterbukaan terhadap kebenaran, serta kesediaan memperbaiki pendapat apabila ditemukan bukti yang lebih kuat.',
					'Berpikir kritis bukan berarti selalu membantah atau mencari kesalahan orang lain. Tujuannya adalah memperoleh pemahaman yang benar dan menghindari keputusan yang didasarkan pada prasangka.',
					'Beberapa ciri berpikir kritis adalah memeriksa sumber informasi, membedakan fakta dan opini, mempertimbangkan akibat suatu tindakan, mencari bukti pendukung, serta tidak mudah terpengaruh kabar yang belum jelas.'
				],
				examples: [
					{
						title: 'Memeriksa informasi di internet',
						description:
							'Sebelum membagikan berita, seseorang memeriksa sumber, tanggal, konteks, dan kesesuaian informasi dengan fakta.'
					},
					{
						title: 'Tidak langsung menyalahkan orang lain',
						description:
							'Seseorang mendengarkan penjelasan dari berbagai pihak sebelum mengambil kesimpulan tentang suatu masalah.'
					}
				],
				dalil: [
					{
						title: 'Perintah melakukan tabayyun',
						reference: 'Q.S. Al-Hujurat [49]: 6',
						translation:
							'Allah memerintahkan orang beriman untuk memeriksa kebenaran berita yang dibawa seseorang agar tidak mencelakakan suatu kaum karena ketidaktahuan, kemudian menyesali perbuatannya.',
						note:
							'Ayat ini menjadi dasar penting untuk memeriksa informasi sebelum mempercayai atau menyebarkannya.'
					}
				]
			},
			{
				id: 'ulul-albab',
				title: 'Makna dan Ciri-Ciri Ulil Albab',
				content: [
					'Ulil albab adalah orang-orang yang memiliki akal dan pemahaman mendalam sehingga mampu mengambil pelajaran dari tanda-tanda kebesaran Allah Swt.',
					'Istilah ulil albab berkaitan dengan kemampuan menggunakan akal untuk merenungkan ciptaan Allah, bukan sekadar mengamati sesuatu tanpa mengambil pelajaran.',
					'Q.S. Ali Imran ayat 190–191 menjelaskan bahwa orang yang berakal memperhatikan penciptaan langit dan bumi serta pergantian malam dan siang. Mereka juga senantiasa mengingat Allah dalam berbagai keadaan dan memikirkan ciptaan-Nya.',
					'Ciri-ciri ulil albab antara lain:',
					'1. Mengingat Allah ketika berdiri, duduk, maupun berbaring.',
					'2. Merenungkan penciptaan langit dan bumi.',
					'3. Mengambil pelajaran dari fenomena alam.',
					'4. Menyadari bahwa ciptaan Allah tidak dibuat tanpa tujuan.',
					'5. Menggunakan ilmu dan akalnya untuk melakukan kebaikan.'
				],
				examples: [
					{
						title: 'Mengamati fenomena alam',
						description:
							'Ketika mempelajari pergantian siang dan malam, seseorang tidak hanya memahami proses ilmiahnya, tetapi juga menyadari keteraturan ciptaan Allah.'
					},
					{
						title: 'Menghubungkan ilmu dengan keimanan',
						description:
							'Seseorang menggunakan pengetahuan yang dipelajari untuk semakin bersyukur dan bertanggung jawab terhadap lingkungan.'
					}
				],
				dalil: [
					{
						title: 'Tanda-tanda kebesaran Allah',
						reference: 'Q.S. Ali Imran [3]: 190',
						arabic:
							'اِنَّ فِيْ خَلْقِ السَّمٰوٰتِ وَالْاَرْضِ وَاخْتِلَافِ الَّيْلِ وَالنَّهَارِ لَاٰيٰتٍ لِّاُولِى الْاَلْبَابِ',
						translation:
							'Sesungguhnya dalam penciptaan langit dan bumi serta pergantian malam dan siang terdapat tanda-tanda kebesaran Allah bagi orang-orang yang berakal.',
						note:
							'Ayat ini menjelaskan bahwa alam semesta merupakan tanda kebesaran Allah yang perlu direnungkan.'
					},
					{
						title: 'Kebiasaan orang-orang yang berakal',
						reference: 'Q.S. Ali Imran [3]: 191',
						arabic:
							'الَّذِيْنَ يَذْكُرُوْنَ اللّٰهَ قِيَامًا وَّقُعُوْدًا وَّعَلٰى جُنُوْبِهِمْ وَيَتَفَكَّرُوْنَ فِيْ خَلْقِ السَّمٰوٰتِ وَالْاَرْضِۚ رَبَّنَا مَا خَلَقْتَ هٰذَا بَاطِلًاۚ سُبْحٰنَكَ فَقِنَا عَذَابَ النَّارِ',
						translation:
							'(Yaitu) orang-orang yang mengingat Allah sambil berdiri, duduk, atau dalam keadaan berbaring, dan memikirkan tentang penciptaan langit dan bumi (seraya berkata), “Ya Tuhan kami, tidaklah Engkau menciptakan semua ini sia-sia. Mahasuci Engkau, lindungilah kami dari azab neraka.”',
						note:
							'Ayat ini menggabungkan dua sikap utama ulil albab, yaitu berzikir dan berpikir.'
					}
				]
			},
			{
				id: 'mencari-ilmu',
				title: 'Hakikat Mencari Ilmu dalam Islam',
				content: [
					'Menuntut ilmu merupakan usaha untuk memperoleh pengetahuan yang bermanfaat sehingga manusia dapat menjalankan kehidupan dengan baik dan melaksanakan tanggung jawabnya.',
					'Ilmu membantu manusia membedakan hal yang benar dan salah, memahami kewajiban, menyelesaikan persoalan, serta memberikan manfaat kepada sesama.',
					'Belajar tidak cukup hanya mengumpulkan informasi. Ilmu perlu dipahami, diamalkan, dan digunakan secara bertanggung jawab.',
					'Adab dalam menuntut ilmu meliputi meluruskan niat, menghormati guru, bersungguh-sungguh, menjaga kejujuran akademik, bersikap rendah hati, dan tidak menggunakan ilmu untuk merugikan orang lain.',
					'Ilmu yang bermanfaat dapat menjadi amal kebaikan apabila digunakan untuk tujuan yang benar.'
				],
				examples: [
					{
						title: 'Belajar dengan niat yang baik',
						description:
							'Belajar bukan hanya untuk memperoleh nilai, tetapi juga untuk mengembangkan kemampuan dan memberikan manfaat.'
					},
					{
						title: 'Menghargai sumber ilmu',
						description:
							'Mencantumkan sumber ketika mengutip tulisan atau menggunakan karya orang lain merupakan bentuk kejujuran akademik.'
					}
				],
				dalil: [
					{
						title: 'Keutamaan orang berilmu',
						reference: 'Q.S. Al-Mujadilah [58]: 11',
						translation:
							'Allah akan mengangkat derajat orang-orang yang beriman dan orang-orang yang diberi ilmu beberapa derajat.',
						note:
							'Ayat ini menjelaskan kemuliaan iman dan ilmu dalam kehidupan seorang muslim.'
					}
				]
			},
			{
				id: 'iptek-dan-iman',
				title: 'Hubungan Iman, Ilmu Pengetahuan, dan Teknologi',
				content: [
					'Ilmu pengetahuan dan teknologi merupakan hasil usaha manusia dalam memahami alam dan mengembangkan kemampuan untuk mempermudah kehidupan.',
					'Islam mendorong umatnya untuk mengembangkan ilmu dan teknologi selama digunakan untuk tujuan yang baik dan tidak bertentangan dengan nilai-nilai agama.',
					'Iman memberikan arah dan batas moral dalam penggunaan ilmu. Ilmu memberikan pemahaman, sedangkan teknologi membantu menerapkan pengetahuan tersebut dalam kehidupan.',
					'Kemajuan teknologi tanpa tanggung jawab dapat menimbulkan kerugian, seperti penyebaran informasi palsu, pelanggaran privasi, penipuan, dan kerusakan lingkungan.',
					'Oleh karena itu, seorang muslim perlu mengembangkan kemampuan teknologi sekaligus menjaga kejujuran, tanggung jawab, dan kepedulian sosial.'
				],
				examples: [
					{
						title: 'Teknologi untuk pendidikan',
						description:
							'Menggunakan internet untuk mencari sumber belajar yang tepercaya dan memperluas wawasan.'
					},
					{
						title: 'Teknologi secara bertanggung jawab',
						description:
							'Tidak menyebarkan data pribadi orang lain atau menggunakan teknologi untuk melakukan penipuan.'
					}
				],
				dalil: [
					{
						title: 'Kemampuan manusia dan kekuasaan Allah',
						reference: 'Q.S. Ar-Rahman [55]: 33',
						arabic:
							'يٰمَعْشَرَ الْجِنِّ وَالْاِنْسِ اِنِ اسْتَطَعْتُمْ اَنْ تَنْفُذُوْا مِنْ اَقْطَارِ السَّمٰوٰتِ وَالْاَرْضِ فَانْفُذُوْاۗ لَا تَنْفُذُوْنَ اِلَّا بِسُلْطٰنٍ',
						translation:
							'Wahai golongan jin dan manusia! Jika kamu sanggup menembus penjuru langit dan bumi, maka tembuslah. Kamu tidak akan dapat menembusnya kecuali dengan kekuatan.',
						note:
							'Ayat ini berkaitan dengan kekuasaan Allah dan keterbatasan makhluk. Dalam pembelajaran IPTEK, ayat ini dapat menjadi pengingat untuk mengembangkan kemampuan dengan tetap menyadari kebesaran Allah. Penafsirannya perlu memperhatikan konteks tafsir, bukan sekadar dianggap sebagai perintah membuat teknologi.'
					}
				]
			},
			{
				id: 'tajwid',
				title: 'Mengenal Hukum Bacaan pada Q.S. Ali Imran 190–191',
				content: [
					'Tajwid adalah ilmu yang mempelajari cara membaca Al-Qur’an dengan benar, termasuk makhraj huruf, sifat huruf, panjang pendek bacaan, dan hukum pertemuan huruf.',
					'Tujuan mempelajari tajwid adalah menjaga ketepatan bacaan Al-Qur’an agar sesuai dengan kaidah yang diajarkan.',
					'Beberapa hukum bacaan yang perlu dikenali dalam pembelajaran ayat adalah:',
					'1. Ghunnah: bacaan berdengung pada huruf nun atau mim bertasydid.',
					'2. Idgham: memasukkan satu huruf ke huruf berikutnya sesuai ketentuannya.',
					'3. Ikhfa: membaca nun sukun atau tanwin secara samar disertai dengung ketika bertemu huruf ikhfa.',
					'4. Izhar: membaca nun sukun atau tanwin secara jelas ketika bertemu huruf izhar.',
					'5. Mad: memanjangkan suara pada huruf mad sesuai jenis dan ketentuan panjang bacaannya.',
					'6. Alif lam syamsiyah dan qamariyah: perbedaan cara membaca alif lam ketika bertemu huruf syamsiyah atau qamariyah.',
					'Contoh hukum bacaan yang dapat dikenali dalam Q.S. Ali Imran ayat 190–191 antara lain:',
					'1. Ghunnah musyaddadah pada اِنَّ di awal ayat 190 karena nun bertasydid.',
					'2. Alif lam syamsiyah pada السَّمٰوٰتِ karena alif lam bertemu huruf sin.',
					'3. Alif lam qamariyah pada الْاَرْضِ karena alif lam bertemu huruf hamzah.',
					'4. Mad wajib muttasil pada لَاٰيٰتٍ apabila mengikuti kaidah mushaf dan cara baca yang dipelajari; perhatikan tanda mad pada mushaf yang digunakan.',
					'5. Idgham bighunnah pada rangkaian وَّقُعُوْدًا وَّعَلٰى karena tanwin bertemu huruf waw ketika disambung.',
					'Pengenalan hukum tajwid perlu disertai latihan membaca langsung dan bimbingan guru agar penerapannya tepat. Contoh hukum bacaan dapat berbeda bergantung pada potongan ayat dan cara berhenti atau menyambung bacaan.'
				],
				examples: [
					{
						title: 'Latihan membaca ayat',
						description:
							'Membaca Q.S. Ali Imran ayat 190–191 secara perlahan sambil memperhatikan panjang pendek, dengung, dan makhraj huruf.'
					}
				]
			},
			{
				id: 'hadis-ilmu',
				title: 'Keutamaan Orang Berilmu: Hadis Katsir bin Qais',
				content: [
					'Dalam riwayat dari Katsir bin Qais, diceritakan bahwa Abu Darda mendengar Rasulullah saw. menjelaskan keutamaan orang yang menempuh jalan untuk mencari ilmu.',
					'Di antara isi hadis tersebut adalah bahwa para malaikat merendahkan sayapnya sebagai bentuk keridaan kepada penuntut ilmu. Makhluk di langit dan bumi memohonkan ampun bagi orang berilmu, bahkan ikan-ikan di air disebut dalam riwayat tersebut.',
					'Rasulullah saw. juga mengumpamakan keutamaan orang berilmu dibandingkan ahli ibadah seperti keutamaan bulan purnama dibandingkan bintang-bintang.',
					'Perumpamaan tersebut menunjukkan besarnya manfaat ilmu. Orang berilmu dapat memberikan petunjuk dan manfaat kepada banyak orang, sedangkan ibadah pribadi memiliki manfaat yang lebih terbatas pada pelakunya.',
					'Hadis ini bukan berarti merendahkan ibadah. Ilmu dan ibadah seharusnya berjalan bersama. Ilmu membimbing seseorang agar beribadah dengan benar dan memberikan manfaat kepada sesama.',
					'Salah satu pesan penting hadis adalah kesungguhan dalam mencari ilmu dan mengamalkan pengetahuan yang diperoleh.'
				],
				examples: [
					{
						title: 'Mengamalkan ilmu',
						description:
							'Siswa yang memahami pentingnya kejujuran tidak hanya mengetahui teorinya, tetapi juga menerapkannya ketika mengerjakan ujian.'
					},
					{
						title: 'Berbagi pengetahuan',
						description:
							'Seseorang membantu temannya memahami pelajaran dengan cara yang baik dan tidak merendahkan.'
					}
				],
				dalil: [
					{
						title: 'Keutamaan menuntut ilmu',
						reference: 'Sunan Abi Dawud, hadis 3641',
						translation:
							'Riwayat ini menjelaskan keutamaan orang yang menempuh jalan untuk mencari ilmu, kedudukan orang berilmu dibandingkan ahli ibadah, dan bahwa para nabi tidak mewariskan dinar maupun dirham, melainkan ilmu.',
						note:
							'Riwayat dari Katsir bin Qais. Penilaian kualitas hadis dapat berbeda menurut ulama dan jalur periwayatannya; rujukan ini mengikuti riwayat Sunan Abi Dawud nomor 3641.'
					}
				]
			}
		]
	},
	{
		id: 'bab-2',
		title: 'Bukti Beriman: Memenuhi Janji, Mensyukuri Nikmat, Memelihara Lisan, Menutupi Aib Orang Lain',
		subtitle: 'Membuktikan keimanan melalui akhlak dan perilaku sehari-hari',
		summary:
			'Keimanan tidak hanya diucapkan, tetapi juga dibuktikan melalui perilaku. Menepati janji, bersyukur, menjaga ucapan, dan menutupi aib orang lain merupakan bentuk akhlak terpuji yang memperkuat hubungan manusia dengan Allah dan sesama.',
		topics: [
			{
				id: 'menepati-janji',
				title: 'Memenuhi Janji',
				content: [
					'Janji adalah pernyataan kesanggupan seseorang untuk melakukan sesuatu atau memenuhi suatu kewajiban. Dalam Islam, janji harus diperlakukan sebagai amanah yang wajib dijaga.',
					'Menepati janji menunjukkan kejujuran, tanggung jawab, dan dapat dipercaya. Sebaliknya, sengaja mengingkari janji tanpa alasan yang dapat dibenarkan dapat merusak kepercayaan.',
					'Janji dapat berkaitan dengan Allah, diri sendiri, maupun orang lain. Janji kepada Allah berkaitan dengan ketaatan dan komitmen menjalankan perintah-Nya. Janji kepada sesama berkaitan dengan kesepakatan dan tanggung jawab.',
					'Sebelum berjanji, seseorang sebaiknya mempertimbangkan kemampuannya. Apabila terdapat halangan yang benar-benar tidak dapat dihindari, ia perlu menjelaskan keadaan tersebut dan berusaha menyelesaikan tanggung jawabnya.',
					'Menepati janji juga berarti tidak membuat janji palsu hanya untuk mendapatkan keuntungan atau menyenangkan orang lain.'
				],
				examples: [
					{
						title: 'Menepati kesepakatan kelompok',
						description:
							'Melaksanakan bagian tugas sesuai waktu yang disepakati dan memberi kabar apabila terdapat kendala.'
					},
					{
						title: 'Menjaga amanah',
						description:
							'Mengembalikan barang pinjaman sesuai kesepakatan dan dalam keadaan baik.'
					}
				],
				dalil: [
					{
						title: 'Perintah memenuhi janji',
						reference: 'Q.S. Al-Isra [17]: 34',
						translation:
							'Penuhilah janji, karena sesungguhnya janji itu pasti diminta pertanggungjawabannya.',
						note:
							'Ayat ini menegaskan bahwa janji merupakan tanggung jawab yang harus dipenuhi.'
					}
				]
			},
			{
				id: 'mensyukuri-nikmat',
				title: 'Mensyukuri Nikmat Allah',
				content: [
					'Syukur adalah sikap mengakui bahwa nikmat yang diterima berasal dari Allah Swt., disertai rasa terima kasih dan penggunaan nikmat tersebut untuk kebaikan.',
					'Nikmat Allah tidak hanya berupa harta. Kesehatan, waktu, keluarga, kesempatan belajar, ilmu, keamanan, dan kemampuan melakukan kebaikan juga termasuk nikmat.',
					'Bersyukur dapat dilakukan melalui tiga bentuk:',
					'1. Syukur dengan hati: menyadari dan mengakui bahwa nikmat berasal dari Allah.',
					'2. Syukur dengan lisan: mengucapkan pujian dan terima kasih kepada Allah, misalnya dengan mengucapkan alhamdulillah.',
					'3. Syukur dengan perbuatan: menggunakan nikmat sesuai tujuan yang baik dan tidak menyalahgunakannya.',
					'Mensyukuri kesehatan berarti menjaga tubuh, menggunakan tenaga untuk kegiatan bermanfaat, dan tidak sengaja melakukan tindakan yang merusak diri.',
					'Bersyukur bukan berarti berhenti berusaha. Seseorang tetap perlu belajar, bekerja, dan memperbaiki keadaan sambil menyadari nikmat yang telah diterima.'
				],
				examples: [
					{
						title: 'Mensyukuri kesehatan',
						description:
							'Menjaga kebersihan, beristirahat dengan cukup, menjaga keselamatan, dan menggunakan tubuh untuk kegiatan yang bermanfaat.'
					},
					{
						title: 'Mensyukuri kesempatan belajar',
						description:
							'Menggunakan waktu untuk belajar dengan sungguh-sungguh dan tidak menyia-nyiakan kesempatan memperoleh pendidikan.'
					}
				],
				dalil: [
					{
						title: 'Perintah bersyukur',
						reference: 'Q.S. Ibrahim [14]: 7',
						translation:
							'Jika kamu bersyukur, niscaya Aku akan menambah nikmat kepadamu. Namun, jika kamu mengingkari nikmat-Ku, sesungguhnya azab-Ku sangat berat.',
						note:
							'Ayat ini mengingatkan manusia untuk tidak mengingkari nikmat Allah.'
					}
				]
			},
			{
				id: 'menjaga-lisan',
				title: 'Memelihara Lisan',
				content: [
					'Memelihara lisan berarti menjaga setiap perkataan agar tidak menyakiti, merendahkan, memfitnah, atau merugikan orang lain.',
					'Perkataan yang baik dapat mempererat persaudaraan dan menyelesaikan masalah. Sebaliknya, ucapan yang buruk dapat memicu pertengkaran, permusuhan, dan hilangnya kepercayaan.',
					'Bentuk perilaku yang harus dihindari antara lain:',
					'1. Ghibah: membicarakan keburukan seseorang yang benar-benar ada pada dirinya ketika ia tidak hadir dan tidak menyukainya.',
					'2. Fitnah: menyampaikan tuduhan atau informasi tidak benar yang merugikan seseorang.',
					'3. Namimah: mengadu domba dengan menyampaikan perkataan untuk merusak hubungan antarpihak.',
					'4. Berkata kasar: menggunakan ucapan yang menghina, merendahkan, atau menyakiti.',
					'5. Berdusta: menyampaikan sesuatu yang tidak sesuai dengan kenyataan.',
					'Sebelum berbicara, seorang muslim sebaiknya mempertimbangkan apakah perkataannya benar, bermanfaat, dan disampaikan dengan cara yang baik.'
				],
				examples: [
					{
						title: 'Berkomunikasi dengan sopan',
						description:
							'Menggunakan kata-kata yang santun ketika berbeda pendapat dengan teman atau guru.'
					},
					{
						title: 'Tidak ikut menyebarkan gosip',
						description:
							'Menghentikan pembicaraan yang merendahkan orang lain dan mengalihkan pembicaraan ke hal yang bermanfaat.'
					}
				],
				dalil: [
					{
						title: 'Menjaga perkataan dan informasi',
						reference: 'Q.S. Al-Isra [17]: 36',
						translation:
							'Janganlah engkau mengikuti sesuatu yang tidak engkau ketahui. Sesungguhnya pendengaran, penglihatan, dan hati nurani, semua itu akan diminta pertanggungjawabannya.',
						note:
							'Ayat ini mengajarkan tanggung jawab atas informasi yang diterima dan disampaikan.'
					},
					{
	                    title: 'Setiap perkataan dicatat',
	                    reference: 'Q.S. Qaf [50]: 18',
	                    arabic: 'مَا يَلْفِظُ مِنْ قَوْلٍ اِلَّا لَدَيْهِ رَقِيْبٌ عَتِيْدٌ',
	                    translation:
		                   'Tidak ada suatu kata yang diucapkannya melainkan ada di sisinya malaikat pengawas yang selalu siap mencatat.',
	                    note:
		                   'Ayat ini mengingatkan bahwa setiap perkataan manusia memiliki pertanggungjawaban.'
}
				]
			},
			{
				id: 'menutupi-aib',
				title: 'Menutupi Aib Orang Lain',
				content: [
					'Aib adalah kekurangan atau keadaan buruk seseorang yang tidak ingin diketahui orang lain. Menutupi aib berarti tidak sengaja membuka atau menyebarkan kekurangan pribadi orang lain untuk mempermalukannya.',
					'Islam mengajarkan umatnya untuk menjaga kehormatan sesama. Seseorang tidak seharusnya mencari-cari kesalahan orang lain, menyebarkannya, atau menjadikannya bahan ejekan.',
					'Menutupi aib bukan berarti membenarkan perbuatan salah atau menghalangi penegakan keadilan. Jika terdapat tindakan yang membahayakan, kekerasan, atau pelanggaran serius, masalah tersebut perlu disampaikan kepada pihak yang tepat agar dapat ditangani.',
					'Perbedaan pentingnya adalah antara menyebarkan aib untuk mempermalukan dan melaporkan masalah secara bertanggung jawab untuk melindungi orang yang terdampak.',
					'Sikap ini mengajarkan empati, menjaga kehormatan, serta menghindari kebiasaan menghakimi orang lain.'
				],
				examples: [
					{
						title: 'Tidak mempermalukan teman',
						description:
							'Tidak menyebarkan kesalahan pribadi teman ke grup kelas atau media sosial.'
					},
					{
						title: 'Melaporkan masalah dengan tepat',
						description:
							'Jika mengetahui tindakan kekerasan atau ancaman keselamatan, menyampaikan informasi kepada guru, orang tua, atau pihak berwenang yang dapat membantu.'
					}
				],
				dalil: [
					{
						title: 'Larangan mencari-cari keburukan',
						reference: 'Q.S. Al-Hujurat [49]: 12',
						translation:
							'Janganlah kamu mencari-cari kesalahan orang lain dan janganlah ada di antara kamu yang menggunjing sebagian yang lain.',
						note:
							'Ayat ini melarang tajassus dan ghibah serta mengajarkan penghormatan terhadap sesama.'
					}
				]
			},
			{
				id: 'ghibah-digital',
				title: 'Ghibah dan Etika Bermedia Digital',
				content: [
					'Ghibah tidak hanya terjadi dalam percakapan langsung. Perilaku tersebut juga dapat dilakukan melalui pesan pribadi, grup percakapan, komentar, unggahan, video, atau media sosial lainnya.',
					'Menyebarkan tangkapan layar percakapan pribadi untuk mempermalukan seseorang, membuat unggahan yang merendahkan, atau menyebarkan cerita buruk yang tidak diperlukan dapat melanggar etika dan merusak kehormatan orang lain.',
					'Informasi yang sudah tersebar di internet dapat disimpan, disalin, dan dibagikan kembali. Akibatnya, dampak perundungan atau penghinaan digital dapat berlangsung lama.',
					'Beberapa dampak ghibah digital adalah rusaknya hubungan pertemanan, munculnya konflik, terganggunya kesehatan psikologis korban, hilangnya kepercayaan, dan terbentuknya lingkungan digital yang tidak sehat.',
					'Etika bermedia digital meliputi memeriksa kebenaran informasi, menghormati privasi, meminta izin sebelum membagikan konten pribadi, tidak menghina orang lain, serta berani menghentikan penyebaran informasi yang merugikan.'
				],
				examples: [
					{
						title: 'Menghormati privasi',
						description:
							'Tidak mengunggah foto, pesan, atau informasi pribadi seseorang tanpa izin.'
					},
					{
						title: 'Menghentikan penyebaran gosip',
						description:
							'Tidak meneruskan pesan yang berisi penghinaan atau kabar pribadi yang tidak perlu diketahui orang lain.'
					}
				]
			},
			{
				id: 'cabang-iman',
				title: 'Hubungan Akhlak dengan Cabang-Cabang Iman',
				content: [
					'Iman tidak hanya berkaitan dengan keyakinan di dalam hati, tetapi juga tercermin melalui ucapan dan tindakan.',
					'Dalam hadis tentang cabang-cabang iman, dijelaskan bahwa iman memiliki banyak cabang. Cabang yang paling tinggi adalah mengucapkan kalimat la ilaha illallah, sedangkan cabang yang paling rendah adalah menyingkirkan gangguan dari jalan. Rasa malu juga disebut sebagai salah satu cabang iman.',
					'Menepati janji, bersyukur, menjaga lisan, dan menutupi aib orang lain merupakan contoh perilaku yang menunjukkan kualitas keimanan.',
					'Keimanan perlu dipelihara melalui keyakinan yang benar, ibadah, akhlak mulia, dan kepedulian terhadap sesama.'
				],
				examples: [
					{
						title: 'Iman melalui tindakan',
						description:
							'Menyingkirkan benda yang dapat membahayakan pengguna jalan merupakan contoh kepedulian yang termasuk perilaku beriman.'
					},
					{
						title: 'Iman melalui ucapan',
						description:
							'Berkata jujur dan menjaga kehormatan orang lain menunjukkan bahwa keimanan memengaruhi cara seseorang berkomunikasi.'
					}
				],
				dalil: [
					{
						title: 'Cabang-cabang iman',
						reference: 'H.R. Muslim, hadis 35',
						translation:
							'Iman memiliki lebih dari tujuh puluh atau enam puluh cabang. Cabang yang paling utama adalah ucapan la ilaha illallah, cabang yang paling rendah adalah menyingkirkan gangguan dari jalan, dan malu merupakan salah satu cabang iman.',
						note:
							'Nomor hadis dapat berbeda menurut edisi dan sistem penomoran kitab.'
					}
				]
			}
		]
	},
   	{
		id: 'bab-3',
		title: 'Menghindari Perkelahian Pelajar, Minuman Keras, dan Narkoba',
		subtitle: 'Menjaga keselamatan diri, akal, dan masa depan',
		summary:
			'Islam melarang tindakan yang merusak keselamatan, akal, dan kehidupan manusia. Perkelahian, minuman keras, serta penyalahgunaan narkoba dapat menimbulkan dampak serius bagi individu, keluarga, sekolah, dan masyarakat. Pencegahan membutuhkan kesadaran diri, dukungan lingkungan, dan penanganan yang tepat.',
		topics: [
			{
				id: 'perkelahian-pelajar',
				title: 'Perkelahian Pelajar dan Faktor Penyebabnya',
				content: [
					'Perkelahian pelajar adalah konflik antarpelajar atau antarkelompok pelajar yang berkembang menjadi tindakan kekerasan fisik. Perilaku ini dapat terjadi di lingkungan sekolah maupun di luar sekolah.',
					'Perkelahian dapat berawal dari kesalahpahaman, ejekan, persaingan antarkelompok, provokasi, tekanan teman sebaya, dendam, atau ketidakmampuan mengendalikan emosi.',
					'Faktor psikologis yang dapat meningkatkan risiko tindakan destruktif antara lain kesulitan mengelola kemarahan, kebutuhan untuk diakui, tekanan sosial, rasa tidak aman, dan kebiasaan menyelesaikan masalah dengan kekerasan.',
					'Faktor lingkungan juga berpengaruh, seperti lemahnya pengawasan, normalisasi kekerasan, konflik keluarga, dan pergaulan yang mendorong perilaku berisiko.',
					'Memahami penyebab perkelahian penting agar pencegahan tidak hanya berfokus pada hukuman, tetapi juga pada penyelesaian akar masalah.'
				],
				examples: [
					{
						title: 'Mengelola konflik',
						description:
							'Ketika terjadi perbedaan pendapat, pelajar memilih berdiskusi, meminta bantuan guru, atau menggunakan mediasi daripada melakukan kekerasan.'
					},
					{
						title: 'Tidak mengikuti provokasi',
						description:
							'Menolak ajakan teman untuk menyerang kelompok lain dan segera mencari bantuan orang dewasa yang bertanggung jawab.'
					}
				],
				dalil: [
					{
						title: 'Larangan menjatuhkan diri dalam kebinasaan',
						reference: 'Q.S. Al-Baqarah [2]: 195',
						translation:
							'Janganlah kamu menjatuhkan dirimu sendiri ke dalam kebinasaan dan berbuat baiklah. Sesungguhnya Allah menyukai orang-orang yang berbuat baik.',
						note:
							'Ayat ini mengajarkan pentingnya menjaga keselamatan dan menghindari tindakan yang membahayakan.'
					}
				]
			},
			{
				id: 'khamr',
				title: 'Pengertian dan Larangan Khamr',
				content: [
					'Khamr adalah segala sesuatu yang memabukkan dan menutupi atau mengganggu kesadaran serta akal. Larangan khamr dalam Islam tidak terbatas pada satu jenis minuman tertentu, tetapi mencakup segala hal yang memiliki sifat memabukkan.',
					'Minuman keras dapat mengganggu kemampuan seseorang dalam berpikir dan mengambil keputusan. Pengaruhnya dapat merusak hubungan keluarga, kehidupan sosial, kesehatan, dan keselamatan.',
					'Al-Qur’an menjelaskan bahwa khamr dan judi termasuk perbuatan keji dari perbuatan setan sehingga orang beriman diperintahkan untuk menjauhinya.',
					'Larangan ini bertujuan menjaga akal, jiwa, harta, kehormatan, dan ketertiban masyarakat.',
					'Pencegahan dilakukan melalui pendidikan, penguatan iman, lingkungan pergaulan yang sehat, serta dukungan keluarga dan sekolah.'
				],
				examples: [
					{
						title: 'Menolak minuman memabukkan',
						description:
							'Tidak menerima ajakan untuk mencoba minuman keras meskipun dilakukan oleh teman sebaya.'
					},
					{
						title: 'Membantu teman mencari pertolongan',
						description:
							'Mendorong teman yang mengalami masalah penggunaan alkohol untuk berbicara dengan keluarga dan tenaga profesional.'
					}
				],
				dalil: [
					{
						title: 'Larangan khamr dan judi',
						reference: 'Q.S. Al-Maidah [5]: 90',
						translation:
							'Wahai orang-orang yang beriman! Sesungguhnya minuman keras, berjudi, berkurban untuk berhala, dan mengundi nasib dengan anak panah adalah perbuatan keji dan termasuk perbuatan setan. Maka jauhilah perbuatan-perbuatan itu agar kamu beruntung.',
						note:
							'Ayat ini menjadi dasar larangan khamr dan perintah menjauhinya.'
					},
					{
						title: 'Dampak khamr dan judi',
						reference: 'Q.S. Al-Maidah [5]: 91',
						translation:
							'Setan bermaksud menimbulkan permusuhan dan kebencian di antara manusia melalui minuman keras dan judi serta menghalangi manusia dari mengingat Allah dan melaksanakan salat.',
						note:
							'Ayat ini menjelaskan sebagian dampak sosial dan spiritual dari khamr dan judi.'
					}
				]
			},
			{
				id: 'narkoba',
				title: 'Pengertian dan Dampak Penyalahgunaan Narkoba',
				content: [
					'Narkoba merupakan istilah yang digunakan untuk narkotika, psikotropika, dan bahan adiktif lainnya. Zat-zat tersebut memiliki pengaruh terhadap sistem saraf dan dapat memengaruhi kesadaran, suasana hati, perilaku, serta fungsi tubuh.',
					'Penggunaan zat tertentu dapat memiliki tujuan medis apabila diberikan sesuai aturan dan pengawasan tenaga kesehatan. Hal tersebut berbeda dengan penyalahgunaan, yaitu penggunaan tanpa hak, tanpa pengawasan yang tepat, atau tidak sesuai tujuan medis.',
					'Penyalahgunaan narkoba dapat menyebabkan gangguan kesehatan, ketergantungan, masalah pendidikan, konflik keluarga, kesulitan ekonomi, dan persoalan hukum.',
					'Dampaknya juga dapat meluas ke masyarakat, misalnya meningkatnya kerentanan terhadap kekerasan, gangguan keamanan, dan rusaknya produktivitas.',
					'Penyalahgunaan tidak boleh dipandang hanya sebagai masalah moral. Penanganannya perlu mempertimbangkan aspek kesehatan, psikologis, sosial, dan hukum.',
					'Orang yang mengalami masalah penggunaan zat perlu mendapatkan pertolongan, pendampingan, dan layanan rehabilitasi yang sesuai.'
				],
				examples: [
					{
						title: 'Memahami penggunaan medis',
						description:
							'Obat tertentu hanya boleh digunakan sesuai resep atau petunjuk tenaga kesehatan, bukan disalahgunakan untuk tujuan lain.'
					},
					{
						title: 'Mencari bantuan',
						description:
							'Jika seseorang mengalami masalah penggunaan zat, ia perlu didorong untuk mendapatkan bantuan tenaga kesehatan dan dukungan keluarga.'
					}
				]
			},
			{
				id: 'menjaga-akal',
				title: 'Hikmah Larangan Khamr dan Narkoba',
				content: [
					'Salah satu tujuan utama syariat Islam adalah menjaga akal atau hifz al-aql. Akal merupakan anugerah yang memungkinkan manusia berpikir, membedakan kebaikan dan keburukan, serta bertanggung jawab atas tindakannya.',
					'Khamr dan penyalahgunaan zat dapat mengganggu kemampuan berpikir serta pengendalian diri. Oleh karena itu, larangannya berkaitan dengan perlindungan terhadap akal dan keselamatan manusia.',
					'Hikmah larangan tersebut antara lain:',
					'1. Menjaga kemampuan berpikir dan mengambil keputusan.',
					'2. Melindungi keselamatan diri dan orang lain.',
					'3. Mengurangi risiko ketergantungan dan gangguan kesehatan.',
					'4. Menjaga keharmonisan keluarga dan hubungan sosial.',
					'5. Melindungi masa depan pendidikan dan pekerjaan.',
					'6. Mencegah kerugian ekonomi dan persoalan hukum.',
					'7. Membantu manusia tetap mampu menjalankan kewajiban agama dan tanggung jawab sosial.'
				],
				examples: [
					{
						title: 'Menjaga masa depan',
						description:
							'Memilih pergaulan yang sehat dan menolak tindakan yang dapat mengganggu pendidikan maupun keselamatan.'
					}
				]
			},
			{
				id: 'pencegahan-penanganan',
				title: 'Pencegahan, Sanksi, dan Rehabilitasi',
				content: [
					'Pencegahan adalah usaha yang dilakukan sebelum masalah terjadi atau berkembang. Dalam persoalan perkelahian dan penyalahgunaan zat, pencegahan dapat dilakukan melalui pendidikan, penguatan karakter, konseling, pengawasan yang wajar, dan penciptaan lingkungan yang aman.',
					'Penanganan represif merupakan tindakan setelah pelanggaran atau kejadian terjadi. Tujuannya dapat mencakup penghentian perilaku berbahaya, perlindungan korban, penegakan aturan, dan pertanggungjawaban sesuai ketentuan.',
					'Sanksi tidak seharusnya hanya bertujuan membalas. Penanganan yang baik juga mempertimbangkan pembinaan, pemulihan, perlindungan korban, serta pencegahan agar peristiwa tidak terulang.',
					'Untuk pelajar yang mengalami masalah penyalahgunaan narkoba, pendekatan yang tepat perlu memperhatikan usia, kondisi kesehatan, tingkat risiko, dan kebutuhan pendampingan.',
					'Rehabilitasi dapat mencakup layanan medis, psikologis, sosial, dan pendampingan keluarga. Tujuannya membantu pemulihan, mengurangi risiko kekambuhan, serta mendukung kembalinya seseorang ke lingkungan pendidikan dan masyarakat.',
					'Pemberian bantuan tidak berarti mengabaikan keselamatan atau aturan hukum. Penanganan harus dilakukan oleh pihak yang kompeten sesuai ketentuan yang berlaku.'
				],
				examples: [
					{
						title: 'Pencegahan di sekolah',
						description:
							'Sekolah mengadakan pendidikan karakter, konseling, kegiatan positif, serta saluran pelaporan yang aman bagi siswa.'
					},
					{
						title: 'Pendampingan pelajar',
						description:
							'Pelajar yang membutuhkan pertolongan diarahkan kepada tenaga kesehatan atau layanan rehabilitasi dengan dukungan keluarga dan sekolah.'
					}
				]
			},
			{
				id: 'peran-sekolah',
				title: 'Peran Sekolah dan Ketahanan Masyarakat',
				content: [
					'Sekolah memiliki peran strategis karena menjadi lingkungan tempat pelajar belajar, berinteraksi, dan membangun karakter.',
					'Upaya sekolah dapat dilakukan melalui pendidikan agama dan karakter, kegiatan ekstrakurikuler, konseling, pengawasan lingkungan yang aman, kerja sama dengan orang tua, serta mekanisme penanganan konflik.',
					'Sekolah juga perlu menyediakan ruang bagi siswa untuk menyampaikan masalah tanpa takut dipermalukan atau mengalami pembalasan.',
					'Peredaran gelap narkoba tidak hanya merugikan pengguna. Dampaknya dapat mengganggu kesehatan masyarakat, produktivitas generasi muda, keamanan lingkungan, dan kepercayaan terhadap lembaga sosial.',
					'Ketahanan bangsa dapat melemah apabila generasi muda kehilangan kesempatan pendidikan, kesehatan, dan produktivitas akibat penyalahgunaan zat serta jaringan peredarannya.',
					'Pencegahan karena itu membutuhkan kerja sama keluarga, sekolah, masyarakat, tenaga kesehatan, dan aparat yang berwenang.'
				],
				examples: [
					{
						title: 'Kegiatan positif siswa',
						description:
							'Mengikuti olahraga, seni, organisasi, dan kegiatan sosial untuk membangun pertemanan yang sehat.'
					},
					{
						title: 'Pelaporan yang bertanggung jawab',
						description:
							'Melaporkan situasi yang membahayakan kepada guru, orang tua, atau pihak berwenang tanpa menyebarkan tuduhan yang belum terbukti.'
					}
				]
			},
			{
				id: 'aktivitas-terkait-narkoba',
				title: 'Aktivitas yang Diperbolehkan dan Bertanggung Jawab',
				content: [
					'Tidak semua aktivitas yang berkaitan dengan zat atau obat-obatan terlarang merupakan penyalahgunaan. Penggunaan obat tertentu dapat diperbolehkan untuk tujuan medis apabila sesuai aturan dan berada dalam pengawasan tenaga kesehatan.',
					'Aktivitas yang bertanggung jawab antara lain memperoleh edukasi pencegahan, mengikuti penelitian atau pembelajaran yang sah dengan pengawasan, memberikan dukungan kepada orang yang sedang menjalani pemulihan, dan mengakses layanan kesehatan.',
					'Penggunaan obat harus mengikuti resep atau petunjuk tenaga kesehatan. Seseorang tidak boleh menggunakan obat milik orang lain, mengubah aturan pemakaian sendiri, atau menganggap obat sebagai sarana rekreasi.',
					'Penting untuk membedakan antara pengobatan yang sah, edukasi pencegahan, rehabilitasi, dan penyalahgunaan zat.'
				],
				examples: [
					{
						title: 'Mengikuti edukasi pencegahan',
						description:
							'Pelajar mengikuti penyuluhan kesehatan tentang bahaya penyalahgunaan zat dan cara mencari pertolongan.'
					},
					{
						title: 'Menggunakan obat sesuai petunjuk',
						description:
							'Pasien menggunakan obat yang diresepkan tenaga kesehatan sesuai aturan pemakaian.'
					}
				]
			},
			{
				id: 'hukuman-khamr',
				title: 'Ketentuan Hukuman bagi Peminum Khamr',
				content: [
					'Dalam fikih Islam, pembahasan hukuman bagi peminum khamr berkaitan dengan ketentuan hukum yang dijelaskan melalui hadis dan pembahasan para ulama.',
					'Riwayat hadis tentang hukuman khamr menyebutkan adanya tindakan hukuman bagi orang yang meminumnya. Dalam sejarah penerapannya, terdapat riwayat mengenai jumlah pukulan yang berbeda pada masa Rasulullah saw., Abu Bakar, dan Umar bin Khattab.',
					'Pembahasan hukuman khamr merupakan materi fikih dan sejarah hukum Islam. Penerapannya bukan kewenangan individu atau kelompok untuk melakukan tindakan sendiri.',
					'Pemahaman terhadap hadis harus memperhatikan sumber riwayat, konteks, penjelasan ulama, dan ketentuan hukum yang berlaku.',
					'Pelajaran utamanya adalah larangan khamr dan pentingnya menjaga akal serta keselamatan manusia.'
				],
				dalil: [
					{
						title: 'Riwayat tentang hukuman khamr',
						reference: 'Al-Mu’jam al-Kabir karya At-Tabarani, riwayat no. 16955–16958',
						translation:
							'Riwayat mengenai hukuman peminum khamr dibahas dalam literatur hadis dan fikih. Redaksi, jalur periwayatan, serta penilaian kualitasnya perlu diperiksa berdasarkan kitab dan sanad yang dirujuk.',
						note:
							'Nomor tersebut merupakan rujukan riwayat dalam Al-Mu’jam al-Kabir. Penilaian kualitas hadis tidak boleh disimpulkan hanya dari nomor riwayat; periksa takhrij dan penjelasan ulama. Pembahasan ini merupakan materi fikih dan sejarah, bukan petunjuk bagi individu untuk melakukan hukuman sendiri.'
					}
				]
			}
		]
	},
	{
		id: 'bab-4',
		title: 'Menebarkan Islam dengan Santun dan Damai Melalui Dakwah, Khutbah, dan Tablig',
		subtitle: 'Menyampaikan ajaran Islam dengan hikmah, keteladanan, dan kedamaian',
		summary:
			'Dakwah, khutbah, dan tablig merupakan sarana menyampaikan ajaran Islam. Ketiganya memiliki tujuan yang saling berkaitan, tetapi berbeda dalam cakupan, bentuk, dan ketentuan pelaksanaannya. Penyampaiannya harus dilakukan dengan santun, bijaksana, dan tidak memaksa.',
		topics: [
			{
				id: 'pengertian-dakwah',
				title: 'Pengertian, Tujuan, dan Fungsi Dakwah',
				content: [
					'Dakwah adalah kegiatan mengajak manusia kepada ajaran Allah Swt. dengan tujuan meningkatkan keimanan, memperbaiki akhlak, dan mengarahkan kehidupan kepada kebaikan.',
					'Dakwah tidak hanya dilakukan melalui ceramah. Dakwah juga dapat dilakukan melalui tulisan, pendidikan, keteladanan, pelayanan sosial, dan tindakan nyata yang mencerminkan nilai-nilai Islam.',
					'Tujuan dakwah antara lain:',
					'1. Mengajak manusia beriman dan bertakwa kepada Allah.',
					'2. Mengajarkan ajaran Islam dengan benar.',
					'3. Membina akhlak dan perilaku terpuji.',
					'4. Mengajak masyarakat melakukan kebaikan dan mencegah kemungkaran.',
					'5. Mewujudkan kehidupan yang damai, adil, dan saling menghormati.',
					'Dakwah yang baik memperhatikan keadaan orang yang diajak, menggunakan bahasa yang mudah dipahami, dan menghindari penghinaan maupun pemaksaan.'
				],
				examples: [
					{
						title: 'Dakwah melalui keteladanan',
						description:
							'Menunjukkan kejujuran, disiplin, dan kepedulian sehingga orang lain dapat melihat nilai Islam melalui perilaku.'
					},
					{
						title: 'Dakwah melalui pendidikan',
						description:
							'Menyampaikan pengetahuan agama melalui pembelajaran yang terarah dan mudah dipahami.'
					}
				],
				dalil: [
					{
						title: 'Metode menyampaikan dakwah',
						reference: 'Q.S. An-Nahl [16]: 125',
						translation:
							'Serulah manusia kepada jalan Tuhanmu dengan hikmah dan pengajaran yang baik, serta berdebatlah dengan mereka dengan cara yang lebih baik.',
						note:
							'Ayat ini menjadi dasar penting dalam memilih metode dakwah yang bijaksana.'
					}
				]
			},
			{
				id: 'metode-dakwah',
				title: 'Metode Dakwah: Hikmah, Mauizah Hasanah, dan Mujadalah',
				content: [
					'Islam mengajarkan bahwa dakwah harus dilakukan dengan metode yang sesuai keadaan orang yang menerima pesan.',
					'1. Hikmah adalah menyampaikan ajaran dengan kebijaksanaan, pemahaman yang tepat, dan mempertimbangkan keadaan serta kebutuhan penerima dakwah.',
					'2. Mauizah hasanah adalah memberikan nasihat dan pengajaran yang baik, lembut, menyentuh hati, serta disampaikan dengan bahasa yang santun.',
					'3. Mujadalah billati hiya ahsan adalah berdialog atau berdiskusi dengan cara yang paling baik, menggunakan alasan yang benar, sikap hormat, dan tidak merendahkan lawan bicara.',
					'Mauizah hasanah tidak sama dengan menakut-nakuti atau mempermalukan orang lain. Nasihat yang baik bertujuan membimbing, bukan menjatuhkan.',
					'Ketiga metode tersebut dapat digunakan sesuai konteks. Penyampai dakwah harus memahami persoalan dan tidak memaksakan satu cara untuk semua keadaan.'
				],
				examples: [
					{
						title: 'Hikmah',
						description:
							'Seorang pendidik memilih waktu, bahasa, dan cara penyampaian yang tepat ketika menjelaskan ajaran agama kepada siswa yang baru mempelajarinya.'
					},
					{
						title: 'Mauizah hasanah',
						description:
							'Memberikan nasihat kepada teman yang lalai beribadah dengan bahasa yang lembut dan tidak mempermalukannya.'
					},
					{
						title: 'Mujadalah billati hiya ahsan',
						description:
							'Berdiskusi mengenai perbedaan pendapat dengan menyampaikan alasan yang jelas dan tetap menghormati orang lain.'
					}
				],
				dalil: [
					{
						title: 'Dasar metode dakwah',
						reference: 'Q.S. An-Nahl [16]: 125',
						translation:
							'Serulah manusia kepada jalan Tuhanmu dengan hikmah dan pengajaran yang baik, serta berdebatlah dengan mereka dengan cara yang lebih baik.',
						note:
							'Tiga pendekatan yang dikenal dalam ayat ini adalah hikmah, mauizah hasanah, dan mujadalah dengan cara yang baik.'
					}
				]
			},
			{
				id: 'pengertian-khutbah',
				title: 'Pengertian dan Fungsi Khutbah',
				content: [
					'Khutbah adalah penyampaian pesan keagamaan yang memiliki ketentuan tertentu. Salah satu bentuk yang paling dikenal adalah khutbah Jumat yang dilaksanakan sebelum salat Jumat.',
					'Khutbah Jumat memiliki kedudukan penting dalam pelaksanaan ibadah Jumat. Isinya mengingatkan jamaah agar bertakwa, menjalankan perintah Allah, menjauhi larangan-Nya, dan memperbaiki kehidupan.',
					'Khutbah bukan sekadar pidato biasa karena pelaksanaannya memiliki syarat dan rukun yang harus diperhatikan.',
					'Fungsi khutbah antara lain memberikan nasihat keagamaan, menguatkan keimanan, menyampaikan pengetahuan, mengingatkan tanggung jawab sosial, dan membangun kesadaran umat.',
					'Khatib harus memperhatikan ketepatan isi, kesantunan bahasa, serta ketentuan fikih yang berlaku.'
				],
				examples: [
					{
						title: 'Khutbah Jumat',
						description:
							'Khatib menyampaikan nasihat tentang ketakwaan dan tanggung jawab sosial sebelum pelaksanaan salat Jumat.'
					}
				]
			},
			{
				id: 'rukun-khutbah',
				title: 'Rukun Khutbah Jumat',
				content: [
					'Dalam pembelajaran fikih yang umum digunakan di Indonesia, rukun khutbah Jumat menurut mazhab Syafii terdiri atas lima hal.',
					'1. Membaca hamdalah atau pujian kepada Allah pada kedua khutbah.',
					'2. Membaca salawat kepada Nabi Muhammad saw. pada kedua khutbah.',
					'3. Berwasiat atau mengajak jamaah untuk bertakwa kepada Allah pada kedua khutbah.',
					'4. Membaca ayat Al-Qur’an pada salah satu dari kedua khutbah.',
					'5. Mendoakan kaum muslimin dalam khutbah kedua.',
					'Rukun tersebut perlu dibedakan dari sunah khutbah, seperti menggunakan mimbar, menghadap jamaah, dan menyampaikan khutbah dengan suara yang dapat didengar.',
					'Terdapat perbedaan rincian ketentuan khutbah dalam pembahasan fikih antarmadzhab. Untuk materi sekolah, perhatikan acuan mazhab yang digunakan dalam buku dan pembelajaran guru.'
				],
				examples: [
					{
						title: 'Mengenali hamdalah dan salawat',
						description:
							'Ketika mempelajari struktur khutbah, siswa dapat membedakan pujian kepada Allah dari bacaan salawat kepada Nabi.'
					}
				]
			},
			{
				id: 'pengertian-tablig',
				title: 'Pengertian dan Ruang Lingkup Tablig',
				content: [
					'Tablig berarti menyampaikan ajaran atau pesan Islam kepada orang lain. Kegiatan ini berfokus pada penyampaian pesan agar diketahui dan dipahami oleh penerimanya.',
					'Orang yang menyampaikan tablig disebut mubalig. Seorang mubalig harus memiliki pengetahuan yang memadai, jujur, santun, dan mampu menyampaikan pesan secara jelas.',
					'Tablig dapat dilakukan melalui ceramah, pengajian, penyuluhan, tulisan, media digital, dan bentuk komunikasi lainnya.',
					'Tablig tidak terbatas pada satu kegiatan ibadah tertentu. Namun, penyampaiannya harus memperhatikan kebenaran materi, kondisi penerima, dan tujuan yang baik.'
				],
				examples: [
					{
						title: 'Penyampaian pesan keagamaan',
						description:
							'Seorang siswa menyampaikan hasil pembelajaran agama dalam kegiatan sekolah dengan bahasa yang jelas dan santun.'
					}
				]
			},
			{
				id: 'perbedaan-dakwah-khutbah-tablig',
				title: 'Perbedaan Dakwah, Khutbah, dan Tablig',
				content: [
					'Dakwah, khutbah, dan tablig sama-sama berkaitan dengan penyampaian ajaran Islam, tetapi memiliki ruang lingkup dan ketentuan yang berbeda.',
					'1. Dakwah: cakupannya paling luas. Tujuannya mengajak manusia kepada kebaikan dan ajaran Islam melalui berbagai cara, termasuk keteladanan dan tindakan nyata.',
					'2. Tablig: menekankan kegiatan menyampaikan pesan atau ajaran Islam agar diketahui dan dipahami orang lain.',
					'3. Khutbah: bentuk penyampaian pesan keagamaan yang memiliki ketentuan tertentu, misalnya khutbah Jumat yang terkait dengan pelaksanaan ibadah Jumat.',
					'Perbedaan tersebut dapat dilihat dari cakupan, metode, dan aturan pelaksanaannya. Dakwah dapat mencakup tablig, sedangkan khutbah merupakan bentuk penyampaian yang memiliki aturan khusus.',
					'Ketiganya sebaiknya saling mendukung untuk membentuk masyarakat yang beriman, berilmu, dan berakhlak.'
				],
				examples: [
					{
						title: 'Membedakan ketiganya',
						description:
							'Mengajak teman membiasakan kejujuran merupakan dakwah; menyampaikan penjelasan agama dalam pengajian merupakan tablig; sedangkan penyampaian pesan keagamaan sebelum salat Jumat merupakan khutbah.'
					}
				]
			},
			{
				id: 'mubaligh',
				title: 'Sifat dan Karakteristik Seorang Mubaligh',
				content: [
					'Mubaligh adalah orang yang menyampaikan ajaran Islam. Tugas tersebut membutuhkan tanggung jawab karena informasi keagamaan yang disampaikan dapat memengaruhi pemahaman dan tindakan orang lain.',
					'Karakteristik mubaligh yang baik antara lain:',
					'1. Memiliki pemahaman agama yang memadai.',
					'2. Jujur dan dapat dipercaya.',
					'3. Menjadi teladan dalam perilaku.',
					'4. Menggunakan bahasa yang santun dan mudah dipahami.',
					'5. Bersikap sabar dan tidak mudah merendahkan orang lain.',
					'6. Menghargai perbedaan dan memahami keadaan masyarakat.',
					'7. Menyampaikan informasi berdasarkan sumber yang dapat dipertanggungjawabkan.',
					'8. Tidak menggunakan dakwah untuk menyebarkan kebencian atau kepentingan yang merugikan masyarakat.'
				],
				examples: [
					{
						title: 'Menyampaikan informasi secara benar',
						description:
							'Mubaligh memeriksa sumber sebelum menyampaikan suatu hadis atau penjelasan agama.'
					},
					{
						title: 'Menjadi teladan',
						description:
							'Penyampai dakwah menerapkan nilai yang disampaikannya dalam perilaku sehari-hari.'
					}
				]
			},
			{
				id: 'dakwah-digital',
				title: 'Tantangan Dakwah pada Era Digital',
				content: [
					'Perkembangan teknologi membuat pesan dakwah dapat disampaikan melalui media sosial, situs web, video, podcast, dan berbagai platform digital.',
					'Media digital memberikan peluang untuk menjangkau masyarakat yang lebih luas dan menyampaikan pengetahuan dengan cara yang menarik.',
					'Namun, dakwah digital juga menghadapi tantangan, seperti informasi agama yang tidak terverifikasi, potongan video tanpa konteks, penyebaran ujaran kebencian, perdebatan tidak sehat, dan penyalahgunaan popularitas.',
					'Penyampai dakwah harus memperhatikan ketepatan sumber, konteks, bahasa, privasi, dan dampak konten yang dibuat.',
					'Pengguna media digital juga bertanggung jawab untuk memeriksa informasi sebelum membagikannya dan tidak menjadikan perbedaan pendapat sebagai alasan untuk menghina.'
				],
				examples: [
					{
						title: 'Memeriksa sumber konten',
						description:
							'Sebelum membagikan kutipan ayat atau hadis, seseorang memastikan teks dan rujukannya benar.'
					},
					{
						title: 'Menggunakan media sosial secara santun',
						description:
							'Menanggapi perbedaan pendapat dengan argumen yang baik tanpa melakukan penghinaan.'
					}
				]
			}
		]
	},
    	{
		id: 'bab-5',
		title: 'Meneladani Jejak Langkah Ulama Indonesia yang Mendunia',
		subtitle: 'Mengenal perjuangan, karya, dan kontribusi ulama Nusantara',
		summary:
			'Ulama Nusantara memiliki kontribusi besar dalam perkembangan ilmu pengetahuan Islam, pendidikan, dakwah, dan perjuangan masyarakat. Keteladanan mereka terlihat dari kesungguhan menuntut ilmu, keteguhan iman, keberanian menyampaikan kebenaran, serta kemampuan menyebarkan Islam dengan bijaksana.',
		topics: [
			{
				id: 'syekh-nawawi',
				title: 'Syekh Nawawi al-Bantani',
				content: [
					'Syekh Nawawi al-Bantani adalah ulama besar asal Banten yang dikenal luas dalam dunia keilmuan Islam. Beliau lahir di Tanara, Banten, pada tahun 1813 dan wafat di Makkah pada tahun 1897.',
					'Beliau menuntut ilmu sejak muda dan kemudian memperdalam pengetahuan agama di Makkah. Keilmuannya meliputi berbagai bidang, antara lain tafsir, fikih, akidah, tasawuf, dan bahasa Arab.',
					'Syekh Nawawi dikenal sebagai ulama produktif yang menghasilkan banyak karya. Beberapa karya yang terkenal antara lain Tafsir Marah Labid atau Tafsir al-Munir, Nihayatuz Zain, dan Nashaihul Ibad.',
					'Karya-karyanya dipelajari di berbagai lembaga pendidikan Islam, termasuk pesantren di Nusantara. Hal ini menunjukkan bahwa kontribusi beliau tidak terbatas pada daerah asalnya.',
					'Beliau menjadi contoh ulama yang mengembangkan ilmu pengetahuan, menjaga tradisi keilmuan, dan memberikan pengaruh luas melalui karya tulis.'
				],
				examples: [
					{
						title: 'Semangat menghasilkan karya',
						description:
							'Meneladani ketekunan beliau dengan belajar secara teratur, membaca sumber yang tepercaya, dan menghasilkan karya yang bermanfaat.'
					}
				]
			},
			{
				id: 'buya-hamka',
				title: 'Buya Hamka',
				content: [
					'Buya Hamka, yang memiliki nama lengkap Haji Abdul Malik Karim Amrullah, lahir di Maninjau, Sumatra Barat, pada 17 Februari 1908 dan wafat di Jakarta pada 24 Juli 1981.',
					'Beliau dikenal sebagai ulama, sastrawan, penulis, dan tokoh masyarakat. Hamka memiliki kontribusi dalam bidang pemikiran Islam, pendidikan, sastra, dan kehidupan sosial.',
					'Salah satu karya pentingnya adalah Tafsir Al-Azhar. Karya ini menunjukkan kemampuan beliau menjelaskan pesan Al-Qur’an dengan bahasa yang dekat dengan kehidupan masyarakat.',
					'Keteguhan Buya Hamka terlihat dari kesungguhannya mempertahankan prinsip, tetap berkarya dalam berbagai keadaan, serta menyampaikan pandangan dengan tanggung jawab.',
					'Beliau juga dikenal karena sikap memaafkan dan mengutamakan nilai kemanusiaan meskipun pernah mengalami tekanan dan perbedaan pandangan.',
					'Keteladanan Hamka mengajarkan pentingnya ilmu, integritas, kesabaran, dan kemampuan berdialog.'
				],
				examples: [
					{
						title: 'Teguh dalam prinsip',
						description:
							'Mempertahankan kejujuran dan prinsip yang benar meskipun menghadapi tekanan dari lingkungan.'
					},
					{
						title: 'Memaafkan dan menjaga persaudaraan',
						description:
							'Tidak menjadikan perbedaan sebagai alasan untuk menyimpan kebencian atau melakukan balas dendam.'
					}
				]
			},
			{
				id: 'kh-sholeh-darat',
				title: 'KH Sholeh Darat',
				content: [
					'KH Sholeh Darat, yang dikenal dengan nama Muhammad Sholeh bin Umar as-Samarani, merupakan ulama Jawa yang berperan dalam pengembangan pendidikan dan dakwah Islam.',
					'Beliau dikenal menggunakan bahasa Jawa dalam menjelaskan ajaran Islam agar masyarakat lebih mudah memahami kandungan kitab-kitab keagamaan.',
					'Karya yang terkenal antara lain Faid ar-Rahman, sebuah tafsir Al-Qur’an berbahasa Jawa dengan aksara Arab Pegon.',
					'Pendekatan dakwah KH Sholeh Darat menunjukkan bahwa penyampaian ajaran Islam perlu memperhatikan keadaan masyarakat, bahasa, dan tingkat pemahaman penerima.',
					'Dasar filosofis pendekatan dakwah beliau adalah bahwa ilmu agama perlu disampaikan secara bertahap dan dapat dipahami oleh masyarakat. Bahasa lokal menjadi sarana untuk mendekatkan pengetahuan Islam kepada kehidupan sehari-hari.',
					'Penggunaan bahasa Jawa dan aksara Pegon juga memiliki nilai pendidikan. Masyarakat yang belum menguasai bahasa Arab tetap dapat mempelajari kandungan ajaran Islam melalui bahasa yang mereka pahami.',
					'Beliau menunjukkan bahwa penggunaan budaya dan bahasa setempat dapat menjadi sarana pendidikan selama tidak bertentangan dengan prinsip ajaran Islam.'
				],
				examples: [
					{
						title: 'Menyesuaikan bahasa pembelajaran',
						description:
							'Menyampaikan materi yang sulit dengan bahasa yang lebih sederhana tanpa mengubah makna dasarnya.'
					},
					{
						title: 'Menghargai budaya lokal',
						description:
							'Menggunakan pendekatan yang sesuai dengan lingkungan masyarakat agar pesan pendidikan lebih mudah diterima.'
					}
				]
			},
			{
				id: 'kh-hasyim-asyari',
				title: 'KH Hasyim Asy’ari dan Resolusi Jihad',
				content: [
					'KH Hasyim Asy’ari adalah ulama besar yang dikenal sebagai pendiri Nahdlatul Ulama pada tahun 1926. Beliau berperan penting dalam pendidikan pesantren dan kehidupan keagamaan masyarakat.',
					'Pada masa perjuangan mempertahankan kemerdekaan Indonesia, muncul Resolusi Jihad yang berkaitan dengan seruan mempertahankan kemerdekaan dan melindungi tanah air.',
					'Resolusi Jihad pada 22 Oktober 1945 menjadi bagian penting dari sejarah perjuangan bangsa dan berkaitan dengan semangat perlawanan rakyat terhadap upaya penjajahan kembali.',
					'Nilai penting dari peristiwa tersebut adalah tanggung jawab terhadap bangsa, keberanian mempertahankan kemerdekaan, persatuan, dan kepedulian terhadap masa depan masyarakat.',
					'Relevansinya bagi pelajar masa kini bukanlah melakukan kekerasan, melainkan meneladani semangat tanggung jawab, disiplin, persatuan, cinta tanah air, dan kesungguhan belajar.',
					'Pelajar dapat mengisi kemerdekaan melalui pendidikan, prestasi, menjaga persatuan, menaati aturan, dan memberikan kontribusi positif kepada lingkungan.',
					'Resolusi Jihad juga mengingatkan bahwa ilmu dan tanggung jawab sosial dapat berjalan bersama. Pelajar dapat menerapkan semangat tersebut melalui pengabdian yang sesuai dengan peran dan zamannya.'
				],
				examples: [
					{
						title: 'Mengisi kemerdekaan melalui pendidikan',
						description:
							'Belajar dengan tekun, mengembangkan keterampilan, dan menggunakan pengetahuan untuk membantu masyarakat.'
					},
					{
						title: 'Menjaga persatuan',
						description:
							'Menghargai perbedaan suku, budaya, dan pendapat serta tidak mudah terprovokasi oleh konflik.'
					}
				]
			},
			{
				id: 'walisongo',
				title: 'Walisongo dan Karakteristik Dakwah Ulama Nusantara',
				content: [
					'Walisongo dikenal sebagai sembilan tokoh yang memiliki peran penting dalam penyebaran Islam di Pulau Jawa. Mereka menggunakan pendekatan dakwah yang beragam sesuai dengan keadaan masyarakat.',
					'Karakteristik dakwah Walisongo antara lain:',
					'1. Mengutamakan pendekatan yang santun dan bijaksana.',
					'2. Memanfaatkan pendidikan dan pesantren.',
					'3. Memperhatikan budaya lokal sebagai sarana komunikasi.',
					'4. Mengembangkan kegiatan sosial dan kemasyarakatan.',
					'5. Menyampaikan ajaran Islam secara bertahap.',
					'6. Menggunakan seni dan tradisi sebagai media dakwah dengan memperhatikan nilai-nilai agama.',
					'Pendekatan tersebut menunjukkan bahwa dakwah tidak harus dilakukan dengan cara yang kasar atau memaksa. Penyampaian yang baik mempertimbangkan keadaan masyarakat tanpa menghilangkan prinsip dasar ajaran Islam.',
					'Sejarah dakwah Nusantara juga menunjukkan adanya peran ulama dalam pendidikan, pembinaan masyarakat, dan pembentukan tradisi keagamaan.'
				],
				examples: [
					{
						title: 'Dakwah melalui pendidikan',
						description:
							'Membangun kegiatan belajar agama yang terbuka dan mudah diikuti masyarakat.'
					},
					{
						title: 'Dakwah melalui budaya',
						description:
							'Menggunakan media seni dan tradisi yang sesuai untuk menyampaikan pesan moral dan keagamaan.'
					}
				]
			},
			{
				id: 'syekh-yusuf',
				title: 'Syekh Yusuf al-Makassari',
				content: [
					'Syekh Yusuf al-Makassari adalah ulama dan tokoh perjuangan dari Sulawesi Selatan yang dikenal memiliki pengaruh keilmuan dan dakwah hingga ke luar Nusantara.',
					'Beliau lahir di Gowa pada tahun 1626 dan menuntut ilmu di berbagai pusat pembelajaran Islam. Perjalanan keilmuannya membawanya mengenal berbagai tradisi keagamaan dan jaringan ulama.',
					'Syekh Yusuf dikenal sebagai tokoh yang memiliki keteguhan iman, kedalaman ilmu, dan keberanian mempertahankan prinsip.',
					'Karena perjuangannya menentang penjajahan, beliau mengalami pengasingan oleh pemerintah kolonial. Pengasingan tersebut tidak menghilangkan semangat dakwah dan pengaruh keilmuannya.',
					'Beliau pernah diasingkan ke Ceylon atau Sri Lanka dan kemudian ke Cape of Good Hope atau Afrika Selatan.',
					'Keteguhan Syekh Yusuf terlihat dari kemampuannya mempertahankan keyakinan dan tetap memberikan pengaruh keagamaan meskipun berada jauh dari tanah kelahirannya.',
					'Keteladanan Syekh Yusuf menunjukkan bahwa keterbatasan tempat dan keadaan tidak harus menghentikan seseorang untuk belajar, berdakwah, dan memberikan manfaat.'
				],
				examples: [
					{
						title: 'Tetap belajar dalam keadaan sulit',
						description:
							'Tidak mudah menyerah ketika menghadapi keterbatasan fasilitas atau tantangan dalam pendidikan.'
					},
					{
						title: 'Mempertahankan prinsip',
						description:
							'Menolak ajakan melakukan tindakan yang bertentangan dengan nilai kebenaran meskipun mendapat tekanan.'
					}
				]
			},
			{
				id: 'sikap-kritis-ulama',
				title: 'Keteguhan Ulama dalam Meluruskan Penyimpangan',
				content: [
					'Ulama memiliki tanggung jawab menyampaikan ilmu dan mengingatkan masyarakat ketika terjadi kesalahan atau penyimpangan.',
					'Sikap kritis ulama tidak berarti mencari pertentangan. Mereka perlu memeriksa persoalan berdasarkan ilmu, dalil, pemahaman yang tepat, serta mempertimbangkan keadaan masyarakat.',
					'Ketika menemukan pendapat atau praktik yang keliru, ulama sebaiknya memberikan penjelasan dengan cara yang bijaksana dan tidak menyebarkan tuduhan tanpa dasar.',
					'Keteguhan dalam menyampaikan kebenaran perlu disertai kerendahan hati, kejujuran ilmiah, dan kesediaan berdialog.',
					'Perbedaan pendapat dalam masalah keagamaan perlu dipahami dengan baik. Tidak semua perbedaan merupakan penyimpangan, karena sebagian persoalan memang memiliki ruang ijtihad dan perbedaan penafsiran di kalangan ulama.'
				],
				examples: [
					{
						title: 'Memeriksa informasi agama',
						description:
							'Tidak langsung menyebarkan klaim keagamaan sebelum memeriksa dalil dan penjelasan ulama.'
					},
					{
						title: 'Meluruskan dengan santun',
						description:
							'Memberikan penjelasan kepada orang lain menggunakan alasan yang jelas dan bahasa yang menghormati.'
					}
				]
			},
			{
				id: 'nilai-keteladanan-ulama',
				title: 'Nilai Universal dari Perjuangan Ulama Nusantara',
				content: [
					'Perjuangan para ulama Nusantara memiliki nilai yang tetap relevan dalam kehidupan modern.',
					'Nilai-nilai tersebut antara lain:',
					'1. Cinta ilmu: terus belajar dan mengembangkan pengetahuan.',
					'2. Keteguhan iman: mempertahankan keyakinan dan prinsip yang benar.',
					'3. Integritas: menjaga kejujuran dan tanggung jawab.',
					'4. Kemandirian berpikir: memeriksa informasi dan tidak mudah mengikuti pendapat tanpa dasar.',
					'5. Kesantunan: menyampaikan kebenaran tanpa menghina orang lain.',
					'6. Cinta tanah air: menjaga persatuan dan memberikan kontribusi kepada bangsa.',
					'7. Kepedulian sosial: menggunakan ilmu untuk membantu masyarakat.',
					'8. Ketekunan: tidak mudah menyerah ketika menghadapi tantangan.',
					'Keteladanan tersebut dapat diterapkan oleh pelajar melalui kegiatan belajar, organisasi, kehidupan keluarga, dan pergaulan sehari-hari.'
				],
				examples: [
					{
						title: 'Menggunakan ilmu untuk masyarakat',
						description:
							'Mengembangkan keterampilan agar dapat membantu menyelesaikan masalah di lingkungan sekitar.'
					},
					{
						title: 'Menjaga persatuan',
						description:
							'Menghormati perbedaan dan bekerja sama demi kepentingan bersama.'
					}
				]
			}
		]
	}
];

/**
 * Kumpulan soal PAI.
 * Soal akan diisi setelah materi Bab 1–5 selesai ditinjau
 * dan dipetakan terhadap seluruh indikator ujian.
 */
export const paiQuiz: PAIQuizQuestion[] = [];