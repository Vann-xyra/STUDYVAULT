
export type BahasaInggrisQuizOption = {
	key: 'A' | 'B' | 'C' | 'D' | 'E';
	text: string;
	explanation: string;
};

export type BahasaInggrisTopicKey =
	| 'report-text'
	| 'explanation-text'
	| 'asking-giving-opinion'
	| 'passive-voice';

export type BahasaInggrisQuizQuestion = {
	id: number;
	topic: BahasaInggrisTopicKey;
	topicLabel: string;
	question: string;
	options: BahasaInggrisQuizOption[];
	correctAnswer: BahasaInggrisQuizOption['key'];
	solution: string[];
	conclusion: string;
};

type OptionInput = [BahasaInggrisQuizOption['key'], string, string];

function createQuestion(
	id: number,
	topic: BahasaInggrisTopicKey,
	topicLabel: string,
	question: string,
	options: OptionInput[],
	correctAnswer: BahasaInggrisQuizOption['key'],
	solution: string[],
	conclusion: string
): BahasaInggrisQuizQuestion {
	return {
		id,
		topic,
		topicLabel,
		question,
		options: options.map(([key, text, explanation]) => ({
			key,
			text,
			explanation
		})),
		correctAnswer,
		solution,
		conclusion
	};
}

export const bahasaInggrisQuiz: BahasaInggrisQuizQuestion[] = [
	// =========================================================
	// REPORT TEXT (1–10)
	// =========================================================

	createQuestion(
		1,
		'report-text',
		'Report Text',
		'What is the main purpose of a report text?',
		[
			['A', 'To entertain readers with an imaginary story.', 'Salah. Cerita imajinatif bertujuan menghibur dan biasanya ditemukan dalam narrative text.'],
			['B', 'To describe a particular person in detail.', 'Salah. Descriptive text menggambarkan objek tertentu secara khusus.'],
			['C', 'To present factual information about something in general.', 'Benar. Report text menyampaikan informasi faktual mengenai suatu objek atau fenomena secara umum.'],
			['D', 'To persuade readers to buy a product.', 'Salah. Tujuan membujuk pembaca merupakan ciri persuasive atau advertisement text.'],
			['E', 'To tell past experiences in chronological order.', 'Salah. Pengalaman masa lalu biasanya disampaikan melalui recount text.']
		],
		'C',
		[
			'Perhatikan kata kunci factual information yang berarti informasi berdasarkan fakta.',
			'Report text membahas suatu objek secara umum, misalnya animals, plants, atau natural phenomena.',
			'Teks ini bertujuan memberikan informasi, bukan menghibur atau membujuk pembaca.'
		],
		'Report text bertujuan menyampaikan informasi faktual tentang sesuatu secara umum.'
	),

	createQuestion(
		2,
		'report-text',
		'Report Text',
		'Which of the following is the generic structure of a report text?',
		[
			['A', 'Orientation – Complication – Resolution', 'Salah. Struktur ini merupakan narrative text.'],
			['B', 'General Classification – Description', 'Benar. Report text diawali klasifikasi umum, kemudian dilanjutkan deskripsi.'],
			['C', 'Goal – Materials – Steps', 'Salah. Struktur tersebut digunakan dalam procedure text.'],
			['D', 'Thesis – Arguments – Reiteration', 'Salah. Struktur tersebut merupakan analytical exposition text.'],
			['E', 'Identification – Description of a particular person', 'Salah. Ini lebih sesuai dengan descriptive text.']
		],
		'B',
		[
			'General Classification memperkenalkan objek dan mengelompokkannya secara umum.',
			'Description menjelaskan karakteristik, bagian, kebiasaan, atau fakta tentang objek tersebut.',
			'Karena itu, urutan yang tepat adalah General Classification lalu Description.'
		],
		'Struktur report text adalah General Classification dan Description.'
	),

	createQuestion(
		3,
		'report-text',
		'Report Text',
		'Read the text: "Dolphins are marine mammals. They breathe air through a blowhole and communicate using sounds." What is the text mainly about?',
		[
			['A', 'The life of a particular dolphin.', 'Salah. Teks tidak membahas satu lumba-lumba tertentu.'],
			['B', 'The characteristics of dolphins in general.', 'Benar. Teks menjelaskan fakta umum tentang lumba-lumba.'],
			['C', 'The story of a dolphin rescue.', 'Salah. Tidak ada peristiwa penyelamatan dalam teks.'],
			['D', 'How to train dolphins.', 'Salah. Teks tidak memberikan langkah-langkah pelatihan.'],
			['E', 'The writer’s opinion about dolphins.', 'Salah. Informasi yang diberikan berupa fakta, bukan pendapat penulis.']
		],
		'B',
		[
			'Subjek utama teks adalah dolphins.',
			'Kalimat menjelaskan bahwa lumba-lumba merupakan mamalia laut, bernapas melalui blowhole, dan berkomunikasi menggunakan suara.',
			'Informasi tersebut merupakan karakteristik lumba-lumba secara umum.'
		],
		'Teks membahas karakteristik lumba-lumba secara umum.'
	),

	createQuestion(
		4,
		'report-text',
		'Report Text',
		'Which tense is commonly used in report text?',
		[
			['A', 'Simple Past Tense', 'Salah. Simple Past digunakan untuk kejadian yang sudah terjadi.'],
			['B', 'Present Continuous Tense', 'Salah. Tense ini menekankan aktivitas yang sedang berlangsung.'],
			['C', 'Simple Future Tense', 'Salah. Tense ini digunakan untuk kejadian yang akan datang.'],
			['D', 'Simple Present Tense', 'Benar. Report text menyampaikan fakta umum yang berlaku sekarang.'],
			['E', 'Past Perfect Tense', 'Salah. Tense ini menunjukkan kejadian yang telah selesai sebelum kejadian lain di masa lalu.']
		],
		'D',
		[
			'Report text menjelaskan fakta umum dan karakteristik objek.',
			'Fakta umum biasanya menggunakan Simple Present Tense.',
			'Contoh: "Cats have sharp claws."'
		],
		'Simple Present Tense merupakan tense yang umum digunakan dalam report text.'
	),

	createQuestion(
		5,
		'report-text',
		'Report Text',
		'Read the sentence: "Whales are mammals that live in the ocean." What does the word "that" refer to?',
		[
			['A', 'The ocean.', 'Salah. Ocean merupakan tempat tinggal paus, bukan objek yang dijelaskan oleh that.'],
			['B', 'Mammals.', 'Salah. Kata mammals menjelaskan kelompok paus, tetapi that merujuk pada whales.'],
			['C', 'Whales.', 'Benar. That menghubungkan whales dengan informasi tambahan tentang tempat hidupnya.'],
			['D', 'The writer.', 'Salah. Penulis tidak disebutkan dalam kalimat.'],
			['E', 'The sentence.', 'Salah. That bukan merujuk pada keseluruhan kalimat.']
		],
		'C',
		[
			'Baca bagian sebelum kata that, yaitu "Whales".',
			'Informasi setelah that menjelaskan paus, yaitu hidup di laut.',
			'Jadi, that merujuk pada whales.'
		],
		'Kata that pada kalimat tersebut merujuk pada whales.'
	),

	createQuestion(
		6,
		'report-text',
		'Report Text',
		'Which sentence is appropriate for a report text?',
		[
			['A', 'I visited the zoo yesterday.', 'Salah. Kalimat ini menceritakan pengalaman masa lalu.'],
			['B', 'The tiger is a carnivorous mammal.', 'Benar. Kalimat ini menyampaikan fakta umum tentang harimau.'],
			['C', 'I think tigers are beautiful.', 'Salah. Kalimat ini menyatakan pendapat pribadi.'],
			['D', 'Once upon a time, there was a tiger.', 'Salah. Ungkapan ini biasanya digunakan dalam cerita fiksi.'],
			['E', 'Please feed the tiger carefully.', 'Salah. Kalimat ini merupakan instruksi atau perintah.']
		],
		'B',
		[
			'Report text menggunakan informasi faktual dan bersifat umum.',
			'Kalimat "The tiger is a carnivorous mammal" menjelaskan fakta tentang jenis makanan dan kelompok hewan harimau.',
			'Kalimat tersebut sesuai dengan karakteristik report text.'
		],
		'Kalimat yang tepat untuk report text adalah kalimat yang menyampaikan fakta umum.'
	),

	createQuestion(
		7,
		'report-text',
		'Report Text',
		'Read the text: "A cactus is a plant that can survive in dry environments. It stores water in its stem and usually has spines instead of leaves." Which statement is TRUE?',
		[
			['A', 'A cactus needs a very wet environment.', 'Salah. Teks menyebutkan bahwa kaktus mampu hidup di lingkungan kering.'],
			['B', 'A cactus stores water in its roots.', 'Salah. Menurut teks, air disimpan di batangnya.'],
			['C', 'A cactus usually has broad leaves.', 'Salah. Teks menyebutkan bahwa kaktus biasanya memiliki duri sebagai pengganti daun.'],
			['D', 'A cactus stores water in its stem.', 'Benar. Informasi tersebut dinyatakan langsung dalam teks.'],
			['E', 'A cactus cannot survive in dry places.', 'Salah. Justru kaktus mampu bertahan di lingkungan kering.']
		],
		'D',
		[
			'Cari informasi yang dinyatakan secara langsung dalam teks.',
			'Kalimat kedua berbunyi "It stores water in its stem".',
			'Artinya, kaktus menyimpan air di batangnya.'
		],
		'Kaktus menyimpan air di batangnya agar dapat bertahan di lingkungan kering.'
	),

	createQuestion(
		8,
		'report-text',
		'Report Text',
		'What is the main difference between report text and descriptive text?',
		[
			['A', 'Report text describes something generally, while descriptive text describes a particular thing.', 'Benar. Report text membahas kelompok atau objek secara umum, sedangkan descriptive text berfokus pada objek tertentu.'],
			['B', 'Report text always uses past tense.', 'Salah. Report text umumnya menggunakan Simple Present Tense.'],
			['C', 'Descriptive text always tells a fictional story.', 'Salah. Descriptive text tidak harus berupa cerita fiksi.'],
			['D', 'Both texts must contain instructions.', 'Salah. Instruksi merupakan ciri procedure text.'],
			['E', 'Report text is always shorter than descriptive text.', 'Salah. Panjang teks bukan pembeda utama kedua jenis teks tersebut.']
		],
		'A',
		[
			'Report text menjelaskan objek dalam kategori umum, misalnya cats atau volcanoes.',
			'Descriptive text menggambarkan objek tertentu, misalnya my cat atau Mount Bromo.',
			'Perbedaan utamanya terletak pada cakupan objek yang dibahas.'
		],
		'Report text membahas sesuatu secara umum, sedangkan descriptive text menggambarkan sesuatu secara khusus.'
	),

	createQuestion(
		9,
		'report-text',
		'Report Text',
		'Which of the following is an example of a general classification sentence?',
		[
			['A', 'My cat is named Milo.', 'Salah. Kalimat ini memperkenalkan seekor kucing tertentu.'],
			['B', 'Cats are mammals that belong to the family Felidae.', 'Benar. Kalimat ini mengelompokkan kucing secara umum berdasarkan klasifikasinya.'],
			['C', 'Milo has white fur.', 'Salah. Kalimat ini mendeskripsikan ciri khusus seekor kucing.'],
			['D', 'I love my cat very much.', 'Salah. Kalimat ini menyatakan perasaan pribadi.'],
			['E', 'My cat sleeps on the sofa.', 'Salah. Kalimat ini menjelaskan kebiasaan seekor kucing tertentu.']
		],
		'B',
		[
			'General Classification berfungsi mengenalkan dan mengelompokkan objek secara umum.',
			'Kalimat "Cats are mammals" mengelompokkan kucing sebagai mamalia.',
			'Kalimat tersebut tidak berfokus pada satu kucing tertentu.'
		],
		'General Classification berisi pengenalan dan klasifikasi objek secara umum.'
	),

	createQuestion(
		10,
		'report-text',
		'Report Text',
		'In a report text, the word "habitat" is closest in meaning to ....',
		[
			['A', 'Food', 'Salah. Food berarti makanan.'],
			['B', 'Behavior', 'Salah. Behavior berarti perilaku.'],
			['C', 'Natural home', 'Benar. Habitat adalah tempat alami suatu makhluk hidup tinggal.'],
			['D', 'Appearance', 'Salah. Appearance berarti penampilan atau bentuk fisik.'],
			['E', 'Movement', 'Salah. Movement berarti gerakan.']
		],
		'C',
		[
			'Kata habitat sering digunakan saat membahas hewan dan tumbuhan.',
			'Habitat menunjukkan lingkungan alami tempat organisme hidup dan berkembang.',
			'Padanan yang paling tepat adalah natural home.'
		],
		'Habitat berarti tempat tinggal atau lingkungan alami suatu makhluk hidup.'
	),

	// =========================================================
	// EXPLANATION TEXT (11–20)
	// =========================================================

	createQuestion(
		11,
		'explanation-text',
		'Explanation Text',
		'What is the main purpose of an explanation text?',
		[
			['A', 'To describe a person’s physical appearance.', 'Salah. Tujuan tersebut merupakan descriptive text.'],
			['B', 'To explain how or why a phenomenon happens.', 'Benar. Explanation text menjelaskan proses terjadinya atau alasan suatu fenomena.'],
			['C', 'To entertain readers with a fictional story.', 'Salah. Tujuan menghibur merupakan ciri narrative text.'],
			['D', 'To give instructions to make something.', 'Salah. Memberikan instruksi merupakan tujuan procedure text.'],
			['E', 'To persuade readers to agree with an opinion.', 'Salah. Membujuk pembaca merupakan tujuan persuasive text.']
		],
		'B',
		[
			'Perhatikan kata explain yang berarti menjelaskan.',
			'Explanation text membahas bagaimana atau mengapa suatu fenomena terjadi.',
			'Contohnya adalah proses hujan, gempa bumi, dan fotosintesis.'
		],
		'Explanation text bertujuan menjelaskan proses atau penyebab terjadinya suatu fenomena.'
	),

	createQuestion(
		12,
		'explanation-text',
		'Explanation Text',
		'Which is the correct generic structure of an explanation text?',
		[
			['A', 'General Statement – Sequenced Explanations', 'Benar. Teks diawali pernyataan umum, lalu penjelasan proses secara berurutan.'],
			['B', 'Orientation – Complication – Resolution', 'Salah. Ini adalah struktur narrative text.'],
			['C', 'Goal – Materials – Steps', 'Salah. Ini adalah struktur procedure text.'],
			['D', 'General Classification – Description', 'Salah. Ini adalah struktur report text.'],
			['E', 'Thesis – Arguments – Reiteration', 'Salah. Ini adalah struktur analytical exposition text.']
		],
		'A',
		[
			'General Statement memperkenalkan fenomena yang akan dijelaskan.',
			'Sequenced Explanations menjelaskan tahapan atau hubungan sebab-akibat secara runtut.',
			'Urutan tersebut merupakan struktur umum explanation text.'
		],
		'Struktur explanation text adalah General Statement dan Sequenced Explanations.'
	),

	createQuestion(
		13,
		'explanation-text',
		'Explanation Text',
		'Read the text: "Rain occurs when water vapor cools and condenses into tiny droplets. These droplets combine and become heavy enough to fall to the ground." What does the text explain?',
		[
			['A', 'How rain occurs.', 'Benar. Teks menjelaskan proses terbentuknya hujan.'],
			['B', 'Why the sea is salty.', 'Salah. Teks tidak membahas kadar garam air laut.'],
			['C', 'How to make drinking water.', 'Salah. Tidak ada petunjuk membuat air minum.'],
			['D', 'The benefits of rain for farmers.', 'Salah. Manfaat hujan tidak dijelaskan dalam teks.'],
			['E', 'The types of clouds.', 'Salah. Teks berfokus pada proses hujan, bukan jenis awan.']
		],
		'A',
		[
			'Perhatikan kalimat pertama yang menjelaskan water vapor mendingin dan mengalami condensation.',
			'Kalimat kedua menjelaskan tetesan air bergabung dan jatuh ke tanah.',
			'Kedua kalimat tersebut menjelaskan proses terjadinya hujan.'
		],
		'Teks tersebut menjelaskan bagaimana hujan terbentuk.'
	),

	createQuestion(
		14,
		'explanation-text',
		'Explanation Text',
		'Which conjunction shows a cause-and-effect relationship?',
		[
			['A', 'Although', 'Salah. Although berarti meskipun dan menunjukkan pertentangan.'],
			['B', 'Meanwhile', 'Salah. Meanwhile berarti sementara itu dan menunjukkan waktu bersamaan.'],
			['C', 'Because', 'Benar. Because berarti karena dan memperkenalkan penyebab.'],
			['D', 'However', 'Salah. However berarti namun dan menunjukkan pertentangan.'],
			['E', 'Furthermore', 'Salah. Furthermore berarti selain itu dan menambahkan informasi.']
		],
		'C',
		[
			'Cause berarti sebab atau alasan.',
			'Because digunakan untuk memperkenalkan alasan terjadinya sesuatu.',
			'Contoh: "The ground is wet because it rained."'
		],
		'Because merupakan conjunction yang menunjukkan hubungan sebab.'
	),

	createQuestion(
		15,
		'explanation-text',
		'Explanation Text',
		'Read the sentence: "The plants receive sunlight so that they can produce food." What is the function of "so that"?',
		[
			['A', 'To show contrast.', 'Salah. Contrast menunjukkan pertentangan.'],
			['B', 'To show purpose or intended result.', 'Benar. So that menunjukkan tujuan atau hasil yang ingin dicapai.'],
			['C', 'To show sequence of time.', 'Salah. Kata tersebut bukan penanda urutan waktu.'],
			['D', 'To introduce an example.', 'Salah. Contoh biasanya diperkenalkan dengan for example.'],
			['E', 'To show a comparison.', 'Salah. So that tidak digunakan untuk membandingkan.']
		],
		'B',
		[
			'Perhatikan hubungan antara menerima sinar matahari dan menghasilkan makanan.',
			'So that menghubungkan tindakan dengan tujuan atau hasil yang diharapkan.',
			'Dalam kalimat tersebut, tumbuhan menerima sinar matahari agar dapat menghasilkan makanan.'
		],
		'So that menunjukkan tujuan atau hasil yang ingin dicapai.'
	),

	createQuestion(
		16,
		'explanation-text',
		'Explanation Text',
		'Which tense is commonly used to explain scientific processes in an explanation text?',
		[
			['A', 'Simple Present Tense', 'Benar. Proses ilmiah dan fakta umum biasanya dijelaskan menggunakan Simple Present Tense.'],
			['B', 'Simple Past Tense', 'Salah. Tense ini digunakan untuk kejadian yang sudah terjadi.'],
			['C', 'Past Continuous Tense', 'Salah. Tense ini menekankan aktivitas yang sedang berlangsung pada masa lalu.'],
			['D', 'Present Perfect Continuous Tense', 'Salah. Tense ini menekankan aktivitas yang telah berlangsung selama periode tertentu.'],
			['E', 'Simple Future Tense', 'Salah. Tense ini digunakan untuk kejadian yang akan datang.']
		],
		'A',
		[
			'Explanation text sering membahas proses alam dan fakta ilmiah.',
			'Proses tersebut umumnya berlaku secara umum, sehingga menggunakan Simple Present Tense.',
			'Contoh: "Water evaporates when it is heated."'
		],
		'Simple Present Tense umum digunakan untuk menjelaskan proses dan fakta ilmiah.'
	),

	createQuestion(
		17,
		'explanation-text',
		'Explanation Text',
		'Read the text: "First, the sun heats water in rivers and oceans. Then, the water evaporates into the atmosphere." What happens after the sun heats the water?',
		[
			['A', 'The water freezes immediately.', 'Salah. Pembekuan air tidak disebutkan dalam teks.'],
			['B', 'The water evaporates into the atmosphere.', 'Benar. Kalimat kedua menyebutkan air menguap ke atmosfer.'],
			['C', 'The water becomes solid ice.', 'Salah. Tidak ada proses pembentukan es.'],
			['D', 'The water disappears forever.', 'Salah. Penguapan merupakan perubahan wujud, bukan hilang selamanya.'],
			['E', 'The water turns into soil.', 'Salah. Teks tidak menjelaskan perubahan air menjadi tanah.']
		],
		'B',
		[
			'Cari kata penanda urutan, yaitu First dan Then.',
			'Setelah matahari memanaskan air, proses berikutnya adalah evaporation.',
			'Evaporates berarti menguap.'
		],
		'Setelah dipanaskan oleh matahari, air menguap ke atmosfer.'
	),

	createQuestion(
		18,
		'explanation-text',
		'Explanation Text',
		'In the sentence "The temperature rises; therefore, the ice melts", the word "therefore" indicates ....',
		[
			['A', 'An additional example.', 'Salah. Therefore bukan penanda contoh.'],
			['B', 'A contrast.', 'Salah. Therefore tidak menunjukkan pertentangan.'],
			['C', 'A result or consequence.', 'Benar. Therefore berarti oleh karena itu dan menunjukkan akibat.'],
			['D', 'A question.', 'Salah. Therefore tidak digunakan untuk membentuk pertanyaan.'],
			['E', 'A time comparison.', 'Salah. Kata tersebut bukan penanda perbandingan waktu.']
		],
		'C',
		[
			'Therefore berarti oleh karena itu.',
			'Kenaikan suhu merupakan penyebab, sedangkan es mencair merupakan akibat.',
			'Therefore menghubungkan penyebab dengan hasilnya.'
		],
		'Therefore digunakan untuk menunjukkan hasil atau akibat.'
	),

	createQuestion(
		19,
		'explanation-text',
		'Explanation Text',
		'Which topic is most suitable for an explanation text?',
		[
			['A', 'My Favorite Teacher', 'Salah. Topik ini lebih cocok untuk descriptive text.'],
			['B', 'The Legend of Toba Lake', 'Salah. Legenda biasanya disampaikan melalui narrative text.'],
			['C', 'How Earthquakes Happen', 'Benar. Topik ini menjelaskan proses terjadinya fenomena alam.'],
			['D', 'My Holiday in Bali', 'Salah. Pengalaman liburan cocok untuk recount text.'],
			['E', 'How to Make Fried Rice', 'Salah. Langkah membuat makanan merupakan procedure text.']
		],
		'C',
		[
			'Explanation text menjelaskan bagaimana atau mengapa fenomena terjadi.',
			'Gempa bumi merupakan fenomena alam yang memiliki proses dan penyebab.',
			'Karena itu, topik tersebut sesuai dengan explanation text.'
		],
		'How Earthquakes Happen merupakan topik yang sesuai untuk explanation text.'
	),

	createQuestion(
		20,
		'explanation-text',
		'Explanation Text',
		'Read the sentence: "The water cycle is important because it provides fresh water for living things." What is the function of "because" in the sentence?',
		[
			['A', 'It introduces a reason.', 'Benar. Because memperkenalkan alasan mengapa siklus air penting.'],
			['B', 'It introduces a contrast.', 'Salah. Pertentangan biasanya menggunakan but atau however.'],
			['C', 'It introduces a sequence.', 'Salah. Urutan proses biasanya menggunakan first, next, atau then.'],
			['D', 'It introduces a conclusion.', 'Salah. Kesimpulan biasanya menggunakan therefore atau in conclusion.'],
			['E', 'It introduces a comparison.', 'Salah. Perbandingan biasanya menggunakan than atau as ... as.']
		],
		'A',
		[
			'Perhatikan bagian sebelum because: the water cycle is important.',
			'Bagian setelah because menjelaskan alasannya, yaitu menyediakan air tawar bagi makhluk hidup.',
			'Jadi, because berfungsi memperkenalkan alasan.'
		],
		'Because digunakan untuk memperkenalkan alasan atau penyebab.'
	),

	// =========================================================
	// ASKING FOR AND GIVING OPINION (21–30)
	// =========================================================

	createQuestion(
		21,
		'asking-giving-opinion',
		'Asking for and Giving Opinion',
		'Which expression is used to ask for someone’s opinion?',
		[
			['A', 'I completely agree with you.', 'Salah. Ini merupakan ungkapan persetujuan.'],
			['B', 'What do you think about this idea?', 'Benar. Ungkapan ini meminta pendapat seseorang tentang suatu ide.'],
			['C', 'I am sorry to hear that.', 'Salah. Ungkapan ini menunjukkan simpati.'],
			['D', 'Thank you for your help.', 'Salah. Ungkapan ini digunakan untuk berterima kasih.'],
			['E', 'I hope you feel better.', 'Salah. Ungkapan ini menunjukkan harapan agar seseorang membaik.']
		],
		'B',
		[
			'Asking for opinion berarti meminta pendapat orang lain.',
			'Perhatikan pola "What do you think about ...?"',
			'Pola tersebut secara langsung menanyakan pandangan seseorang.'
		],
		'"What do you think about this idea?" merupakan ungkapan meminta pendapat.'
	),

	createQuestion(
		22,
		'asking-giving-opinion',
		'Asking for and Giving Opinion',
		'Which expression is an example of giving an opinion?',
		[
			['A', 'Could you tell me your opinion?', 'Salah. Kalimat ini meminta pendapat.'],
			['B', 'Do you agree with me?', 'Salah. Kalimat ini menanyakan persetujuan.'],
			['C', 'In my opinion, students should read more books.', 'Benar. In my opinion merupakan ungkapan untuk menyampaikan pendapat.'],
			['D', 'Would you mind helping me?', 'Salah. Kalimat ini meminta bantuan.'],
			['E', 'What is your suggestion?', 'Salah. Kalimat ini meminta saran.']
		],
		'C',
		[
			'Giving opinion berarti menyampaikan pendapat sendiri.',
			'In my opinion berarti menurut pendapat saya.',
			'Kalimat tersebut menyampaikan pandangan tentang kebiasaan membaca siswa.'
		],
		'"In my opinion" merupakan ungkapan yang umum digunakan untuk memberikan pendapat.'
	),

	createQuestion(
		23,
		'asking-giving-opinion',
		'Asking for and Giving Opinion',
		'A: "What do you think about our school library?" B: ".... It is comfortable and has many books."',
		[
			['A', 'I think it is a great place to study.', 'Benar. Jawaban ini menyampaikan pendapat yang sesuai dengan alasan setelahnya.'],
			['B', 'I do not know your name.', 'Salah. Jawaban ini tidak berkaitan dengan perpustakaan.'],
			['C', 'Where is the library?', 'Salah. Pertanyaan ini menanyakan lokasi, bukan memberikan pendapat.'],
			['D', 'Please close the door.', 'Salah. Kalimat ini merupakan perintah.'],
			['E', 'I went there yesterday.', 'Salah. Kalimat ini menceritakan pengalaman, bukan pendapat.']
		],
		'A',
		[
			'A menanyakan pendapat tentang perpustakaan sekolah.',
			'B perlu memberikan penilaian terhadap perpustakaan.',
			'Kalimat "It is comfortable and has many books" mendukung pendapat positif.'
		],
		'Jawaban yang tepat adalah pendapat yang sesuai dengan alasan tentang kenyamanan dan jumlah buku.'
	),

	createQuestion(
		24,
		'asking-giving-opinion',
		'Asking for and Giving Opinion',
		'Which expression shows agreement?',
		[
			['A', 'I totally disagree.', 'Salah. Ungkapan ini menunjukkan ketidaksetujuan.'],
			['B', 'I am not sure about that.', 'Salah. Ungkapan ini menunjukkan keraguan.'],
			['C', 'That is not a good idea.', 'Salah. Ungkapan ini menunjukkan penolakan atau ketidaksetujuan.'],
			['D', 'You are absolutely right.', 'Benar. Ungkapan ini menyatakan bahwa seseorang sangat setuju.'],
			['E', 'I have a different opinion.', 'Salah. Ungkapan ini menunjukkan pendapat yang berbeda.']
		],
		'D',
		[
			'Agreement berarti persetujuan.',
			'"You are absolutely right" berarti kamu benar sekali.',
			'Kalimat tersebut menunjukkan bahwa pembicara setuju dengan pendapat lawan bicara.'
		],
		'"You are absolutely right" merupakan ungkapan persetujuan.'
	),

	createQuestion(
		25,
		'asking-giving-opinion',
		'Asking for and Giving Opinion',
		'Which expression politely shows disagreement?',
		[
			['A', 'That is completely stupid.', 'Salah. Kalimat ini kasar dan tidak menunjukkan sikap sopan.'],
			['B', 'I see your point, but I have a different opinion.', 'Benar. Ungkapan ini menghargai pendapat orang lain sekaligus menyatakan perbedaan pandangan.'],
			['C', 'You must follow me.', 'Salah. Kalimat ini memaksa orang lain mengikuti pembicara.'],
			['D', 'I absolutely agree with you.', 'Salah. Kalimat ini menunjukkan persetujuan.'],
			['E', 'That is exactly what I think.', 'Salah. Kalimat ini menunjukkan kesamaan pendapat.']
		],
		'B',
		[
			'Disagreement berarti ketidaksetujuan.',
			'Cara sopan untuk tidak setuju adalah mengakui pendapat lawan bicara terlebih dahulu.',
			'"I see your point, but ..." menunjukkan penghargaan sekaligus perbedaan pendapat.'
		],
		'Ketidaksetujuan yang sopan dapat disampaikan dengan menghargai pendapat orang lain terlebih dahulu.'
	),

	createQuestion(
		26,
		'asking-giving-opinion',
		'Asking for and Giving Opinion',
		'A: "I think online learning is useful." B: "I agree because it allows students to study from anywhere." What does B express?',
		[
			['A', 'Disagreement.', 'Salah. B tidak menolak pendapat A.'],
			['B', 'An apology.', 'Salah. B tidak sedang meminta maaf.'],
			['C', 'Agreement with a reason.', 'Benar. B menyetujui pendapat A dan memberikan alasan.'],
			['D', 'A request for help.', 'Salah. B tidak meminta bantuan.'],
			['E', 'A warning.', 'Salah. B tidak memberikan peringatan.']
		],
		'C',
		[
			'Perhatikan ungkapan "I agree" yang berarti saya setuju.',
			'Kata because memperkenalkan alasan persetujuan.',
			'Jadi, B menyampaikan persetujuan disertai alasan.'
		],
		'B menyatakan persetujuan dan menjelaskan alasannya.'
	),

	createQuestion(
		27,
		'asking-giving-opinion',
		'Asking for and Giving Opinion',
		'Which response is suitable when someone asks, "What is your opinion about the new school rules?"',
		[
			['A', 'I believe the rules are helpful for maintaining discipline.', 'Benar. Jawaban ini menyampaikan pendapat yang relevan dengan aturan sekolah.'],
			['B', 'My house is near the school.', 'Salah. Informasi ini tidak berkaitan dengan pendapat tentang aturan.'],
			['C', 'I bought a new notebook.', 'Salah. Kalimat ini membahas kegiatan membeli barang.'],
			['D', 'The school opens at seven.', 'Salah. Kalimat ini memberikan informasi waktu.'],
			['E', 'Can you lend me a pen?', 'Salah. Kalimat ini meminta pinjaman alat tulis.']
		],
		'A',
		[
			'Pertanyaan meminta pendapat tentang peraturan sekolah.',
			'Jawaban harus berisi pandangan atau penilaian terhadap aturan tersebut.',
			'"I believe" merupakan ungkapan menyampaikan pendapat.'
		],
		'Jawaban yang sesuai harus menyampaikan pendapat tentang aturan sekolah.'
	),

	createQuestion(
		28,
		'asking-giving-opinion',
		'Asking for and Giving Opinion',
		'Complete the dialogue: A: "Do you think students should wear uniforms?" B: ".... Uniforms make students look neat and equal."',
		[
			['A', 'I think they should.', 'Benar. B menyampaikan pendapat setuju dan memberikan alasan yang mendukung.'],
			['B', 'Where can I buy one?', 'Salah. Pertanyaan ini menanyakan tempat membeli seragam.'],
			['C', 'I went to school yesterday.', 'Salah. Kalimat ini menceritakan kejadian masa lalu.'],
			['D', 'What time is it?', 'Salah. Pertanyaan ini tidak berkaitan dengan seragam.'],
			['E', 'Please wear your shoes.', 'Salah. Kalimat ini merupakan perintah.']
		],
		'A',
		[
			'A menanyakan apakah siswa sebaiknya memakai seragam.',
			'Alasan B menyebutkan bahwa seragam membuat siswa terlihat rapi dan setara.',
			'Karena itu, B menyatakan persetujuan.'
		],
		'"I think they should" merupakan jawaban yang sesuai dengan alasan yang mendukung penggunaan seragam.'
	),

	createQuestion(
		29,
		'asking-giving-opinion',
		'Asking for and Giving Opinion',
		'Which sentence asks for a suggestion rather than directly giving an opinion?',
		[
			['A', 'I think we should study together.', 'Salah. Kalimat ini memberikan pendapat atau usulan.'],
			['B', 'In my view, the plan is effective.', 'Salah. Kalimat ini menyampaikan pendapat.'],
			['C', 'What would you suggest we do?', 'Benar. Kalimat ini meminta saran dari orang lain.'],
			['D', 'I completely agree with the plan.', 'Salah. Kalimat ini menyatakan persetujuan.'],
			['E', 'I disagree with that statement.', 'Salah. Kalimat ini menyatakan ketidaksetujuan.']
		],
		'C',
		[
			'Suggestion berarti saran atau usulan.',
			'"What would you suggest ...?" digunakan untuk meminta saran.',
			'Kalimat tersebut meminta lawan bicara memberikan solusi atau usulan.'
		],
		'"What would you suggest we do?" merupakan ungkapan meminta saran.'
	),

	createQuestion(
		30,
		'asking-giving-opinion',
		'Asking for and Giving Opinion',
		'A: "I think homework should be reduced." B: "I am afraid I cannot agree. Homework helps us practice." What is B’s response?',
		[
			['A', 'Strong agreement.', 'Salah. B tidak menyatakan persetujuan.'],
			['B', 'Polite disagreement.', 'Benar. Ungkapan "I am afraid I cannot agree" menyatakan ketidaksetujuan secara sopan.'],
			['C', 'Asking for information.', 'Salah. B tidak meminta informasi.'],
			['D', 'Giving an invitation.', 'Salah. B tidak mengajak A melakukan sesuatu.'],
			['E', 'Expressing gratitude.', 'Salah. B tidak mengucapkan terima kasih.']
		],
		'B',
		[
			'Perhatikan frasa "I cannot agree" yang berarti saya tidak setuju.',
			'Frasa "I am afraid" membuat penyampaian ketidaksetujuan terdengar lebih halus.',
			'B juga memberikan alasan bahwa pekerjaan rumah membantu latihan.'
		],
		'B menyampaikan ketidaksetujuan secara sopan disertai alasan.'
	),

	// =========================================================
	// PASSIVE VOICE (31–40)
	// =========================================================

	createQuestion(
		31,
		'passive-voice',
		'Passive Voice',
		'What is the main characteristic of passive voice?',
		[
			['A', 'The subject performs the action.', 'Salah. Ciri tersebut merupakan active voice.'],
			['B', 'The subject receives the action.', 'Benar. Dalam passive voice, subjek menerima tindakan.'],
			['C', 'The sentence must use the simple past tense.', 'Salah. Passive voice dapat digunakan dalam berbagai tense.'],
			['D', 'The sentence cannot use a verb.', 'Salah. Passive voice tetap menggunakan verb, khususnya past participle.'],
			['E', 'The sentence must begin with an adverb.', 'Salah. Tidak ada aturan bahwa passive voice harus diawali adverb.']
		],
		'B',
		[
			'Active voice menekankan pelaku tindakan.',
			'Passive voice menekankan objek yang menerima tindakan.',
			'Contoh: "The room is cleaned by Anna." Room menerima tindakan dibersihkan.'
		],
		'Passive voice memiliki subjek yang menerima tindakan.'
	),

	createQuestion(
		32,
		'passive-voice',
		'Passive Voice',
		'Which formula is correct for the simple present passive voice?',
		[
			['A', 'Subject + am/is/are + V3', 'Benar. Simple Present Passive menggunakan to be am, is, atau are diikuti V3.'],
			['B', 'Subject + was/were + V3', 'Salah. Ini merupakan pola Simple Past Passive.'],
			['C', 'Subject + will + V1', 'Salah. Pola ini merupakan Simple Future Active.'],
			['D', 'Subject + has/have + V2', 'Salah. Pola ini bukan rumus passive voice.'],
			['E', 'Subject + am/is/are + V-ing', 'Salah. Pola ini merupakan Present Continuous Active.']
		],
		'A',
		[
			'Simple Present Passive menggunakan to be am, is, atau are.',
			'Setelah to be, gunakan Verb 3 atau past participle.',
			'Contoh: "The classroom is cleaned every day."'
		],
		'Rumus Simple Present Passive adalah Subject + am/is/are + V3.'
	),

	createQuestion(
		33,
		'passive-voice',
		'Passive Voice',
		'Choose the correct passive form of: "The teacher explains the lesson."',
		[
			['A', 'The lesson explains the teacher.', 'Salah. Maknanya berubah menjadi pelajaran yang menjelaskan guru.'],
			['B', 'The lesson is explained by the teacher.', 'Benar. Objek the lesson menjadi subjek dan menggunakan is + V3.'],
			['C', 'The lesson was explained by the teacher.', 'Salah. Was menunjukkan bentuk lampau, sedangkan kalimat asal menggunakan Simple Present.'],
			['D', 'The lesson is explaining by the teacher.', 'Salah. Setelah is pada passive voice harus menggunakan V3, bukan V-ing.'],
			['E', 'The lesson has explain by the teacher.', 'Salah. Has harus diikuti V3, dan pola ini tidak tepat untuk tense asal.']
		],
		'B',
		[
			'Objek kalimat aktif adalah the lesson.',
			'Pindahkan the lesson menjadi subjek kalimat pasif.',
			'Kalimat aktif menggunakan Simple Present, sehingga gunakan is + V3.',
			'Explain memiliki bentuk V3 yaitu explained.'
		],
		'Bentuk passive voice yang tepat adalah "The lesson is explained by the teacher."'
	),

	createQuestion(
		34,
		'passive-voice',
		'Passive Voice',
		'Choose the correct passive form of: "They built this bridge in 2020."',
		[
			['A', 'This bridge is built in 2020.', 'Salah. Is built merupakan Simple Present Passive, bukan bentuk lampau.'],
			['B', 'This bridge was built in 2020.', 'Benar. Simple Past Passive menggunakan was/were + V3.'],
			['C', 'This bridge has build in 2020.', 'Salah. Has harus diikuti V3, dan keterangan waktu spesifik 2020 tidak sesuai dengan bentuk ini.'],
			['D', 'This bridge will be built in 2020.', 'Salah. Will be built menunjukkan bentuk future.'],
			['E', 'This bridge built by them in 2020.', 'Salah. Kalimat pasif membutuhkan to be sebelum V3.']
		],
		'B',
		[
			'Objek kalimat aktif adalah this bridge.',
			'Keterangan waktu in 2020 menunjukkan kejadian masa lalu.',
			'Gunakan pola Simple Past Passive: Subject + was/were + V3.',
			'Build memiliki bentuk V3 yaitu built.'
		],
		'Bentuk yang tepat adalah "This bridge was built in 2020."'
	),

	createQuestion(
		35,
		'passive-voice',
		'Passive Voice',
		'Choose the correct passive form of: "The students are cleaning the classroom."',
		[
			['A', 'The classroom is cleaned by the students.', 'Salah. Ini merupakan Simple Present Passive, bukan Present Continuous Passive.'],
			['B', 'The classroom was being cleaned by the students.', 'Salah. Was being cleaned merupakan Past Continuous Passive.'],
			['C', 'The classroom is being cleaned by the students.', 'Benar. Present Continuous Passive menggunakan am/is/are + being + V3.'],
			['D', 'The classroom has been cleaned by the students.', 'Salah. Has been cleaned merupakan Present Perfect Passive.'],
			['E', 'The classroom will be cleaned by the students.', 'Salah. Will be cleaned merupakan Simple Future Passive.']
		],
		'C',
		[
			'Kalimat aktif menggunakan are cleaning, yaitu Present Continuous.',
			'Objek the classroom dipindahkan menjadi subjek.',
			'Pola Present Continuous Passive adalah am/is/are + being + V3.',
			'Clean memiliki bentuk V3 yaitu cleaned.'
		],
		'Present Continuous Passive menggunakan pola am/is/are + being + V3.'
	),

	createQuestion(
		36,
		'passive-voice',
		'Passive Voice',
		'Choose the correct passive form of: "She has written the report."',
		[
			['A', 'The report has been written by her.', 'Benar. Present Perfect Passive menggunakan has/have + been + V3.'],
			['B', 'The report is written by her.', 'Salah. Ini merupakan Simple Present Passive.'],
			['C', 'The report was written by her.', 'Salah. Ini merupakan Simple Past Passive.'],
			['D', 'The report has wrote by her.', 'Salah. Setelah has harus menggunakan been sebelum V3 dalam pola passive voice.'],
			['E', 'The report is being written by her.', 'Salah. Ini merupakan Present Continuous Passive.']
		],
		'A',
		[
			'Kalimat aktif menggunakan has written, yaitu Present Perfect.',
			'Objek the report menjadi subjek kalimat pasif.',
			'Pola Present Perfect Passive adalah has/have + been + V3.',
			'Write memiliki bentuk V3 yaitu written.'
		],
		'Bentuk Present Perfect Passive adalah "The report has been written by her."'
	),

	createQuestion(
		37,
		'passive-voice',
		'Passive Voice',
		'Choose the correct passive form of: "The committee will announce the result tomorrow."',
		[
			['A', 'The result is announced tomorrow.', 'Salah. Ini merupakan Simple Present Passive.'],
			['B', 'The result was announced tomorrow.', 'Salah. Was menunjukkan masa lalu, sedangkan tomorrow menunjukkan masa depan.'],
			['C', 'The result will be announced tomorrow.', 'Benar. Simple Future Passive menggunakan will be + V3.'],
			['D', 'The result will announced tomorrow.', 'Salah. Setelah will harus ada be sebelum V3 dalam passive voice.'],
			['E', 'The result has been announced tomorrow.', 'Salah. Pola Present Perfect tidak sesuai dengan keterangan waktu tomorrow.']
		],
		'C',
		[
			'Keterangan tomorrow menunjukkan waktu yang akan datang.',
			'Objek the result dipindahkan menjadi subjek.',
			'Pola Simple Future Passive adalah Subject + will be + V3.',
			'Announce memiliki bentuk V3 yaitu announced.'
		],
		'Simple Future Passive menggunakan pola will be + V3.'
	),

	createQuestion(
		38,
		'passive-voice',
		'Passive Voice',
		'Which sentence is written in passive voice?',
		[
			['A', 'My mother cooks dinner every evening.', 'Salah. Subjek my mother melakukan tindakan memasak.'],
			['B', 'The children play football after school.', 'Salah. Subjek the children melakukan tindakan bermain.'],
			['C', 'The window was broken by the strong wind.', 'Benar. Window menerima tindakan dan menggunakan was + V3.'],
			['D', 'He writes a letter to his friend.', 'Salah. Subjek he melakukan tindakan menulis.'],
			['E', 'They are watching a movie.', 'Salah. Subjek they melakukan tindakan menonton.']
		],
		'C',
		[
			'Periksa apakah subjek melakukan atau menerima tindakan.',
			'Pada kalimat C, the window menerima tindakan was broken.',
			'Pola was + V3 menunjukkan passive voice dalam Simple Past.'
		],
		'"The window was broken by the strong wind" merupakan kalimat passive voice.'
	),

	createQuestion(
		39,
		'passive-voice',
		'Passive Voice',
		'What is the correct past participle (V3) of the verb "choose"?',
		[
			['A', 'Chooses', 'Salah. Chooses merupakan bentuk Simple Present untuk subjek orang ketiga tunggal.'],
			['B', 'Choosing', 'Salah. Choosing merupakan bentuk V-ing.'],
			['C', 'Chose', 'Salah. Chose merupakan bentuk Verb 2.'],
			['D', 'Chosen', 'Benar. Bentuk V1 choose, V2 chose, dan V3 chosen.'],
			['E', 'Choosed', 'Salah. Choose merupakan irregular verb sehingga bentuk lampau dan V3-nya tidak menggunakan akhiran -ed.']
		],
		'D',
		[
			'Passive voice membutuhkan Verb 3 setelah to be.',
			'Choose merupakan irregular verb.',
			'Bentuknya adalah choose (V1), chose (V2), dan chosen (V3).'
		],
		'Bentuk Verb 3 dari choose adalah chosen.'
	),

	createQuestion(
		40,
		'passive-voice',
		'Passive Voice',
		'Choose the correct passive form of: "People speak English in many countries."',
		[
			['A', 'English spoke in many countries.', 'Salah. Kalimat ini tidak memiliki to be dan spoke merupakan V2.'],
			['B', 'English is spoken in many countries.', 'Benar. English menjadi subjek, kemudian menggunakan is + V3.'],
			['C', 'English was speaking in many countries.', 'Salah. Was speaking merupakan bentuk aktif Past Continuous dan tidak tepat untuk kalimat ini.'],
			['D', 'English are spoken in many countries.', 'Salah. English diperlakukan sebagai subjek tunggal sehingga menggunakan is.'],
			['E', 'English has speak in many countries.', 'Salah. Has harus diikuti been dan V3 dalam Present Perfect Passive.']
		],
		'B',
		[
			'Objek kalimat aktif adalah English.',
			'Pindahkan English menjadi subjek kalimat pasif.',
			'Kalimat asal menggunakan Simple Present, sehingga gunakan is + V3.',
			'Speak memiliki bentuk V3 yaitu spoken.'
		],
		'Bentuk passive voice yang tepat adalah "English is spoken in many countries."'
	)
];
