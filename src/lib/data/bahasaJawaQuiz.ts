
export type BahasaJawaQuizOption = {
	key: 'A' | 'B' | 'C' | 'D' | 'E';
	text: string;
	explanation: string;
};

export type BahasaJawaQuizQuestion = {
	id: number;
	topic: 'macapat' | 'cerkak' | 'pariwara';
	topicLabel: string;
	question: string;
	options: BahasaJawaQuizOption[];
	correctAnswer: BahasaJawaQuizOption['key'];
	solution: string[];
	conclusion: string;
};

function option(
	key: BahasaJawaQuizOption['key'],
	text: string,
	correct: boolean,
	reason: string
): BahasaJawaQuizOption {
	return {
		key,
		text,
		explanation: `${correct ? 'Bener' : 'Kliru'}, amarga ${reason}`
	};
}

function question(
	id: number,
	topic: BahasaJawaQuizQuestion['topic'],
	questionText: string,
	options: BahasaJawaQuizOption[],
	correctAnswer: BahasaJawaQuizOption['key'],
	solution: string[],
	conclusion: string
): BahasaJawaQuizQuestion {
	return {
		id,
		topic,
		topicLabel:
			topic === 'macapat'
				? 'Macapat'
				: topic === 'cerkak'
					? 'Cerkak'
					: 'Pariwara',
		question: questionText,
		options,
		correctAnswer,
		solution,
		conclusion
	};
}

