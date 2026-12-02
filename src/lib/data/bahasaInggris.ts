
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

export const bahasaInggrisMaterials: MaterialTopic[] = [
	{
		key: 'report-text',
		lessons: [
			{
				title: 'Pengertian Report Text',
				explanation: [
					'Report Text adalah jenis teks yang memberikan informasi faktual tentang suatu objek, makhluk hidup, tempat, fenomena, atau hal lain secara umum.',
					'Tujuan utamanya adalah menjelaskan sesuatu berdasarkan fakta, bukan menceritakan pengalaman pribadi atau membuat cerita khayalan.',
					'Report Text membahas suatu objek secara umum. Contohnya, teks tentang elephants membahas gajah sebagai jenis hewan secara keseluruhan, bukan hanya satu ekor gajah tertentu.',
					'Informasi dalam Report Text biasanya mencakup pengertian, klasifikasi, ciri-ciri, kebiasaan, fungsi, habitat, atau karakteristik objek yang dibahas.'
				],
				formulas: [
					'Social Function: To describe something in general based on facts.',
					'Artinya: Menjelaskan sesuatu secara umum berdasarkan fakta.'
				],
				example: {
					question: 'Apa tujuan utama dari Report Text?',
					steps: [
						'Perhatikan jenis informasi yang disampaikan dalam Report Text.',
						'Report Text memberikan fakta dan informasi tentang suatu objek secara umum.',
						'Teks ini tidak bertujuan menceritakan pengalaman pribadi atau menghibur melalui cerita khayalan.'
					],
					answer: 'Tujuan Report Text adalah memberikan informasi faktual dan menjelaskan suatu objek secara umum.'
				}
			},
			{
				title: 'Generic Structure Report Text',
				explanation: [
					'Generic Structure adalah susunan atau bagian-bagian utama yang membentuk sebuah teks.',
					'Report Text memiliki dua bagian utama, yaitu General Classification dan Description.',
					'General Classification merupakan bagian pembuka yang memperkenalkan objek dan mengelompokkannya secara umum. Bagian ini menjawab pertanyaan: Apa yang sedang dibahas?',
					'Description merupakan bagian yang menjelaskan objek secara lebih terperinci, misalnya ciri fisik, habitat, makanan, perilaku, fungsi, atau karakteristik lainnya.',
					'Urutan kedua bagian ini membantu pembaca memahami objek dari gambaran umum menuju informasi yang lebih khusus.'
				],
				formulas: [
					'1. General Classification = pengenalan dan klasifikasi umum objek.',
					'2. Description = penjelasan ciri, bagian, sifat, atau karakteristik objek.'
				],
				example: {
					question: 'Perhatikan kalimat berikut: "Elephants are the largest land mammals in the world. They have large ears, long trunks, and thick legs." Tentukan bagian General Classification dan Description.',
					steps: [
						'Kalimat pertama memperkenalkan gajah sebagai kelompok hewan mamalia darat terbesar.',
						'Kalimat tersebut memberikan gambaran umum tentang objek yang dibahas.',
						'Kalimat kedua menjelaskan ciri-ciri fisik gajah, yaitu telinga besar, belalai panjang, dan kaki yang kuat.',
						'Karena menjelaskan karakteristik objek, kalimat kedua termasuk Description.'
					],
					answer: 'General Classification: "Elephants are the largest land mammals in the world." Description: "They have large ears, long trunks, and thick legs."'
				}
			},
			{
				title: 'Language Features Report Text',
				explanation: [
					'Language Features adalah ciri kebahasaan yang biasanya digunakan dalam suatu jenis teks.',
					'Report Text umumnya menggunakan Simple Present Tense karena informasi yang disampaikan berupa fakta umum atau keadaan yang berlaku secara umum.',
					'Report Text sering menggunakan general nouns, yaitu kata benda yang menunjukkan kelompok atau jenis objek secara umum, seperti cats, birds, computers, dan volcanoes.',
					'Relational verbs digunakan untuk menjelaskan identitas atau karakteristik objek, misalnya is, are, has, dan have.',
					'Technical terms atau istilah khusus digunakan sesuai topik pembahasan. Contohnya habitat, species, mammal, photosynthesis, dan temperature.',
					'Kalimat dalam Report Text biasanya bersifat objektif dan tidak terlalu banyak menggunakan pendapat pribadi penulis.'
				],
				formulas: [
					'Simple Present: Subject + V1(s/es) + Object/Complement.',
					'To be: Subject + am/is/are + Complement.',
					'Relational verbs: is, are, has, have.',
					'Contoh: Tigers live in forests.',
					'Contoh: A computer is an electronic device.'
				],
				example: {
					question: 'Mengapa kalimat "Birds have feathers and wings" menggunakan kata have?',
					steps: [
						'Subjek dalam kalimat tersebut adalah Birds.',
						'Birds merupakan subjek jamak atau plural.',
						'Dalam Simple Present Tense, subjek jamak menggunakan have, bukan has.',
						'Kata have menjelaskan karakteristik umum yang dimiliki burung.'
					],
					answer: 'Karena Birds merupakan subjek jamak, kata kerja yang tepat adalah have. Kalimat tersebut berarti burung memiliki bulu dan sayap.'
				}
			},
			{
				title: 'Memahami Isi dan Informasi Report Text',
				explanation: [
					'Reading Comprehension adalah kemampuan memahami informasi yang terdapat dalam sebuah teks.',
					'Main Idea atau gagasan utama adalah inti pembahasan dalam paragraf. Biasanya dapat ditemukan melalui kalimat utama, tetapi terkadang perlu disimpulkan dari seluruh isi paragraf.',
					'Supporting Details adalah informasi pendukung yang menjelaskan atau memperkuat gagasan utama, misalnya contoh, ciri-ciri, fakta, dan penjelasan tambahan.',
					'Explicit Information adalah informasi yang tertulis secara langsung dalam teks. Jawabannya dapat ditemukan dengan membaca bagian yang relevan.',
					'Implicit Information adalah informasi yang tidak dinyatakan secara langsung. Pembaca perlu menggabungkan beberapa petunjuk dalam teks untuk menarik kesimpulan.',
					'Reference Words adalah kata yang merujuk pada kata atau objek lain dalam teks. Contohnya it, they, them, its, dan their.',
					'Synonym adalah kata yang memiliki arti sama atau hampir sama dengan kata lain. Untuk menentukan sinonim, perhatikan konteks kalimat, bukan hanya arti kata secara terpisah.'
				],
				formulas: [
					'Main Idea = inti pembahasan paragraf.',
					'Supporting Details = fakta atau penjelasan pendukung.',
					'Explicit Information = informasi tertulis secara langsung.',
					'Implicit Information = informasi yang disimpulkan dari petunjuk teks.',
					'Reference Words = kata yang merujuk pada objek atau kata lain.'
				],
				example: {
					question: 'Read the text: "Dolphins are intelligent marine mammals. They live in groups and communicate using sounds. These animals can also learn different behaviors." What does the word "They" refer to?',
					steps: [
						'Cari kata They dalam kalimat kedua.',
						'Perhatikan kalimat sebelumnya yang membahas Dolphins.',
						'Kata They digunakan untuk menggantikan kata benda jamak agar tidak mengulang kata yang sama.',
						'Jadi, They merujuk pada dolphins.'
					],
					answer: 'They refers to dolphins (kata They merujuk pada lumba-lumba).'
				}
			},
			{
				title: 'Membedakan Report Text dan Descriptive Text',
				explanation: [
					'Report Text dan Descriptive Text sama-sama memberikan gambaran tentang suatu objek, tetapi keduanya memiliki fokus pembahasan yang berbeda.',
					'Report Text membahas objek secara umum berdasarkan fakta dan klasifikasi. Contohnya adalah penjelasan tentang cats sebagai jenis hewan.',
					'Descriptive Text membahas objek tertentu secara lebih khusus dan terperinci. Contohnya adalah deskripsi tentang my cat bernama Milo.',
					'Perhatikan apakah teks membicarakan suatu kelompok secara umum atau satu objek tertentu. Hal tersebut dapat membantu menentukan jenis teksnya.',
					'Jangan hanya melihat judul teks. Perhatikan isi, tujuan, dan cara objek dijelaskan.'
				],
				formulas: [
					'Report Text = general classification + general description.',
					'Descriptive Text = identification + description of a specific object.'
				],
				example: {
					question: 'Sebuah teks membahas pengertian, habitat, makanan, dan kebiasaan harimau secara umum. Termasuk jenis teks apakah teks tersebut?',
					steps: [
						'Teks membahas harimau sebagai salah satu jenis hewan.',
						'Informasinya menjelaskan fakta umum tentang habitat, makanan, dan kebiasaan harimau.',
						'Teks tidak berfokus pada satu harimau tertentu.'
					],
					answer: 'Report Text, karena membahas suatu jenis hewan secara umum berdasarkan fakta.'
				}
			}
		]
	},
	{
		key: 'explanation-text',
		lessons: [
			{
				title: 'Pengertian Explanation Text',
				explanation: [
					'Explanation Text adalah teks yang menjelaskan bagaimana atau mengapa suatu fenomena dapat terjadi.',
					'Teks ini membantu pembaca memahami proses terjadinya sesuatu, baik fenomena alam, sosial, maupun ilmiah.',
					'Explanation Text biasanya menjelaskan hubungan sebab dan akibat atau tahapan suatu proses secara berurutan.',
					'Contoh topiknya antara lain proses terjadinya hujan, terbentuknya pelangi, terjadinya gempa bumi, proses fotosintesis, dan perubahan siang menjadi malam.',
					'Fokus utama Explanation Text bukan sekadar menyebutkan fakta tentang suatu objek, tetapi menerangkan proses atau alasan di balik suatu kejadian.'
				],
				formulas: [
					'Social Function: To explain how or why something happens.',
					'Artinya: Menjelaskan bagaimana atau mengapa sesuatu terjadi.'
				],
				example: {
					question: 'Sebuah teks menjelaskan proses terbentuknya hujan dari penguapan air hingga turunnya air ke bumi. Apa tujuan teks tersebut?',
					steps: [
						'Perhatikan bahwa teks membahas sebuah proses alam.',
						'Teks menjelaskan tahapan yang menyebabkan hujan terjadi.',
						'Penjelasan mengenai bagaimana suatu fenomena terjadi merupakan ciri Explanation Text.'
					],
					answer: 'Tujuannya adalah menjelaskan bagaimana proses hujan terjadi.'
				}
			},
			{
				title: 'Generic Structure Explanation Text',
				explanation: [
					'Explanation Text umumnya memiliki dua bagian utama, yaitu General Statement dan Sequenced Explanation.',
					'General Statement adalah bagian pembuka yang memperkenalkan fenomena atau kejadian yang akan dijelaskan.',
					'Sequenced Explanation adalah bagian yang menerangkan proses atau penyebab fenomena secara bertahap dan berurutan.',
					'Beberapa Explanation Text juga memiliki Closing atau penutup. Bagian ini berisi kesimpulan singkat atau pernyataan akhir tentang fenomena yang dibahas.',
					'Urutan penjelasan sangat penting karena proses yang dijelaskan biasanya memiliki hubungan antara satu tahap dengan tahap berikutnya.'
				],
				formulas: [
					'1. General Statement = pengenalan fenomena.',
					'2. Sequenced Explanation = tahapan proses atau hubungan sebab-akibat.',
					'3. Closing (optional) = penutup atau kesimpulan.'
				],
				example: {
					question: 'Perhatikan kalimat berikut: "Rain is a natural phenomenon that occurs as part of the water cycle." Kalimat tersebut termasuk bagian apa?',
					steps: [
						'Kalimat memperkenalkan hujan sebagai fenomena alam.',
						'Belum ada penjelasan tahapan proses terjadinya hujan.',
						'Bagian yang memperkenalkan fenomena disebut General Statement.'
					],
					answer: 'General Statement, karena kalimat tersebut memperkenalkan fenomena yang akan dijelaskan.'
				}
			},
			{
				title: 'Language Features Explanation Text',
				explanation: [
					'Explanation Text umumnya menggunakan Simple Present Tense karena menjelaskan proses atau fenomena yang berlaku secara umum.',
					'Passive Voice sering digunakan ketika fokus kalimat terletak pada proses atau objek yang mengalami suatu tindakan, bukan pada pelakunya.',
					'Connectives atau kata penghubung digunakan untuk mengurutkan proses dan menjelaskan hubungan sebab-akibat.',
					'Contoh sequence connectives adalah first, next, then, after that, dan finally.',
					'Contoh cause-and-effect connectives adalah because, because of, therefore, as a result, dan consequently.',
					'Action verbs digunakan untuk menjelaskan tindakan atau proses, misalnya evaporates, rises, cools, forms, dan flows.',
					'Penggunaan kata-kata tersebut membantu penulis menyampaikan proses secara jelas dan runtut.'
				],
				formulas: [
					'Simple Present: Subject + V1(s/es) + Object.',
					'Passive Voice: Subject + am/is/are + V3.',
					'Sequence: First, Next, Then, After that, Finally.',
					'Cause and Effect: Because, Therefore, As a result.',
					'Contoh: Water evaporates because of heat from the sun.'
				],
				example: {
					question: 'Mengapa kalimat "Water is heated by the sun" menggunakan bentuk Passive Voice?',
					steps: [
						'Subjek kalimat adalah Water.',
						'Water merupakan sesuatu yang menerima tindakan pemanasan.',
						'Kata is menunjukkan bentuk to be untuk Simple Present.',
						'Heated merupakan Verb 3 dari kata heat.',
						'Pola is + V3 menunjukkan bentuk Passive Voice.'
					],
					answer: 'Karena air menerima tindakan pemanasan. Kalimat tersebut berarti air dipanaskan oleh matahari.'
				}
			},
			{
				title: 'Cause and Effect dalam Explanation Text',
				explanation: [
					'Cause and Effect berarti hubungan sebab dan akibat. Cause adalah penyebab suatu kejadian, sedangkan Effect adalah akibat yang ditimbulkan.',
					'Dalam Explanation Text, hubungan sebab-akibat digunakan untuk menjelaskan mengapa suatu fenomena terjadi.',
					'Kata because dan because of digunakan untuk menyatakan penyebab.',
					'Because biasanya diikuti subject dan verb atau sebuah klausa, sedangkan because of diikuti kata benda atau frasa benda.',
					'Therefore dan as a result digunakan untuk menunjukkan akibat atau hasil dari suatu kejadian.',
					'Untuk memahami hubungan sebab-akibat, tanyakan dua hal: Apa yang menyebabkan kejadian tersebut? Apa akibat yang muncul?'
				],
				formulas: [
					'Because + Subject + Verb.',
					'Because of + Noun / Noun Phrase.',
					'Cause + Therefore / As a result + Effect.',
					'Contoh: The road is wet because it rains.',
					'Contoh: The road is wet because of the rain.'
				],
				example: {
					question: 'Lengkapi kalimat berikut dengan pilihan yang tepat: "Plants need sunlight _____ they use it for photosynthesis."',
					steps: [
						'Kalimat pertama menyatakan bahwa tumbuhan membutuhkan sinar matahari.',
						'Bagian berikutnya menjelaskan alasan tumbuhan membutuhkannya.',
						'Bagian setelah titik kosong memiliki subject they dan verb use.',
						'Karena diikuti klausa atau subject + verb, kata penghubung yang tepat adalah because.'
					],
					answer: 'Plants need sunlight because they use it for photosynthesis.'
				}
			},
			{
				title: 'Memahami Informasi Explanation Text',
				explanation: [
					'Untuk memahami Explanation Text, perhatikan fenomena yang dibahas, penyebabnya, dan urutan prosesnya.',
					'Main Idea menunjukkan inti pembahasan, sedangkan supporting details menjelaskan tahapan atau fakta pendukung.',
					'Jika soal menanyakan cause, carilah alasan atau faktor yang menyebabkan kejadian.',
					'Jika soal menanyakan effect, carilah hasil atau dampak dari penyebab tersebut.',
					'Jika soal menanyakan sequence, perhatikan kata penghubung waktu seperti first, next, then, dan finally.',
					'Informasi yang tidak tertulis secara langsung dapat disimpulkan dengan menggabungkan beberapa informasi yang saling berkaitan dalam teks.'
				],
				formulas: [
					'Cause = penyebab.',
					'Effect = akibat.',
					'Sequence = urutan proses.',
					'Main Idea = inti pembahasan.',
					'Supporting Details = informasi pendukung.'
				],
				example: {
					question: 'Read the sentence: "When warm air rises, it cools and forms tiny water droplets." What happens when warm air rises?',
					steps: [
						'Cari informasi setelah bagian "When warm air rises".',
						'Kalimat menjelaskan bahwa udara tersebut mengalami pendinginan.',
						'Setelah itu, terbentuk titik-titik air kecil.'
					],
					answer: 'The air cools and forms tiny water droplets (udara mendingin dan membentuk titik-titik air kecil).'
				}
			}
		]
	},
	{
		key: 'asking-giving-opinion',
		lessons: [
			{
				title: 'Pengertian Asking for and Giving Opinion',
				explanation: [
					'Asking for and Giving Opinion adalah ungkapan yang digunakan untuk meminta dan memberikan pendapat dalam percakapan.',
					'Asking for Opinion berarti meminta pendapat orang lain mengenai suatu hal.',
					'Giving Opinion berarti menyampaikan pandangan, pemikiran, atau penilaian terhadap suatu hal.',
					'Materi ini sering digunakan dalam percakapan sehari-hari, diskusi kelas, rapat, dan kegiatan bertukar pikiran.',
					'Ketika memberikan pendapat, sebaiknya gunakan alasan yang jelas agar lawan bicara memahami dasar pemikiran kita.',
					'Pendapat merupakan pandangan seseorang, sehingga tidak selalu menjadi fakta yang berlaku untuk semua orang.'
				],
				formulas: [
					'Asking for Opinion = meminta pendapat.',
					'Giving Opinion = memberikan pendapat.',
					'Agreeing = menyatakan persetujuan.',
					'Disagreeing = menyatakan ketidaksetujuan.'
				],
				example: {
					question: 'Apa perbedaan Asking for Opinion dan Giving Opinion?',
					steps: [
						'Asking for Opinion digunakan ketika seseorang ingin mengetahui pandangan orang lain.',
						'Giving Opinion digunakan ketika seseorang menyampaikan pandangannya sendiri.',
						'Perhatikan fungsi kalimat: bertanya atau menyampaikan pendapat.'
					],
					answer: 'Asking for Opinion berarti meminta pendapat, sedangkan Giving Opinion berarti memberikan pendapat.'
				}
			},
			{
				title: 'Expressions of Asking for Opinion',
				explanation: [
					'Asking for Opinion memiliki beberapa ungkapan yang dapat digunakan untuk meminta pendapat secara sopan maupun santai.',
					'What do you think about ...? digunakan untuk menanyakan pendapat seseorang tentang suatu hal.',
					'What is your opinion about ...? merupakan bentuk yang lebih langsung untuk menanyakan pendapat.',
					'How do you feel about ...? digunakan untuk menanyakan pandangan atau perasaan seseorang terhadap suatu hal.',
					'Do you think ...? digunakan untuk menanyakan apakah seseorang memiliki pandangan tertentu terhadap suatu pernyataan atau keadaan.',
					'What are your thoughts on ...? juga dapat digunakan untuk meminta pemikiran atau pandangan seseorang.',
					'Perhatikan kata yang mengikuti ungkapan tersebut. What do you think about biasanya diikuti kata benda atau bentuk verb-ing.'
				],
				formulas: [
					'What do you think about + Noun / Verb-ing?',
					'What is your opinion about + Noun?',
					'How do you feel about + Noun?',
					'Do you think + Subject + Verb?',
					'What are your thoughts on + Noun?',
					'Contoh: What do you think about learning English?'
				],
				example: {
					question: 'Pilih ungkapan yang tepat untuk meminta pendapat teman tentang penggunaan teknologi dalam pembelajaran.',
					steps: [
						'Tujuan kalimat adalah meminta pendapat teman.',
						'Ungkapan yang tepat dapat diawali dengan What do you think about.',
						'Topik yang ditanyakan adalah technology in learning.',
						'Gabungkan ungkapan dan topik menjadi sebuah pertanyaan.'
					],
					answer: '"What do you think about technology in learning?" Artinya: "Apa pendapatmu tentang teknologi dalam pembelajaran?"'
				}
			},
			{
				title: 'Expressions of Giving Opinion',
				explanation: [
					'Giving Opinion digunakan ketika seseorang ingin menyampaikan pendapat atau pandangannya.',
					'I think ... berarti saya berpikir atau saya berpendapat. Ungkapan ini umum digunakan dalam percakapan.',
					'In my opinion ... berarti menurut pendapat saya. Ungkapan ini dapat digunakan dalam diskusi maupun percakapan.',
					'From my point of view ... berarti dari sudut pandang saya.',
					'I believe ... berarti saya percaya atau saya berpendapat bahwa sesuatu benar.',
					'As far as I am concerned ... dapat digunakan untuk menyampaikan pandangan pribadi.',
					'Setelah ungkapan tersebut, biasanya dilanjutkan dengan alasan, penjelasan, atau contoh untuk memperkuat pendapat.'
				],
				formulas: [
					'I think + Subject + Verb.',
					'In my opinion + Subject + Verb.',
					'From my point of view + Subject + Verb.',
					'I believe + Subject + Verb.',
					'Contoh: I think English is important.',
					'Contoh: In my opinion, students should read more books.'
				],
				example: {
					question: 'Buatlah kalimat Giving Opinion tentang pentingnya belajar Bahasa Inggris.',
					steps: [
						'Tentukan pendapat yang ingin disampaikan.',
						'Gunakan ungkapan I think untuk memulai pendapat.',
						'Tambahkan alasan atau pernyataan yang ingin disampaikan.',
						'Gunakan kalimat yang jelas dan sesuai dengan topik.'
					],
					answer: '"I think learning English is important because it helps us communicate with people around the world." Artinya: "Menurut saya, belajar Bahasa Inggris itu penting karena membantu kita berkomunikasi dengan orang-orang di seluruh dunia."'
				}
			},
			{
				title: 'Agreeing and Disagreeing with Opinions',
				explanation: [
					'Agreeing berarti menyatakan setuju terhadap pendapat seseorang.',
					'Disagreeing berarti menyatakan tidak setuju terhadap pendapat seseorang.',
					'Untuk menyatakan persetujuan, kita dapat menggunakan I agree, You are right, Exactly, atau That is a good point.',
					'Untuk menyatakan ketidaksetujuan, kita dapat menggunakan I disagree, I do not think so, atau I have a different opinion.',
					'Dalam percakapan yang sopan, ketidaksetujuan sebaiknya disampaikan dengan bahasa yang menghargai lawan bicara.',
					'Contohnya, I understand your point, but I have a different opinion. Kalimat ini menunjukkan bahwa kita memahami pendapat orang lain, tetapi memiliki pandangan berbeda.',
					'Pendapat yang berbeda tidak selalu berarti salah. Setiap orang dapat memiliki alasan dan sudut pandang yang berbeda.'
				],
				formulas: [
					'Agreeing: I agree with you.',
					'Agreeing: That is a good point.',
					'Agreeing: You are absolutely right.',
					'Disagreeing: I respectfully disagree.',
					'Disagreeing: I have a different opinion.',
					'Disagreeing: I understand your point, but ...'
				],
				example: {
					question: 'A: "I think students should read books every day." B: "I agree with you because reading improves our knowledge." Apa yang ditunjukkan oleh jawaban B?',
					steps: [
						'Perhatikan ungkapan I agree with you.',
						'Ungkapan tersebut menunjukkan bahwa B menyetujui pendapat A.',
						'B juga memberikan alasan dengan kalimat because reading improves our knowledge.'
					],
					answer: 'B menunjukkan Agreeing atau persetujuan, disertai alasan bahwa membaca dapat meningkatkan pengetahuan.'
				}
			},
			{
				title: 'Memberikan Alasan dan Merespons Pendapat',
				explanation: [
				'Dalam diskusi, pendapat akan lebih mudah dipahami jika disertai alasan yang mendukung.',
					'Because digunakan untuk menjelaskan alasan dan biasanya diikuti subject serta verb.',
					'For example digunakan untuk memberikan contoh yang memperjelas pendapat.',
					'Besides dan moreover digunakan untuk menambahkan informasi atau alasan lain.',
					'However digunakan untuk menunjukkan pertentangan antara dua gagasan.',
					'When responding to an opinion, perhatikan isi pendapat lawan bicara sebelum menyatakan setuju atau tidak setuju.',
					'Respons yang baik tidak hanya menyampaikan setuju atau tidak setuju, tetapi juga memberikan alasan yang relevan.'
				],
				formulas: [
					'Opinion + because + Reason.',
					'Opinion + for example + Example.',
					'Moreover / Besides = menambahkan informasi.',
					'However = menunjukkan pertentangan.',
					'Contoh: I agree because exercise is good for our health.'
				],
				example: {
					question: 'Lengkapi respons berikut: "I agree with your opinion _____ learning English gives us more opportunities."',
					steps: [
						'Kalimat menunjukkan persetujuan terhadap pendapat seseorang.',
						'Bagian setelah titik kosong menjelaskan alasan persetujuan.',
						'Bagian tersebut memiliki subject learning English dan verb gives.',
						'Kata penghubung yang digunakan untuk memperkenalkan alasan adalah because.'
					],
					answer: '"I agree with your opinion because learning English gives us more opportunities."'
				}
			}
		]
	},
	{
		key: 'passive-voice',
		lessons: [
			{
				title: 'Pengertian Active Voice dan Passive Voice',
				explanation: [
					'Voice dalam tata bahasa Inggris menunjukkan hubungan antara subjek dan tindakan dalam sebuah kalimat.',
					'Active Voice adalah kalimat yang subjeknya melakukan suatu tindakan.',
					'Passive Voice adalah kalimat yang subjeknya menerima atau mengalami suatu tindakan.',
					'Perbedaan utamanya terletak pada fokus kalimat. Active Voice berfokus pada pelaku tindakan, sedangkan Passive Voice berfokus pada objek yang menerima tindakan.',
					'Passive Voice sering digunakan ketika pelaku tidak diketahui, tidak penting, atau tidak perlu disebutkan.',
					'Kalimat Passive Voice biasanya menggunakan to be yang diikuti Verb 3 atau past participle.'
				],
				formulas: [
					'Active Voice: Subject + Verb + Object.',
					'Passive Voice: Object + be + Verb 3 (+ by + Subject).',
					'Contoh Active: The teacher explains the lesson.',
					'Contoh Passive: The lesson is explained by the teacher.'
				],
				example: {
					question: 'Apa perbedaan kedua kalimat berikut? (1) The chef cooks the food. (2) The food is cooked by the chef.',
					steps: [
						'Pada kalimat pertama, The chef menjadi subjek yang melakukan tindakan memasak.',
						'Kalimat pertama menggunakan Active Voice.',
						'Pada kalimat kedua, The food menjadi subjek yang menerima tindakan memasak.',
						'Kalimat kedua menggunakan Passive Voice karena memakai is + cooked.'
					],
					answer: 'Kalimat pertama adalah Active Voice, sedangkan kalimat kedua adalah Passive Voice. Keduanya memiliki arti dasar yang sama, tetapi fokus kalimatnya berbeda.'
				}
			},
			{
				title: 'Mengenal Verb 1, Verb 2, dan Verb 3',
				explanation: [
					'Sebelum mempelajari Passive Voice, penting untuk memahami bentuk-bentuk kata kerja dalam Bahasa Inggris.',
					'Verb 1 adalah bentuk dasar kata kerja yang digunakan dalam Simple Present Tense dan beberapa bentuk lainnya.',
					'Verb 2 adalah bentuk lampau yang digunakan dalam Simple Past Tense.',
					'Verb 3 disebut past participle. Bentuk ini digunakan dalam Perfect Tense dan Passive Voice.',
					'Regular verbs adalah kata kerja yang umumnya membentuk Verb 2 dan Verb 3 dengan menambahkan -ed atau -d.',
					'Irregular verbs adalah kata kerja yang bentuk Verb 2 dan Verb 3-nya mengalami perubahan yang tidak mengikuti pola -ed secara teratur.',
					'Karena Passive Voice menggunakan Verb 3, kita perlu mengenali bentuk ketiga dari kata kerja yang digunakan.'
				],
				formulas: [
					'Regular Verb: V1 + -ed/-d = V2 dan V3.',
					'Contoh: clean - cleaned - cleaned.',
					'Contoh: play - played - played.',
					'Irregular Verb: V1 - V2 - V3.',
					'Contoh: write - wrote - written.',
					'Contoh: eat - ate - eaten.',
					'Contoh: build - built - built.',
					'Contoh: make - made - made.'
				],
				example: {
					question: 'Tentukan bentuk Verb 3 dari kata kerja write, eat, dan clean.',
					steps: [
						'Write merupakan irregular verb dengan bentuk write - wrote - written.',
						'Eat merupakan irregular verb dengan bentuk eat - ate - eaten.',
						'Clean merupakan regular verb dengan bentuk clean - cleaned - cleaned.',
						'Ambil bentuk ketiga dari setiap kata kerja.'
					],
					answer: 'Verb 3 dari write adalah written, eat adalah eaten, dan clean adalah cleaned.'
				}
			},
			{
				title: 'Pola Dasar Passive Voice',
				explanation: [
				'Pola dasar Passive Voice adalah Subject + to be + Verb 3.',
					'Objek pada kalimat aktif dipindahkan menjadi subjek pada kalimat pasif.',
					'Kata kerja utama diubah menjadi Verb 3 atau past participle.',
					'To be yang digunakan harus disesuaikan dengan tense dan subjek kalimat, misalnya am, is, are, was, were, been, atau being.',
					'Frasa by + pelaku dapat ditambahkan jika informasi tentang pelaku tindakan memang diperlukan.',
					'Jika pelaku tidak diketahui atau tidak penting, bagian by + pelaku boleh dihilangkan.',
					'Ingat bahwa tidak semua kalimat aktif dapat diubah menjadi Passive Voice. Umumnya, kalimat harus memiliki objek yang dapat dijadikan subjek baru.'
				],
				formulas: [
					'Active: Subject + Verb + Object.',
					'Passive: Object + be + V3 (+ by + Subject).',
					'Contoh: They clean the classroom.',
					'Passive: The classroom is cleaned by them.',
					'Contoh: Someone opens the door.',
					'Passive: The door is opened.'
				],
				example: {
					question: 'Ubah kalimat "The students clean the classroom" menjadi Passive Voice.',
					steps: [
						'Identifikasi subjek, kata kerja, dan objek: The students = subjek, clean = kata kerja, the classroom = objek.',
						'Pindahkan objek the classroom ke awal kalimat sebagai subjek baru.',
						'Kalimat menggunakan Simple Present Tense dan subjek baru berbentuk tunggal.',
						'Gunakan to be is.',
						'Ubah clean menjadi Verb 3, yaitu cleaned.',
						'Tambahkan by the students untuk menyebutkan pelaku.'
					],
					answer: 'The classroom is cleaned by the students. Artinya: Ruang kelas dibersihkan oleh para siswa.'
				}
			},
			{
				title: 'Passive Voice dalam Simple Present Tense',
				explanation: [
					'Simple Present Passive digunakan untuk menjelaskan kebiasaan, fakta, atau tindakan yang dilakukan secara umum dan diterima oleh subjek.',
					'Untuk subjek tunggal seperti the book, the room, atau the computer, gunakan is.',
					'Untuk subjek jamak seperti the books, the rooms, atau the computers, gunakan are.',
					'Untuk subjek I, gunakan am.',
					'Setelah am, is, atau are, kata kerja harus menggunakan Verb 3.',
					'Jangan menggunakan Verb 1 setelah to be ketika membentuk Passive Voice.'
				],
				formulas: [
					'I + am + V3.',
					'He/She/It + is + V3.',
					'You/We/They + are + V3.',
					'Contoh: The room is cleaned every day.',
					'Contoh: English is spoken in many countries.',
					'Contoh: The computers are used by students.'
				],
				example: {
					question: 'Ubah kalimat "The teacher checks the assignments" menjadi Passive Voice.',
					steps: [
						'Objek kalimat aktif adalah the assignments.',
						'Pindahkan the assignments ke awal kalimat.',
						'Subjek baru berbentuk jamak, sehingga gunakan are.',
						'Ubah checks menjadi bentuk Verb 3, yaitu checked.',
						'Tambahkan by the teacher jika ingin menyebutkan pelaku.'
					],
					answer: 'The assignments are checked by the teacher. Artinya: Tugas-tugas diperiksa oleh guru.'
				}
			},
			{
				title: 'Passive Voice dalam Simple Past Tense',
				explanation: [
					'Simple Past Passive digunakan untuk menjelaskan tindakan yang terjadi pada masa lampau dan diterima oleh subjek.',
					'Bentuk to be yang digunakan adalah was atau were.',
					'Was digunakan untuk subjek tunggal seperti he, she, it, dan kata benda tunggal.',
					'Were digunakan untuk subjek jamak seperti we, they, dan kata benda jamak.',
					'Setelah was atau were, tetap gunakan Verb 3.',
					'Perhatikan bahwa bentuk Passive Voice tetap menggunakan Verb 3, bukan Verb 2, meskipun peristiwanya terjadi pada masa lampau.'
				],
				formulas: [
					'Subject tunggal + was + V3.',
					'Subject jamak + were + V3.',
					'Contoh: The window was broken yesterday.',
					'Contoh: The documents were sent last night.'
				],
				example: {
					question: 'Ubah kalimat "The workers built the bridge last year" menjadi Passive Voice.',
					steps: [
						'Objek kalimat aktif adalah the bridge.',
						'Pindahkan the bridge ke awal kalimat.',
						'Kalimat menggunakan Simple Past Tense dan subjek baru berbentuk tunggal.',
						'Gunakan was.',
						'Ubah built tetap menjadi bentuk Verb 3, yaitu built.',
						'Tambahkan by the workers untuk menyebutkan pelaku.'
					],
					answer: 'The bridge was built by the workers last year. Artinya: Jembatan tersebut dibangun oleh para pekerja tahun lalu.'
				}
			},
			{
				title: 'Passive Voice dalam Present Continuous Tense',
				explanation: [
					'Present Continuous Passive digunakan untuk menjelaskan tindakan yang sedang berlangsung dan diterima oleh subjek.',
					'Bentuk ini menggunakan am, is, atau are, kemudian diikuti being dan Verb 3.',
					'Kata being menjadi penanda bahwa tindakan sedang berlangsung.',
					'Gunakan am untuk I, is untuk subjek tunggal, dan are untuk subjek jamak.',
					'Jangan menghilangkan being karena bentuk ini berbeda dari Simple Present Passive.'
				],
				formulas: [
					'Subject + am/is/are + being + V3.',
					'Contoh: The room is being cleaned.',
					'Contoh: The cars are being repaired.',
					'Contoh: The food is being prepared.'
				],
				example: {
					question: 'Ubah kalimat "The mechanic is repairing the car" menjadi Passive Voice.',
					steps: [
						'Objek kalimat aktif adalah the car.',
						'Pindahkan the car ke awal kalimat.',
						'The car merupakan subjek tunggal, sehingga gunakan is.',
						'Tambahkan being untuk menunjukkan proses yang sedang berlangsung.',
						'Ubah repairing menjadi Verb 3, yaitu repaired.'
					],
					answer: 'The car is being repaired by the mechanic. Artinya: Mobil sedang diperbaiki oleh mekanik.'
				}
			},
			{
				title: 'Passive Voice dalam Present Perfect Tense',
				explanation: [
					'Present Perfect Passive digunakan untuk menjelaskan tindakan yang telah dilakukan dan hasilnya berkaitan dengan keadaan sekarang.',
					'Bentuk ini menggunakan has atau have, kemudian diikuti been dan Verb 3.',
					'Has digunakan untuk subjek tunggal seperti he, she, it, dan kata benda tunggal.',
					'Have digunakan untuk I, you, we, they, dan subjek jamak.',
					'Kata been merupakan bagian penting dalam pola Present Perfect Passive.',
					'Setelah been, kata kerja utama harus menggunakan Verb 3.'
				],
				formulas: [
					'Subject + has/have + been + V3.',
					'Contoh: The report has been completed.',
					'Contoh: The books have been delivered.',
					'Contoh: The room has been cleaned.'
				],
				example: {
					question: 'Ubah kalimat "The students have completed the project" menjadi Passive Voice.',
					steps: [
						'Objek kalimat aktif adalah the project.',
						'Pindahkan the project ke awal kalimat.',
						'The project merupakan subjek tunggal, sehingga gunakan has.',
						'Tambahkan been setelah has.',
						'Ubah completed tetap menggunakan bentuk Verb 3, yaitu completed.',
						'Tambahkan by the students jika pelaku ingin disebutkan.'
					],
					answer: 'The project has been completed by the students. Artinya: Proyek tersebut telah diselesaikan oleh para siswa.'
				}
			},
			{
				title: 'Passive Voice dalam Simple Future Tense',
				explanation: [
					'Simple Future Passive digunakan untuk menjelaskan tindakan yang akan dilakukan terhadap suatu objek pada masa mendatang.',
					'Bentuk ini menggunakan will be yang diikuti Verb 3.',
					'Kata will tidak berubah meskipun subjeknya tunggal atau jamak.',
					'Setelah will be, gunakan Verb 3, bukan Verb 1 atau Verb 2.',
					'Bentuk ini sering digunakan untuk menyampaikan rencana, keputusan, atau tindakan yang akan terjadi.'
				],
				formulas: [
					'Subject + will be + V3.',
					'Contoh: The meeting will be held tomorrow.',
					'Contoh: The assignment will be submitted next week.',
					'Contoh: The new building will be opened soon.'
				],
				example: {
					question: 'Ubah kalimat "The school will announce the results tomorrow" menjadi Passive Voice.',
					steps: [
						'Objek kalimat aktif adalah the results.',
						'Pindahkan the results ke awal kalimat.',
						'Gunakan will be karena kalimat menggunakan Simple Future Tense.',
						'Ubah announce menjadi bentuk Verb 3, yaitu announced.',
						'Tambahkan by the school untuk menyebutkan pelaku.'
					],
					answer: 'The results will be announced by the school tomorrow. Artinya: Hasilnya akan diumumkan oleh sekolah besok.'
				}
			},
			{
				title: 'Langkah Mengubah Active Voice Menjadi Passive Voice',
				explanation: [
					'Mengubah Active Voice menjadi Passive Voice harus dilakukan dengan memperhatikan objek, tense, dan bentuk kata kerja.',
					'Langkah pertama adalah menemukan subject, verb, dan object pada kalimat aktif.',
					'Langkah kedua adalah memindahkan object menjadi subject baru pada kalimat pasif.',
					'Langkah ketiga adalah menentukan tense yang digunakan pada kalimat awal.',
					'Langkah keempat adalah memilih to be yang sesuai dengan tense dan subject baru.',
					'Langkah kelima adalah mengubah kata kerja utama menjadi Verb 3.',
					'Langkah terakhir adalah menambahkan by + pelaku jika informasi tersebut diperlukan.',
					'Jangan mengubah makna waktu kalimat. Jika kalimat awal menunjukkan masa lampau, bentuk pasifnya juga harus menunjukkan masa lampau.'
				],
				formulas: [
					'1. Temukan Subject + Verb + Object.',
					'2. Object dipindahkan menjadi Subject baru.',
					'3. Tentukan tense kalimat awal.',
					'4. Pilih to be sesuai tense dan subject baru.',
					'5. Gunakan Verb 3.',
					'6. Tambahkan by + pelaku jika diperlukan.'
				],
				example: {
					question: 'Ubah kalimat "My mother made a cake yesterday" menjadi Passive Voice.',
					steps: [
						'Identifikasi: My mother = subject, made = verb, a cake = object.',
						'Pindahkan a cake ke awal kalimat.',
						'Kata yesterday menunjukkan Simple Past Tense.',
						'Subjek baru a cake berbentuk tunggal, sehingga gunakan was.',
						'Made merupakan Verb 3 dari make, sehingga bentuknya tetap made.',
						'Tambahkan by my mother untuk menyebutkan pelaku.'
					],
					answer: 'A cake was made by my mother yesterday. Artinya: Sebuah kue dibuat oleh ibu saya kemarin.'
				}
			},
			{
				title: 'Mengenali Passive Voice dalam Bacaan',
				explanation: [
				'Passive Voice dapat ditemukan dalam berbagai jenis teks, terutama teks yang berfokus pada proses, hasil tindakan, atau objek yang menerima tindakan.',
					'Cara paling umum untuk mengenalinya adalah mencari pola to be + Verb 3.',
					'Contohnya adalah is produced, are made, was discovered, were built, dan will be completed.',
					'Namun, jangan langsung menganggap setiap kata kerja setelah to be sebagai Passive Voice. Perhatikan apakah kata setelah to be benar-benar merupakan Verb 3 dan apakah kalimat menunjukkan tindakan yang diterima subjek.',
					'Pelaku tindakan terkadang tidak disebutkan karena informasi tersebut tidak penting atau sudah dapat dipahami dari konteks.',
					'Ketika menjawab soal, perhatikan subjek, bentuk to be, kata kerja, dan keterangan waktu untuk menentukan pola yang digunakan.'
				],
				formulas: [
					'Simple Present Passive: am/is/are + V3.',
					'Simple Past Passive: was/were + V3.',
					'Present Continuous Passive: am/is/are + being + V3.',
					'Present Perfect Passive: has/have + been + V3.',
					'Simple Future Passive: will be + V3.'
				],
				example: {
					question: 'Identifikasi bentuk Passive Voice pada kalimat "The bridge was built in 1990."',
					steps: [
						'Temukan to be dalam kalimat, yaitu was.',
						'Temukan kata kerja setelahnya, yaitu built.',
						'Built merupakan Verb 3 dari build.',
						'Pola was + V3 menunjukkan Simple Past Passive.',
						'Keterangan in 1990 memperkuat bahwa tindakan terjadi pada masa lampau.'
					],
					answer: 'Kalimat tersebut menggunakan Simple Past Passive dengan pola was + V3. Artinya: Jembatan tersebut dibangun pada tahun 1990.'
				}
			}
		]
	}
];