export const bahasaJawaQuiz: BahasaJawaQuizQuestion[] = [
	// =====================================================
	// BAB 1 — MACAPAT
	// =====================================================

	question(
		1,
		'macapat',
		'Serat Wedhatama yaiku serat kang ngandhut piwulang luhur kanggo mbangun budi pakarti utawa tumindak utama manungsa. Serat iki anggitane ...',
		[
			option('A', 'K.G.P.A.A. Sri Mangkunegara IV', true, 'Serat Wedhatama pancen anggitane K.G.P.A.A. Sri Mangkunegara IV.'),
			option('B', 'Ranggawarsita', false, 'Ranggawarsita misuwur minangka panganggit Serat Kalatidha, dudu Serat Wedhatama.'),
			option('C', 'Yasadipura I', false, 'Yasadipura I dudu panganggit Serat Wedhatama.'),
			option('D', 'Ki Hajar Dewantara', false, 'Ki Hajar Dewantara misuwur ing babagan pendhidhikan, dudu panganggit Serat Wedhatama.'),
			option('E', 'Mangkunegara I', false, 'Serat Wedhatama anggitane Mangkunegara IV, dudu Mangkunegara I.')
		],
		'A',
		[
			'Serat Wedhatama mujudake salah siji karya sastra Jawa kang ngemot piwulang luhur.',
			'Panganggit Serat Wedhatama yaiku K.G.P.A.A. Sri Mangkunegara IV.'
		],
		'Mula, Serat Wedhatama minangka karya sastra piwulang anggitane K.G.P.A.A. Sri Mangkunegara IV.'
	),

	question(
		2,
		'macapat',
		'Saben tembang macapat nduweni paugeran kang dadi pambeda antarane tembang siji lan sijine. Paugeran kang ngatur cacahing wanda saben sagatra diarani ...',
		[
			option('A', 'Guru gatra', false, 'Guru gatra ngatur cacahing gatra saben sapada, dudu cacahing wanda.'),
			option('B', 'Guru lagu', false, 'Guru lagu ngatur swara vokal ing pungkasan saben gatra.'),
			option('C', 'Guru wilangan', true, 'Guru wilangan nduweni teges cacahing wanda saben sagatra.'),
			option('D', 'Purwakanthi', false, 'Purwakanthi yaiku runtuting swara utawa tembung kang nuwuhake kaendahan basa.'),
			option('E', 'Pupuh', false, 'Pupuh minangka perangan tembang, dudu paugeran cacahing wanda.')
		],
		'C',
		[
			'Guru wilangan minangka paugeran kang nemtokake cacahing wanda saben gatra.',
			'Guru gatra lan guru lagu nduweni teges kang beda karo guru wilangan.'
		],
		'Guru wilangan yaiku cacahing wanda saben sagatra.'
	),

	question(
		3,
		'macapat',
		'Serat Wedhatama dumadi saka limang pupuh kanthi gunggung 100 pada. Ing ngisor iki kang kalebu pupuh sajrone Serat Wedhatama yaiku ...',
		[
			option('A', 'Pangkur, Sinom, lan Pocung', true, 'Pangkur, Sinom, lan Pocung kalebu pupuh sajrone Serat Wedhatama.'),
			option('B', 'Asmaradana, Durma, lan Mijil', false, 'Telung tembang kasebut ora kalebu pupuh Serat Wedhatama.'),
			option('C', 'Maskumambang, Megatruh, lan Gambuh', false, 'Maskumambang lan Megatruh ora kalebu pupuh Serat Wedhatama.'),
			option('D', 'Dhandhanggula, Mijil, lan Kinanthi', false, 'Dhandhanggula lan Mijil ora kalebu pupuh Serat Wedhatama.'),
			option('E', 'Durma, Pocung, lan Asmaradana', false, 'Durma lan Asmaradana ora kalebu pupuh Serat Wedhatama.')
		],
		'A',
		[
			'Serat Wedhatama dumadi saka limang pupuh lan 100 pada.',
			'Pupuh kang nyusun Serat Wedhatama yaiku Pangkur, Sinom, Pocung, Gambuh, lan Kinanthi.'
		],
		'Pangkur, Sinom, lan Pocung kalebu limang pupuh sajrone Serat Wedhatama.'
	),

	question(
		4,
		'macapat',
		'Tembang Sinom nggambarake uripe manungsa nalika isih enom lan mbutuhake tuntunan saka wong tuwa. Watak tembang Sinom kang trep yaiku ...',
		[
			option('A', 'Sereng lan tegas', false, 'Watak sereng lan tegas luwih cocog kanggo tembang Pangkur.'),
			option('B', 'Sumeh lan gembira utawa seneng', true, 'Tembang Sinom nduweni watak sumeh lan gembira utawa seneng.'),
			option('C', 'Sedhih lan nelangsa', false, 'Watak sedhih lan nelangsa luwih cocog karo Maskumambang.'),
			option('D', 'Galak lan nesu', false, 'Watak galak lan nesu luwih cocog karo Durma.'),
			option('E', 'Susah lan karantaranta', false, 'Watak susah lan karantaranta luwih cocog karo Megatruh.')
		],
		'B',
		[
			'Tembang Sinom nggambarake mangsa enom sajrone uripe manungsa.',
			'Watak tembang Sinom yaiku sumeh lan gembira utawa seneng.'
		],
		'Tembang Sinom nduweni watak sumeh lan gembira.'
	),

	question(
		5,
		'macapat',
		'Nalika ana tangga teparo kang nandhang kasusahan, kita becik menehi pitulungan kanthi ikhlas. Piwulang kaya mangkono nuduhake tumindak kang becik ing urip bebrayan, yaiku ...',
		[
			option('A', 'Nggedhekake rasa umuk', false, 'Rasa umuk ndadekake manungsa rumangsa luwih unggul tinimbang wong liya.'),
			option('B', 'Ngadoh saka tangga teparo', false, 'Ngadoh saka tangga teparo ora nuduhake rasa paseduluran.'),
			option('C', 'Ngluhurake drajat dhewe', false, 'Ngluhurake drajat dhewe ora padha karo menehi pitulungan kanthi ikhlas.'),
			option('D', 'Tulung-tinulung lan njaga paseduluran', true, 'Tulung-tinulung minangka wujud rasa tresna lan paseduluran ing bebrayan.'),
			option('E', 'Ngarep-arep piwales saka wong liya', false, 'Pitulungan kang becik ditindakake kanthi ikhlas, ora mung ngarep-arep piwales.')
		],
		'D',
		[
			'Urip bebrayan mbutuhake rasa tepa slira lan gelem tulung-tinulung.',
			'Menehi pitulungan kanthi ikhlas bisa njaga kerukunan karo tangga teparo.'
		],
	'Tulung-tinulung kanthi ikhlas minangka tumindak becik sajrone urip bebrayan.'
	),

	question(
		6,
		'macapat',
		'Piwulang luhur sajrone tembang macapat bisa ditindakake ing urip saben dina. Ing ngisor iki tumindak kang ora cocog karo piwulang luhur yaiku ...',
		[
			option('A', 'Ngudi ilmu kanthi temen', false, 'Ngudi ilmu kanthi temen minangka tumindak becik kanggo nambah kawruh.'),
			option('B', 'Ngendhaleni hawa nepsu', false, 'Ngendhaleni hawa nepsu minangka salah siji tumindak kang becik.'),
			option('C', 'Ngajeni wong tuwa lan guru', false, 'Ngajeni wong tuwa lan guru nuduhake budi pakarti kang luhur.'),
			option('D', 'Nggunakake kawruh kanggo kabecikan', false, 'Kawruh becik digunakake kanggo tumindak kang migunani.'),
			option('E', 'Nindakake tumindak ala kanggo nguntungake awake dhewe', true, 'Tumindak ala kanggo kapentingan pribadi ora cocog karo piwulang luhur.')
		],
		'E',
		[
			'Piwulang luhur ngajari manungsa supaya nduweni budi pakarti kang becik.',
			'Manungsa kudu ngudi ilmu, ngendhaleni hawa nepsu, lan tumindak migunani tumrap liyan.'
		],
		'Tumindak ala kanggo kapentingan pribadi ora cocog karo piwulang luhur.'
	),

	question(
		7,
		'macapat',
		'Tembang Pangkur kerep digunakake kanggo nggambarake piwulang supaya manungsa bisa ngendhaleni hawa nepsu lan tumindak kanthi tegas. Watak tembang Pangkur yaiku ...',
		[
			option('A', 'Luwes lan ngresepake', false, 'Watak luwes lan ngresepake minangka watake Dhandhanggula.'),
			option('B', 'Sengsem lan prihatin', false, 'Watak sengsem, sedhih, lan prihatin luwih cocog karo Asmaradana.'),
			option('C', 'Sereng lan tegas', true, 'Tembang Pangkur nduweni watak sereng lan tegas.'),
			option('D', 'Sedhih lan nelangsa', false, 'Watak sedhih lan nelangsa luwih cocog karo Maskumambang.'),
			option('E', 'Kendhon lan sembrana', false, 'Watak kendhon lan sembrana luwih cocog karo Pocung.')
		],
		'C',
		[
			'Tembang Pangkur kalebu salah siji tembang macapat.',
			'Watak tembang Pangkur yaiku sereng lan tegas.'
		],
		'Pangkur nduweni watak sereng lan tegas.'
	),

	question(
		8,
		'macapat',
		'Nalika maca tembang macapat, swara vokal ing pungkasan saben gatra kudu digatekake. Paugeran kang ngatur swara vokal ing pungkasan gatra diarani ...',
		[
			option('A', 'Guru gatra', false, 'Guru gatra ngatur cacahing gatra saben sapada.'),
			option('B', 'Guru wilangan', false, 'Guru wilangan ngatur cacahing wanda saben sagatra.'),
			option('C', 'Guru lagu', true, 'Guru lagu ngatur swara vokal ing pungkasan saben gatra.'),
			option('D', 'Pada', false, 'Pada minangka sapada tembang kang dumadi saka sawetara gatra.'),
			option('E', 'Purwakanthi', false, 'Purwakanthi minangka runtuting swara utawa tembung kanggo nambah kaendahan basa.')
		],
		'C',
		[
			'Guru lagu minangka salah siji paugeran tembang macapat.',
			'Guru lagu nemtokake swara vokal ing pungkasan saben gatra.'
		],
		'Guru lagu yaiku paugeran swara vokal ing pungkasan gatra.'
	),

	question(
		9,
		'macapat',
		'Tembang Dhandhanggula kerep digunakake kanggo nggambarake rasa seneng lan kahanan kang nyenengake. Miturut materi, watak tembang Dhandhanggula yaiku ...',
		[
			option('A', 'Sereng lan tegas', false, 'Watak sereng lan tegas minangka watake Pangkur.'),
			option('B', 'Luwes lan ngresepake', true, 'Watak Dhandhanggula yaiku luwes lan ngresepake.'),
			option('C', 'Galak lan nantang', false, 'Watak galak lan nantang luwih cocog karo Durma.'),
			option('D', 'Susah lan karantaranta', false, 'Watak susah lan karantaranta minangka watake Megatruh.'),
			option('E', 'Sedhih lan nelangsa', false, 'Watak sedhih lan nelangsa minangka watake Maskumambang.')
		],
		'B',
		[
			'Tembang Dhandhanggula nduweni watak kang luwes.',
			'Watak kang kasebut ing materi yaiku luwes lan ngresepake.'
		],
		'Dhandhanggula nduweni watak luwes lan ngresepake.'
	),

	question(
		10,
		'macapat',
		'Sajrone tembang macapat, guru gatra dadi salah siji paugeran kang kudu digatekake. Guru gatra nduweni teges ...',
		[
			option('A', 'Cacahing wanda saben sagatra', false, 'Cacahing wanda saben sagatra diarani guru wilangan.'),
			option('B', 'Swara vokal ing pungkasan gatra', false, 'Swara vokal ing pungkasan gatra diarani guru lagu.'),
			option('C', 'Cacahing gatra saben sapada', true, 'Guru gatra nduweni teges cacahing gatra saben sapada.'),
			option('D', 'Cacahing tembung saben pada', false, 'Guru gatra ora nemtokake cacahing tembung saben pada.'),
			option('E', 'Cacahing pada saben pupuh', false, 'Guru gatra ora nemtokake cacahing pada saben pupuh.')
		],
		'C',
		[
			'Saben tembang macapat nduweni paugeran guru gatra.',
			'Guru gatra nemtokake cacahing gatra sajrone sapada.'
		],
		'Guru gatra yaiku cacahing gatra saben sapada.'
	),

	question(
		11,
		'macapat',
		'Purwakanthi digunakake ing karya sastra Jawa supaya ukara utawa tembang nduweni swara kang runtut lan endah. Mula, purwakanthi bisa ditegesi ...',
		[
			option('A', 'Paugeran cacahing gatra', false, 'Paugeran cacahing gatra yaiku guru gatra.'),
			option('B', 'Runtuting swara utawa tembung', true, 'Purwakanthi gegayutan karo runtuting swara utawa tembung.'),
			option('C', 'Paugeran cacahing wanda', false, 'Paugeran cacahing wanda yaiku guru wilangan.'),
			option('D', 'Pungkasaning crita', false, 'Pungkasaning crita kalebu perangan struktur crita, dudu purwakanthi.'),
			option('E', 'Tembung kang nduweni teges kosok balen', false, 'Tembung kosok balen ora dadi teges purwakanthi.')
		],
		'B',
		[
			'Purwakanthi kalebu unsur kaendahan basa sajrone karya sastra Jawa.',
			'Runtuting swara utawa tembung bisa ndadekake ukara luwih endah nalika diwaca utawa dirungokake.'
		],
		'Purwakanthi yaiku runtuting swara utawa tembung kang nuwuhake kaendahan basa.'
	),

	question(
		12,
		'macapat',
		'Tembang macapat nduweni paugeran kang beda-beda. Yen sawijining tembang nduweni guru gatra pitu, tegese saben sapada tembang kasebut dumadi saka ...',
		[
			option('A', 'Pitu wanda', false, 'Pitu wanda ora padha karo cacahing gatra.'),
			option('B', 'Pitu tembung', false, 'Guru gatra ora nemtokake cacahing tembung.'),
			option('C', 'Pitu gatra', true, 'Guru gatra pitu tegese saben sapada dumadi saka pitung gatra.'),
			option('D', 'Pitu pada', false, 'Guru gatra ora nemtokake cacahing pada.'),
			option('E', 'Pitu pupuh', false, 'Pupuh minangka perangan kang luwih gedhe tinimbang gatra.')
		],
		'C',
		[
			'Guru gatra nemtokake cacahing gatra sajrone sapada.',
			'Yen guru gatrane pitu, saben sapada dumadi saka pitung gatra.'
		],
		'Guru gatra pitu ateges ana pitung gatra saben sapada.'
	),

	question(
		13,
		'macapat',
		'Tembang Kinanthi nduweni gegayutan karo tuntunan lan rasa tresna. Watak tembang Kinanthi kang trep yaiku ...',
		[
			option('A', 'Seneng, asih, lan tresna', true, 'Tembang Kinanthi nduweni watak seneng, asih, lan tresna.'),
			option('B', 'Galak, nantang, lan nesu', false, 'Watak galak lan nesu luwih cocog karo Durma.'),
			option('C', 'Sedhih lan nelangsa', false, 'Watak sedhih lan nelangsa luwih cocog karo Maskumambang.'),
			option('D', 'Sereng lan tegas', false, 'Watak sereng lan tegas minangka watake Pangkur.'),
			option('E', 'Susah lan karantaranta', false, 'Watak susah lan karantaranta minangka watake Megatruh.')
		],
		'A',
		[
			'Tembang Kinanthi nggambarake rasa tresna lan tuntunan.',
			'Watak Kinanthi yaiku seneng, asih, lan tresna.'
		],
		'Kinanthi nduweni watak seneng, asih, lan tresna.'
	),

	question(
		14,
		'macapat',
		'Ing sajrone karya sastra Jawa, tembung garba bisa ditemokake minangka salah siji wujud pangrimbag tembung. Tembung garba yaiku ...',
		[
			option('A', 'Tembung kang diwaca kanthi swara seru', false, 'Swara seru ora dadi teges tembung garba.'),
			option('B', 'Gabungan rong tembung utawa luwih kang diringkes', true, 'Tembung garba dumadi saka gabungan tembung kang diringkes dadi siji.'),
			option('C', 'Tembung kang nduweni teges kosok balen', false, 'Tembung kosok balen nduweni teges kang walikan.'),
			option('D', 'Tembung kang mung dumadi saka siji wanda', false, 'Cacahing wanda ora dadi paugeran tembung garba.'),
			option('E', 'Tembung kang digunakake ing pungkasan ukara', false, 'Panggonan tembung ing ukara ora dadi teges tembung garba.')
		],
		'B',
		[
			'Tembung garba minangka salah siji wujud tembung sajrone basa Jawa.',
			'Tembung garba dumadi saka gabungan tembung kang diringkes.'
		],
		'Tembung garba yaiku gabungan tembung kang diringkes dadi siji.'
	),

	question(
		15,
		'macapat',
		'Serat Wulang Sunu, Serat Tripama, Serat Kalatidha, lan Serat Sasana Sunu kalebu karya sastra Jawa kang ngemot piwulang. Bab kang bisa dijupuk saka karya-karya kasebut yaiku ...',
		[
			option('A', 'Piwulang kanggo mbangun budi pakarti', true, 'Karya sastra piwulang ngemot tuntunan tumindak lan budi pakarti.'),
			option('B', 'Pituduh kanggo nggawe piranti elektronik', false, 'Pituduh nggawe piranti elektronik ora dadi ancas karya sastra piwulang.'),
			option('C', 'Tata cara dagang ing pasar', false, 'Tata cara dagang ora dadi pokok piwulang kang dimaksud.'),
			option('D', 'Paugeran dolanan tradhisional', false, 'Paugeran dolanan tradhisional ora dadi ancas utama karya-karya kasebut.'),
			option('E', 'Cara nggawe pariwara dagangan', false, 'Cara nggawe pariwara kalebu materi pariwara, dudu piwulang serat kasebut.')
		],
		'A',
		[
			'Karya sastra piwulang ngemot pitutur kang bisa dadi tuntunan urip.',
			'Piwulang kasebut bisa digunakake kanggo mbangun budi pakarti kang becik.'
		],
		'Karya sastra piwulang nduweni ancas menehi tuntunan supaya manungsa nduweni budi pakarti kang luhur.'
	),

	// =====================================================
	// BAB 2 — CERKAK
	// =====================================================

	question(
		16,
		'cerkak',
		'Cerkak minangka salah siji karya sastra Jawa kang nyritakake sawijining kedadeyan kanthi ringkes. Cerkak iku cekakan saka ...',
		[
			option('A', 'Crita rakyat', false, 'Crita rakyat minangka jinis crita tradhisional, dudu cekakan cerkak.'),
			option('B', 'Crita cekak', true, 'Cerkak minangka cekakan saka crita cekak.'),
			option('C', 'Crita karangan', false, 'Crita karangan ora dadi teges cekakan cerkak.'),
			option('D', 'Crita kasunyatan', false, 'Crita kasunyatan ora dadi teges cekakan cerkak.'),
			option('E', 'Crita kawruh', false, 'Crita kawruh ora dadi teges cekakan cerkak.')
		],
		'B',
		[
			'Cerkak kalebu karya sastra awujud prosa.',
			'Cerkak nyritakake kedadeyan kanthi ringkes lan ora dawa.'
		],
		'Cerkak yaiku cekakan saka crita cekak.'
	),

	question(
		17,
		'cerkak',
		'Ing wiwitan crita, panganggit biasane ngenalake paraga, papan, wektu, lan kahanan kang dadi wiwitan kedadeyan. Perangan struktur cerkak kasebut diarani ...',
		[
			option('A', 'Komplikasi', false, 'Komplikasi minangka perangan wiwit tuwuhe konflik.'),
			option('B', 'Evaluasi', false, 'Evaluasi minangka perangan kanggo menehi pambiji marang konflik.'),
			option('C', 'Orientasi', true, 'Orientasi ngenalake paraga, papan, wektu, lan kahanan wiwitan crita.'),
			option('D', 'Krisis', false, 'Krisis minangka perangan nalika konflik tekan puncake.'),
			option('E', 'Koda', false, 'Koda minangka perangan panutup kang ngemot piwulang utawa dudutan crita.')
		],
		'C',
		[
			'Struktur cerkak diwiwiti saka orientasi.',
			'Orientasi ngenalake paraga, latar, lan kahanan wiwitan sadurunge konflik tuwuh.'
		],
		'Orientasi minangka perangan pambuka kang ngenalake kahanan crita.'
	),

	question(
		18,
		'cerkak',
		'Nalika paraga utama wiwit nemoni masalah kang ndadekake lakuning crita saya ruwet, perangan kasebut diarani ...',
		[
			option('A', 'Orientasi', false, 'Orientasi minangka perangan pambuka crita.'),
			option('B', 'Komplikasi', true, 'Komplikasi minangka perangan nalika masalah utawa konflik wiwit tuwuh.'),
			option('C', 'Koda', false, 'Koda minangka perangan panutup crita.'),
			option('D', 'Pambuka', false, 'Pambuka kalebu perangan wiwitan, dudu tuwuhe konflik.'),
			option('E', 'Panutup', false, 'Panutup minangka perangan pungkasan crita.')
		],
		'B',
		[
			'Konflik dadi salah siji perangan wigati sajrone cerkak.',
			'Nalika masalah wiwit tuwuh, struktur kasebut diarani komplikasi.'
		],
		'Komplikasi minangka perangan nalika konflik wiwit tuwuh.'
	),

	question(
		19,
		'cerkak',
		'Sawise konflik tuwuh, paraga bisa ngalami kahanan kang ndadekake masalah saya ruwet lan tekan pucuking kedadeyan. Perangan nalika konflik tekan pucuke diarani ...',
		[
			option('A', 'Orientasi', false, 'Orientasi ngenalake kahanan wiwitan crita.'),
			option('B', 'Koda', false, 'Koda minangka panutup crita.'),
			option('C', 'Krisis', true, 'Krisis minangka perangan nalika konflik tekan pucuking kedadeyan.'),
			option('D', 'Pambuka', false, 'Pambuka ora nuduhake pucuking konflik.'),
			option('E', 'Pangenalan', false, 'Pangenalan kalebu perangan wiwitan crita.')
		],
		'C',
		[
			'Konflik sajrone cerkak bisa saya mundhak nganti tekan pucuke.',
			'Pucuking konflik kasebut diarani krisis.'
		],
		'Krisis minangka perangan nalika konflik tekan pucuking kedadeyan.'
	),

	question(
		20,
		'cerkak',
		'Unsur intrinsik cerkak yaiku unsur kang mbangun crita saka njero. Ing ngisor iki kang kalebu unsur intrinsik yaiku ...',
		[
			option('A', 'Latar, paraga, alur, lan tema', true, 'Latar, paraga, alur, lan tema minangka unsur kang mbangun crita saka njero.'),
			option('B', 'Riwayat urip panganggit lan kahanan sosial', false, 'Riwayat panganggit lan kahanan sosial kalebu unsur ekstrinsik.'),
			option('C', 'Kahanan ekonomi lan budaya masyarakat', false, 'Kahanan ekonomi lan budaya masyarakat kalebu unsur ekstrinsik.'),
			option('D', 'Panggonan panganggit nalika nulis', false, 'Panggonan panganggit nalika nulis ora dadi unsur intrinsik crita.'),
			option('E', 'Latar kulawarga panganggit', false, 'Latar kulawarga panganggit kalebu faktor saka njaba crita.')
		],
		'A',
		[
			'Unsur intrinsik minangka unsur kang mbangun crita saka njero.',
			'Unsur kasebut kalebu tema, paraga, watak, alur, latar, lan amanat.'
		],
		'Latar, paraga, alur, lan tema kalebu unsur intrinsik cerkak.'
	),

	question(
		21,
		'cerkak',
		'Saliyane unsur intrinsik, cerkak uga nduweni unsur ekstrinsik. Unsur ekstrinsik yaiku unsur kang ...',
		[
			option('A', 'Mbangun crita saka njero', false, 'Unsur kang mbangun crita saka njero diarani unsur intrinsik.'),
			option('B', 'Mung nyritakake watak paraga utama', false, 'Watak paraga minangka salah siji unsur intrinsik.'),
			option('C', 'Asale saka njaba crita lan bisa mengaruhi panganggit', true, 'Unsur ekstrinsik asale saka njaba crita, kayata kahanan sosial lan latar panganggit.'),
			option('D', 'Mung nerangake papan kedadeyan', false, 'Papan kedadeyan minangka latar kang kalebu unsur intrinsik.'),
			option('E', 'Nemtokake cacahing paragraf', false, 'Cacahing paragraf ora dadi teges unsur ekstrinsik.')
		],
		'C',
		[
			'Unsur ekstrinsik asal-usule saka njaba karya sastra.',
			'Kahanan sosial, budaya, lan latar panganggit bisa mengaruhi isi crita.'
		],
		'Unsur ekstrinsik yaiku unsur saka njaba crita kang bisa mengaruhi karya sastra.'
	),

	question(
		22,
		'cerkak',
		'Wacanen pethilan crita ing ngisor iki kanthi premati!\n\nSeno entuk beasiswa amarga sregep sinau. Ibune tansah menehi pitutur supaya Seno ora gumedhe lan gelem nuduhake kawruhe marang bocah-bocah kang ora bisa sekolah. Seno banjur mulang bocah-bocah ing lingkungane saben sore.\n\nPiwulang kang bisa dijupuk saka pethilan cerkak kasebut yaiku ...',
		[
			option('A', 'Kawruh mung kanggo ngunggulake awake dhewe', false, 'Seno nuduhake kawruhe marang bocah-bocah liyane, ora mung kanggo awake dhewe.'),
			option('B', 'Kasuksesan kudu digunakake kanggo tumindak kang migunani tumrap liyan', true, 'Seno nggunakake kawruh lan kasuksesane kanggo mbantu bocah-bocah ing lingkungane.'),
			option('C', 'Wong kang entuk beasiswa ora perlu sinau maneh', false, 'Seno tetep sregep lan gelem mulang bocah-bocah liyane.'),
			option('D', 'Nulungi wong liya kudu ngenteni dijaluk', false, 'Seno gelem nulungi bocah-bocah kanthi kesadharan dhewe.'),
			option('E', 'Kasuksesan mung gumantung saka bandha', false, 'Pethilan kasebut luwih negesake sregep sinau lan migunani tumrap liyan.')
		],
		'B',
		[
			'Seno entuk beasiswa amarga sregep sinau.',
			'Ibune menehi pitutur supaya Seno ora gumedhe lan gelem nuduhake kawruhe.',
			'Seno nindakake pitutur kasebut kanthi mulang bocah-bocah ing lingkungane.'
		],
		'Kawruh lan kasuksesan becik digunakake kanggo tumindak kang migunani tumrap liyan.'
	),

	question(
		23,
		'cerkak',
		'Wacanen pethilan crita cekak ing ngisor iki!\n\nTari kerep krungu crita manawa wit beringin ing cedhak omahe dienggoni makhluk alus. Nanging, Tari ora langsung percaya. Dheweke nganggep manawa crita kasebut kudu dibuktekake dhisik kanthi nalar lan kasunyatan.\n\nWatak Tari kang katon saka pethilan kasebut yaiku ...',
		[
			option('A', 'Gampang wedi lan percaya marang kabar', false, 'Tari ora langsung percaya marang crita kang durung kabukten.'),
			option('B', 'Seneng nyebar kabar tanpa bukti', false, 'Tari malah ora gelem percaya marang kabar tanpa bukti.'),
			option('C', 'Kritis lan nggunakake nalar', true, 'Tari mikir kanthi nalar lan ora gampang percaya marang perkara kang durung kabukten.'),
			option('D', 'Ora peduli marang lingkungan', false, 'Pethilan kasebut ora nuduhake yen Tari ora peduli marang lingkungan.'),
			option('E', 'Seneng medeni wong liya', false, 'Tari ora nyoba medeni wong liya kanthi crita kasebut.')
		],
		'C',
		[
			'Tari krungu crita ngenani wit beringin.',
			'Dheweke ora langsung percaya lan kepengin perkara kasebut dibuktekake.',
			'Tumindak kasebut nuduhake watak kritis lan nggunakake nalar.'
		],
		'Tari nduweni watak kritis amarga ora gampang percaya marang kabar tanpa bukti.'
	),

	question(
		24,
		'cerkak',
		'Ing sawijining cerkak ana ukara, “Wong-wong padha kerja bakti kanthi ati padha padhang.” Tegese unen-unen ati padha padhang ing ukara kasebut yaiku ...',
		[
			option('A', 'Atine wong-wong katon sumunar', false, 'Ukara kasebut ora nggambarake cahya saka ati kanthi teges salugune.'),
			option('B', 'Wong-wong padha nesu nalika kerja bakti', false, 'Ukara kasebut nuduhake swasana kang becik, dudu nesu.'),
			option('C', 'Wong-wong padha kerja kanthi rasa legawa lan seneng', true, 'Ati padha padhang minangka pralambang rasa legawa lan seneng nalika nindakake pakaryan bebarengan.'),
			option('D', 'Wong-wong padha ora gelem kerja', false, 'Pethilan kasebut nuduhake yen warga padha kerja bakti.'),
			option('E', 'Wong-wong padha saingan supaya menang', false, 'Ukara kasebut nggambarake kerukunan, dudu pasulayan utawa saingan.')
		],
		'C',
		[
			'Ukara kasebut nggunakake unen-unen kang nduweni teges entar.',
			'Athi padha padhang nggambarake rasa legawa lan seneng nalika bebarengan nindakake pakaryan.'
		],
		'Athi padha padhang ateges rasa legawa lan seneng, dudu cahya kang katon saka ati.'
	),

	question(
		25,
		'cerkak',
		'Wacanen pethilan crita cekak ing ngisor iki!\n\nMas Danang lagi wae kelangan pegaweyan. Sanajan pikirane kebak rasa kuwatir, saben mlebu omah dheweke tansah nuduhake pasuryan sumringah supaya bojone ora melu susah.\n\nWatak Mas Danang kang bisa dituladha yaiku ...',
		[
			option('A', 'Gampang nyerah nalika nemoni masalah', false, 'Mas Danang tetep ngupaya njaga kahanan kulawargane sanajan lagi nemoni masalah.'),
			option('B', 'Kuwat ati lan nggatekake katentremane kulawarga', true, 'Mas Danang nyoba tetep kuwat lan ora pengin bojone melu kuwatir.'),
			option('C', 'Ora gelem tanggung jawab marang kulawarga', false, 'Tumindake nuduhake yen dheweke nggatekake kahanan kulawargane.'),
			option('D', 'Seneng ndhelikake kabungahan saka wong liya', false, 'Pethilan kasebut nyritakake upayane Mas Danang njaga katentreman bojone.'),
			option('E', 'Ora gelem ngadhepi kasunyatan', false, 'Mas Danang tetep ngadhepi kahanan sanajan lagi nemoni kasusahan.')
		],
		'B',
		[
			'Mas Danang lagi nemoni masalah amarga kelangan pegaweyan.',
			'Dheweke tetep nyoba njaga katentreman bojone.',
			'Tumindak kasebut nuduhake kekuwatan ati lan rasa tanggung jawab marang kulawarga.'
		],
		'Mas Danang bisa dadi tuladha amarga kuwat ati lan nggatekake katentremane kulawarga.'
	),

	question(
		26,
		'cerkak',
		'Wacanen pethilan crita cekak ing ngisor iki!\n\nDarto nemokake kali ing desane saya reged amarga limbah pabrik. Dheweke nglumpukake bukti lan nglaporake perkara kasebut marang kantor lingkungan supaya ana tumindak kanggo ngatasi pencemaran.\n\nAdhedhasar pethilan kasebut, Darto bisa diarani ...',
		[
			option('A', 'Wong kang ora peduli marang lingkungan', false, 'Darto malah ngupayakake supaya pencemaran lingkungan bisa diatasi.'),
			option('B', 'Wong kang mung golek kawigaten', false, 'Darto nglumpukake bukti lan nglaporake masalah lingkungan.'),
			option('C', 'Agen pangowahan kang mbela hak masyarakat lan lingkungan', true, 'Darto tumindak kanggo nyurung owah-owahan lan njaga lingkungan.'),
			option('D', 'Wong kang seneng ngrusak alam', false, 'Darto nglawan tumindak kang ngrusak alam, dudu nindakake karusakan.'),
			option('E', 'Wong kang ora gelem ngrampungake masalah', false, 'Darto malah njupuk langkah kanggo ngatasi masalah pencemaran.')
		],
		'C',
		[
			'Darto nemokake masalah pencemaran kali.',
			'Dheweke nglumpukake bukti lan nglaporake marang pihak kang nduweni wewenang.',
			'Tumindak kasebut nuduhake kepedulian marang lingkungan lan masyarakat.'
		],
		'Darto dadi agen pangowahan amarga ngupayakake lingkungan kang luwih becik.'
	),

	question(
		27,
		'cerkak',
		'Yen panganggit nyritakake kedadeyan kanthi nggunakake tembung “aku” minangka paraga kang ngalami kedadeyan kasebut, sudut pandang kang digunakake yaiku ...',
		[
			option('A', 'Sudut pandang wong kapisan', true, 'Tembung “aku” nuduhake yen crita dicritakake saka sudut pandang wong kapisan.'),
			option('B', 'Sudut pandang wong katelu', false, 'Sudut pandang wong katelu biasane nggunakake tembung “dheweke” utawa nyebut jeneng paraga.'),
			option('C', 'Sudut pandang panganggit njaba', false, 'Pethilan kasebut nuduhake paraga “aku” kang melu ngalami kedadeyan.'),
			option('D', 'Sudut pandang pamaca', false, 'Pamaca ora dadi sudut pandang panganggit ing crita kasebut.'),
			option('E', 'Sudut pandang campuran tanpa paraga', false, 'Panganggone tembung “aku” nuduhake sudut pandang wong kapisan.')
		],
		'A',
		[
			'Sudut pandang nuduhake cara panganggit nyritakake kedadeyan.',
			'Tembung “aku” nuduhake yen panganggit nggunakake sudut pandang wong kapisan.'
		],
		'Panganggone tembung “aku” nuduhake sudut pandang wong kapisan.'
	),

	question(
		28,
		'cerkak',
		'Ing sajrone cerkak, amanat minangka salah siji unsur kang wigati. Amanat yaiku ...',
		[
			option('A', 'Papan dumadine kedadeyan', false, 'Papan dumadine kedadeyan diarani latar panggonan.'),
			option('B', 'Pesen utawa piwulang kang arep diwedharake panganggit', true, 'Amanat minangka pesen utawa piwulang kang bisa dijupuk saka crita.'),
			option('C', 'Wong kang nindakake kedadeyan', false, 'Wong kang nindakake kedadeyan diarani paraga.'),
			option('D', 'Urutan kedadeyan sajrone crita', false, 'Urutan kedadeyan sajrone crita diarani alur.'),
			option('E', 'Gagasan pokok kang dadi dhasar crita', false, 'Gagasan pokok kang dadi dhasar crita diarani tema.')
		],
		'B',
		[
			'Amanat bisa ditemokake saka tumindak lan kedadeyan kang dialami paraga.',
			'Amanat ngemot pesen kang bisa ditrapake ing urip saben dina.'
		],
		'Amanat yaiku pesen utawa piwulang kang bisa dijupuk saka cerkak.'
	),

	question(
		29,
		'cerkak',
		'Ing sawijining crita, paraga utama tansah nulungi kanca-kancane tanpa ngarep-arep piwales. Saka tumindak kasebut, watak paraga utama yaiku ...',
		[
			option('A', 'Sombong', false, 'Paraga kang sombong biasane rumangsa luwih unggul tinimbang wong liya.'),
			option('B', 'Iri ati', false, 'Tumindak nulungi tanpa ngarep-arep piwales ora nuduhake rasa iri ati.'),
			option('C', 'Loma lan tulus', true, 'Geleg nulungi tanpa ngarep-arep piwales nuduhake watak loma lan tulus.'),
			option('D', 'Dhemen padu', false, 'Tumindak kasebut ora nuduhake yen paraga seneng padu.'),
			option('E', 'Gumedhe', false, 'Paraga kang nulungi kanthi tulus ora nuduhake watak gumedhe.')
		],
		'C',
		[
			'Watak paraga bisa dimangerteni saka tumindak lan pangucape.',
			'Paraga kang gelem nulungi tanpa ngarep-arep piwales nuduhake sipat loma lan tulus.'
		],
		'Watak loma lan tulus katon saka tumindak nulungi tanpa pamrih.'
	),

	// =====================================================
	// BAB 3 — PARIWARA
	// =====================================================

	question(
		30,
		'pariwara',
		'Pariwara minangka salah siji sarana kanggo menehi informasi marang masyarakat. Salah siji ancas utama pariwara yaiku ...',
		[
			option('A', 'Ndhelikake informasi saka masyarakat', false, 'Pariwara nduweni ancas menehi informasi, dudu ndhelikake informasi.'),
			option('B', 'Ngajak utawa mbujuk masyarakat supaya nindakake sawijining tumindak', true, 'Pariwara nduweni sipat persuasif, yaiku ngajak utawa mbujuk pamaca.'),
			option('C', 'Nggawe pamaca bingung', false, 'Pariwara kang becik kudu cetha lan gampang dimangerteni.'),
			option('D', 'Nyritakake pengalaman pribadi kanthi dawa', false, 'Pariwara ora padha karo crita pengalaman pribadi.'),
			option('E', 'Ngganti kabeh kabudayan masyarakat', false, 'Pariwara ora nduweni ancas ngganti kabeh kabudayan masyarakat.')
		],
		'B',
		[
			'Pariwara digunakake kanggo ngandharake informasi utawa nawakake sawijining barang lan jasa.',
			'Sipat persuasif ndadekake pariwara bisa ngajak pamaca supaya nindakake tumindak tartamtu.'
		],
		'Pariwara nduweni sipat persuasif amarga ngemot ajakan utawa bujukan marang pamaca.'
	),

	question(
		31,
		'pariwara',
		'Pariwara bisa diperang adhedhasar isine. Pariwara kang isine ngajak masyarakat supaya njaga kabersihan lingkungan kalebu jinis pariwara ...',
		[
			option('A', 'Dagang utawa produk', false, 'Pariwara dagang utawa produk nduweni ancas nawakake barang utawa jasa.'),
			option('B', 'Panjaluk', false, 'Pariwara panjaluk ngemot panyuwunan utawa kabutuhan tartamtu.'),
			option('C', 'Layanan masyarakat', true, 'Ajakan njaga kabersihan lingkungan kalebu pariwara layanan masyarakat.'),
			option('D', 'Pengumuman dagang', false, 'Pethilan kasebut ora nawakake barang dagangan.'),
			option('E', 'Promosi pribadi', false, 'Ajakan njaga lingkungan nduweni ancas kanggo kapentingan masyarakat.')
		],
		'C',
		[
			'Pariwara layanan masyarakat ngemot informasi utawa ajakan kang migunani tumrap masyarakat.',
			'Njaga kabersihan lingkungan minangka kapentingan bebarengan.'
		],
		'Ajakan njaga kabersihan lingkungan kalebu pariwara layanan masyarakat.'
	),

	question(
		32,
		'pariwara',
		'Pariwara kang tujuwane kanggo nawakake barang utawa jasa supaya bisa narik kawigaten lan nambah dodolan kalebu pariwara ...',
		[
			option('A', 'Nonkomersial', false, 'Pariwara nonkomersial ora nduweni ancas utama kanggo ngasilake bathi.'),
			option('B', 'Komersial', true, 'Pariwara komersial nduweni ancas nawakake barang utawa jasa kanggo entuk bathi.'),
			option('C', 'Layanan masyarakat', false, 'Pariwara layanan masyarakat luwih ngutamakake kapentingan umum.'),
			option('D', 'Pengumuman', false, 'Pengumuman menehi pawarta, ora mesthi nduweni ancas dodolan.'),
			option('E', 'Panjaluk', false, 'Pariwara panjaluk ngemot panyuwunan, dudu nawakake produk kanggo dodolan.')
		],
		'B',
		[
			'Pariwara komersial gegayutan karo kegiatan nawakake barang utawa jasa.',
			'Ancas utamane yaiku narik kawigaten calon konsumen lan nambah dodolan.'
		],
		'Pariwara komersial nduweni ancas kanggo kapentingan dagang lan ngasilake bathi.'
	),

	question(
		33,
		'pariwara',
		'Pariwara kang digawe kanggo menehi pawarta ngenani kegiyatan utawa kedadeyan tartamtu marang masyarakat kalebu jinis pariwara ...',
		[
			option('A', 'Pengumuman', true, 'Pariwara pengumuman digunakake kanggo menehi pawarta marang masyarakat.'),
			option('B', 'Produk', false, 'Pariwara produk digunakake kanggo nawakake barang utawa jasa.'),
			option('C', 'Dagang', false, 'Pariwara dagang nduweni ancas promosi barang utawa jasa.'),
			option('D', 'Panjaluk barang', false, 'Pariwara panjaluk ngemot panyuwunan barang utawa kabutuhan.'),
			option('E', 'Layanan masyarakat', false, 'Pariwara layanan masyarakat ngemot ajakan utawa informasi kanggo kapentingan umum.')
		],
		'A',
		[
			'Pariwara pengumuman ngemot pawarta ngenani sawijining perkara.',
			'Pawarta kasebut bisa awujud informasi kegiyatan utawa kedadeyan tartamtu.'
		],
		'Pariwara pengumuman digunakake kanggo ngandharake pawarta marang masyarakat.'
	),

	question(
		34,
		'pariwara',
		'Adhedhasar medhiane, pariwara bisa awujud pariwara cithak lan elektronik. Ing ngisor iki kang kalebu pariwara elektronik yaiku ...',
		[
			option('A', 'Poster ing tembok', false, 'Poster kang dicithak kalebu pariwara cithak.'),
			option('B', 'Brosur kang disebarake', false, 'Brosur kalebu media cithak.'),
			option('C', 'Iklan kang ditayangake ing televisi', true, 'Televisi minangka media elektronik kanggo nyiarake pariwara.'),
			option('D', 'Leaflet ing papan pengumuman', false, 'Leaflet kalebu media cithak.'),
			option('E', 'Spanduk ing pinggir dalan', false, 'Spanduk kalebu media cithak.')
		],
		'C',
		[
			'Pariwara cithak nggunakake media kang bisa diwaca kanthi langsung.',
			'Pariwara elektronik nggunakake piranti elektronik kayata televisi, radio, utawa internet.'
		],
		'Iklan kang ditayangake ing televisi kalebu pariwara elektronik.'
	),

	question(
		35,
		'pariwara',
		'Salah siji ciri pariwara kang becik yaiku nggunakake basa kang gampang dimangerteni. Bab kasebut nduweni ancas supaya ...',
		[
			option('A', 'Pamaca saya angel mangerteni isine', false, 'Basa kang becik kudu nggampangake pamaca mangerteni informasi.'),
			option('B', 'Informasi mung dimangerteni dening wong tartamtu', false, 'Pariwara lumrahe ditujokake marang pamaca utawa masyarakat kang dadi sasaran.'),
			option('C', 'Pesen pariwara bisa ditampa kanthi cetha', true, 'Basa kang prasaja lan cetha ndadekake pesen gampang dimangerteni.'),
			option('D', 'Ukara pariwara dadi luwih dawa', false, 'Ukara dawa ora mesthi ndadekake pariwara luwih cetha.'),
			option('E', 'Pamaca ora bisa mangerteni ancas pariwara', false, 'Pariwara kudu ngandharake ancas kanthi cetha.')
		],
		'C',
		[
			'Basa pariwara kudu gampang dimangerteni dening sasaran pamaca.',
			'Pesen kang cetha ndadekake pamaca luwih gampang mangerteni informasi.'
		],
		'Basa kang prasaja lan cetha ndadekake pesen pariwara gampang ditampa.'
	),

	question(
		36,
		'pariwara',
		'Pariwara kang becik kudu ngemot informasi kang jangkep, cetha, lan ora ngayawara. Tegese ora ngayawara yaiku ...',
		[
			option('A', 'Informasine kudu digawe ngluwihi kasunyatan', false, 'Informasi kang ngluwihi kasunyatan bisa nyasarkake pamaca.'),
			option('B', 'Informasine kudu adhedhasar kasunyatan lan ora ngapusi', true, 'Ora ngayawara tegese ora menehi katrangan kang ngapusi utawa ngluwihi kasunyatan.'),
			option('C', 'Informasine kudu nganggo ukara kang dawa', false, 'Ukara dawa ora dadi syarat pariwara kang becik.'),
			option('D', 'Informasine kudu nggunakake tembung kang angel', false, 'Basa pariwara becik nggunakake tembung kang gampang dimangerteni.'),
			option('E', 'Informasine ora perlu jangkep', false, 'Pariwara kang becik kudu menehi katrangan kang cukup lan cetha.')
		],
		'B',
		[
			'Pariwara kudu menehi katrangan kang bisa dipercaya.',
			'Informasi ora kena digawe-gawe utawa ngluwihi kasunyatan.'
		],
		'Ora ngayawara tegese informasi kudu adhedhasar kasunyatan lan ora ngapusi.'
	),

	question(
		37,
		'pariwara',
		'Sajrone pariwara, ukara cekak kang gampang dieling-eling lan digunakake kanggo narik kawigaten pamaca diarani ...',
		[
			option('A', 'Pambuka', false, 'Pambuka minangka perangan wiwitan kang ngenalake pariwara.'),
			option('B', 'Isi', false, 'Isi ngemot katrangan utama ngenani barang utawa jasa.'),
			option('C', 'Slogan', true, 'Slogan minangka ukara cekak kang gampang dieling-eling lan narik kawigaten.'),
			option('D', 'Panutup', false, 'Panutup minangka perangan pungkasan pariwara.'),
			option('E', 'Alamat', false, 'Alamat minangka katrangan papan utawa panggonan, dudu slogan.')
		],
		'C',
		[
			'Slogan minangka salah siji perangan kang bisa digunakake kanggo narik kawigaten pamaca.',
			'Slogan lumrahe cekak, cetha, lan gampang dieling-eling.'
		],
		'Slogan yaiku ukara cekak kang gampang dieling-eling lan narik kawigaten.'
	),

	question(
		38,
		'pariwara',
		'Pariwara kang nggunakake tandha pagar (#) utawa hashtag bisa nggampangake pangguna internet nalika nggoleki informasi. Pigunane hashtag yaiku ...',
		[
			option('A', 'Ndhelikake pariwara saka asil panelusuran', false, 'Hashtag ora digunakake kanggo ndhelikake pariwara.'),
			option('B', 'Nggampangake panggolèkan pariwara adhedhasar tembung tartamtu', true, 'Hashtag bisa dadi tandha kanggo nglumpukake lan nggoleki kiriman kanthi topik kang padha.'),
			option('C', 'Ngilangi kabeh katrangan ing pariwara', false, 'Hashtag ora digunakake kanggo ngilangi katrangan pariwara.'),
			option('D', 'Ngganti gambar dadi tulisan', false, 'Hashtag ora nduweni fungsi ngganti gambar dadi tulisan.'),
			option('E', 'Nggawe pariwara ora bisa diwaca', false, 'Hashtag ora ndadekake pariwara ora bisa diwaca.')
		],
		'B',
		[
			'Hashtag minangka tandha kang digunakake ing media sosial.',
			'Tandha kasebut bisa nggampangake pangguna nemokake kiriman kanthi topik kang padha.'
		],
		'Hashtag migunani kanggo nggampangake panggolèkan pariwara ing internet.'
	),

	question(
		39,
		'pariwara',
		'Gatekna pethilan pariwara ing ngisor iki!\n\n“SEDHOT WC PALING MURAH. Ahli sedhot maneka warna saluran tanpa bongkar. Bergaransi. Hubungi 0800-900-400-200.”\n\nInformasi kang paling wigati saka pariwara kasebut yaiku ...',
		[
			option('A', 'Nawakake jasa sedhot WC lan saluran kanthi garansi', true, 'Pethilan pariwara kasebut nawakake jasa sedhot WC lan saluran tanpa bongkar kanthi garansi.'),
			option('B', 'Nawakake panganan lan omben-omben', false, 'Pariwara kasebut ora nyebutake panganan utawa omben-omben.'),
			option('C', 'Ngajak masyarakat nandur wit', false, 'Isi pariwara ora ana gegayutane karo tandur wit.'),
			option('D', 'Ngumumake lomba kabersihan', false, 'Pethilan kasebut nawakake jasa, dudu ngumumake lomba.'),
			option('E', 'Nawakake piranti elektronik', false, 'Pariwara kasebut nawakake jasa sedhot WC, dudu piranti elektronik.')
		],
		'A',
		[
			'Pariwara kasebut nggunakake ukara “sedhot WC” lan nerangake layanan kang diwenehake.',
			'Katrangan tambahan nyebutake layanan tanpa bongkar, garansi, lan nomer kontak.'
		],
		'Pariwara kasebut nawakake jasa sedhot WC lan saluran kanthi garansi.'
	),

	question(
		40,
		'pariwara',
		'Gatekna pethilan pariwara ing ngisor iki!\n\n“Dhawet Sruput: Dhawet Ireng saben dina Jumat diskon 10%. Dhawet Ayu saben dina Sabtu tuku 2 bonus 1. Dhawet Milenial saben dina Minggu tuku 3 diskon 10%. Ana uga tawaran khusus kanggo anggota.”\n\nAdhedhasar pethilan kasebut, informasi kang trep yaiku ...',
		[
			option('A', 'Dhawet Ireng diwenehi bonus siji saben dina Minggu', false, 'Dhawet Ireng diwenehi diskon 10% saben dina Jumat.'),
			option('B', 'Dhawet Ayu tuku 2 bonus 1 saben dina Sabtu', true, 'Pethilan kasebut kanthi cetha nyebutake yen Dhawet Ayu saben dina Sabtu tuku 2 bonus 1.'),
			option('C', 'Dhawet Milenial diskon 10% saben dina Jumat', false, 'Dhawet Milenial diwenehi diskon 10% saben dina Minggu.'),
			option('D', 'Kabeh jinis dhawet diwenehi bonus kang padha saben dina', false, 'Saben jinis dhawet nduweni tawaran lan dina promosi kang beda.'),
			option('E', 'Ora ana tawaran khusus kanggo anggota', false, 'Pethilan kasebut nyebutake anane tawaran khusus kanggo anggota.')
		],
		'B',
		[
			'Pariwara kasebut nyebutake telung jinis dhawet kanthi tawaran kang beda-beda.',
			'Dhawet Ireng diskon 10% dina Jumat, Dhawet Ayu tuku 2 bonus 1 dina Sabtu, lan Dhawet Milenial tuku 3 diskon 10% dina Minggu.',
			'Pariwara kasebut uga nyebutake tawaran khusus kanggo anggota.'
		],
		'Tawaran Dhawet Ayu yaiku tuku 2 bonus 1 saben dina Sabtu.'
	)
];
