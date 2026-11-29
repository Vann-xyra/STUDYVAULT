
export type JawaQuizTopic = 'Macapat' | 'Cerkak' | 'Pariwara';

export type JawaQuizQuestion = {
	id: number;
	topic: JawaQuizTopic;
	question: string;
	options: string[];
	answer: number;
	explanation: string;
};

export const bahasaJawaQuiz: JawaQuizQuestion[] = [
	// =====================================================
	// BAB 1 — SASTRA PIWULANG MACAPAT (15 SOAL)
	// =====================================================
	{
		id: 1,
		topic: 'Macapat',
		question: 'Apa sing diarani tembang macapat?',
		options: [
			'Puisi Jawa modern sing ora duwe paugeran',
			'Tembang tradisional Jawa sing kaiket paugeran tartamtu',
			'Crita rakyat sing diwarisake kanthi lisan',
			'Karangan bebas nganggo basa Jawa'
		],
		answer: 1,
		explanation:
			'Tembang macapat yaiku salah sawijining bentuk puisi tradisional Jawa sing nduweni paugeran guru gatra, guru wilangan, lan guru lagu.'
	},
	{
		id: 2,
		topic: 'Macapat',
		question: 'Paugeran tembang macapat sing ngatur cacahing larik saben sapada diarani ...',
		options: ['Guru lagu', 'Guru wilangan', 'Guru gatra', 'Purwakanthi'],
		answer: 2,
		explanation:
			'Guru gatra yaiku cacahing larik utawa baris ing saben sapada tembang.'
	},
	{
		id: 3,
		topic: 'Macapat',
		question: 'Guru wilangan yaiku paugeran sing ngatur ...',
		options: [
			'Cacahing wanda saben gatra',
			'Tibaning swara ing pungkasan gatra',
			'Cacahing pada sajroning tembang',
			'Watak utawa karakter tembang'
		],
		answer: 0,
		explanation:
			'Guru wilangan yaiku cacahing wanda utawa suku kata ing saben gatra.'
	},
	{
		id: 4,
		topic: 'Macapat',
		question: 'Paugeran sing nuduhake swara vokal ing pungkasan saben gatra diarani ...',
		options: ['Guru gatra', 'Guru lagu', 'Guru wilangan', 'Tembang tengahan'],
		answer: 1,
		explanation:
			'Guru lagu yaiku tibaning swara vokal ing pungkasan saben gatra, kayata a, i, u, e, utawa o.'
	},
	{
		id: 5,
		topic: 'Macapat',
		question: 'Serat Wedhatama anggitane ...',
		options: [
			'Ranggawarsita',
			'KGPAA Mangkunegara IV',
			'Ki Hajar Dewantara',
			'Sunan Kalijaga'
		],
		answer: 1,
		explanation:
			'Serat Wedhatama minangka karya sastra piwulang anggitane KGPAA Mangkunegara IV sing ngemot tuntunan budi pekerti lan kawruh urip.'
	},
	{
		id: 6,
		topic: 'Macapat',
		question: 'Tembang macapat sing nggambarake rasa tresna, asih, lan rasa seneng yaiku ...',
		options: ['Pangkur', 'Durma', 'Asmaradana', 'Pocung'],
		answer: 2,
		explanation:
			'Asmaradana nggambarake rasa tresna, katresnan, lan kahanan asmara.'
	},
	{
		id: 7,
		topic: 'Macapat',
		question: 'Watak tembang Pangkur umume nggambarake ...',
		options: [
			'Rasa sedhih lan prihatin',
			'Semangat, pitutur, lan ketegasan',
			'Rasa tresna marang pasangan',
			'Guyonan lan swasana santai'
		],
		answer: 1,
		explanation:
			'Pangkur nduweni watak tegas, gagah, lan kerep digunakake kanggo menehi pitutur utawa nasihat.'
	},
	{
		id: 8,
		topic: 'Macapat',
		question: 'Tembang Pocung kerep digunakake kanggo nyritakake ...',
		options: [
			'Pitutur, geguyonan, lan perkara sing entheng',
			'Perang lan kepahlawanan',
			'Rasa tresna sing jero',
			'Kahanan nalika isih bayi'
		],
		answer: 0,
		explanation:
			'Pocung kerep nduweni watak santai, ngemot pitutur, teka-teki, utawa geguyonan sing bisa ngemot piwulang.'
	},
	{
		id: 9,
		topic: 'Macapat',
		question: 'Apa tegese piwulang tersurat?',
		options: [
			'Piwulang sing kudu ditegesi kanthi bebas',
			'Piwulang sing ora katon ing teks',
			'Piwulang sing ditulis utawa diandharake kanthi langsung',
			'Piwulang sing mung bisa dimangerteni liwat simbol'
		],
		answer: 2,
		explanation:
			'Piwulang tersurat yaiku pesen utawa nasihat sing diandharake kanthi langsung lan cetha ing teks.'
	},
	{
		id: 10,
		topic: 'Macapat',
		question: 'Piwulang tersirat yaiku piwulang sing ...',
		options: [
			'Diandharake kanthi langsung',
			'Kudu digoleki maknane saka isi utawa konteks teks',
			'Mung ana ing irah-irahan',
			'Tansah awujud paribasan'
		],
		answer: 1,
		explanation:
			'Piwulang tersirat ora diandharake kanthi langsung, mula pamaca kudu mangerteni isi lan konteks kanggo nemokake pesene.'
	},
	{
		id: 11,
		topic: 'Macapat',
		question: 'Nggancarake tembang tegese ...',
		options: [
			'Nembangake tembang kanthi swara banter',
			'Ngowahi tembang dadi gambar',
			'Ngowahi tembang dadi prosa utawa ukara biasa',
			'Ngilangake kabeh paugeran tembang'
		],
		answer: 2,
		explanation:
			'Nggancarake yaiku ngowahi tembang utawa basa rinengga dadi basa gancaran supaya luwih gampang dimangerteni.'
	},
	{
		id: 12,
		topic: 'Macapat',
		question: 'Purwakanthi guru swara yaiku purwakanthi sing adhedhasar ...',
		options: [
			'Baleni swara vokal utawa swara tartamtu',
			'Baleni tembung ing saben ukara',
			'Baleni wanda ing wiwitan larik',
			'Padha tegese tembung'
		],
		answer: 0,
		explanation:
			'Purwakanthi guru swara yaiku runtuting swara sing padha utawa meh padha supaya ukara luwih endah dirungokake.'
	},
	{
		id: 13,
		topic: 'Macapat',
		question: 'Tembung garba yaiku ...',
		options: [
			'Tembung sing nduweni teges kosok balen',
			'Gabungan rong tembung utawa luwih sing diringkes dadi siji',
			'Tembung sing mung digunakake ing pariwara',
			'Tembung kanggo nyebut jeneng wong'
		],
		answer: 1,
		explanation:
			'Tembung garba yaiku tembung asil panggabungan rong tembung utawa luwih sing ngalami panyingkatan swara.'
	},
	{
		id: 14,
		topic: 'Macapat',
		question: 'Serat piwulang umume nduweni tujuan kanggo ...',
		options: [
			'Nyritakake lelakon tanpa pesen',
			'Nyedhiyakake hiburan wae',
			'Menehi tuntunan lan piwulang tumrap urip',
			'Ngenalake papan wisata'
		],
		answer: 2,
		explanation:
			'Sastra piwulang ngemot tuntunan, nasihat, lan nilai luhur kanggo mbentuk budi pekerti lan tumindak becik.'
	},
	{
		id: 15,
		topic: 'Macapat',
		question: 'Nalika maca isi tembang macapat, bab sing paling penting supaya bisa mangerteni piwulange yaiku ...',
		options: [
			'Maca mung adhedhasar guru lagu',
			'Mangerteni teges tembung lan isi saben gatra',
			'Ngetung cacahing aksara',
			'Nggatekake jeneng pangripta wae'
		],
		answer: 1,
		explanation:
			'Kanggo mangerteni piwulang, pamaca kudu mangerteni teges tembung, isi saben gatra, lan pesen sing kinandhut ing tembang.'
	},

	// =====================================================
	// BAB 2 — CERKAK (14 SOAL)
	// =====================================================
	{
		id: 16,
		topic: 'Cerkak',
		question: 'Cerkak iku cekakan saka ...',
		options: [
			'Cerita rakyat',
			'Crita cekak',
			'Crita rakyat klasik',
			'Cerita kawruh'
		],
		answer: 1,
		explanation:
			'Cerkak minangka cekakan saka crita cekak, yaiku karya sastra awujud prosa sing nyritakake sawijining kedadeyan kanthi ringkes.'
	},
	{
		id: 17,
		topic: 'Cerkak',
		question: 'Salah sawijining ciri utama cerkak yaiku ...',
		options: [
			'Critane dawa lan nduweni akeh konflik',
			'Paragraf kudu awujud tembang',
			'Critane ringkes lan fokus marang siji konflik utama',
			'Kabeh paraga kudu nduweni peran padha'
		],
		answer: 2,
		explanation:
			'Cerkak nduweni crita sing ringkes, paraga winates, lan umume fokus marang siji konflik utama.'
	},
	{
		id: 18,
		topic: 'Cerkak',
		question: 'Bagian cerkak sing ngenalake paraga, papan, wektu, lan kahanan wiwitan diarani ...',
		options: ['Komplikasi', 'Orientasi', 'Koda', 'Krisis'],
		answer: 1,
		explanation:
			'Orientasi minangka perangan pambuka sing ngenalake paraga, latar, lan kahanan wiwitan crita.'
	},
	{
		id: 19,
		topic: 'Cerkak',
		question: 'Perangan cerkak sing nuduhake wiwitan tuwuhe masalah utawa konflik yaiku ...',
		options: ['Orientasi', 'Koda', 'Komplikasi', 'Resolusi'],
		answer: 2,
		explanation:
			'Komplikasi yaiku perangan nalika masalah utawa konflik wiwit tuwuh lan saya berkembang.'
	},
	{
		id: 20,
		topic: 'Cerkak',
		question: 'Bagian sing nuduhake puncak masalah utawa kahanan paling tegang diarani ...',
		options: ['Krisis', 'Orientasi', 'Koda', 'Pambuka'],
		answer: 0,
		explanation:
			'Krisis minangka perangan nalika konflik tekan puncak utawa kahanan paling tegang.'
	},
	{
		id: 21,
		topic: 'Cerkak',
		question: 'Perangan pungkasan sing ngemot panutup utawa pesen crita diarani ...',
		options: ['Komplikasi', 'Orientasi', 'Koda', 'Krisis'],
		answer: 2,
		explanation:
			'Koda minangka perangan panutup sing bisa ngemot pungkasan crita utawa pesen sing bisa dijupuk dening pamaca.'
	},
	{
		id: 22,
		topic: 'Cerkak',
		question: 'Unsur intrinsik cerkak yaiku unsur sing ...',
		options: [
			'Asale saka njaba karya sastra',
			'Mbangun crita saka njero karya sastra',
			'Mung gegayutan karo pangripta',
			'Mung gegayutan karo kahanan masyarakat'
		],
		answer: 1,
		explanation:
			'Unsur intrinsik yaiku unsur pambangun crita saka njero, kayata tema, paraga, alur, latar, sudut pandang, lan amanat.'
	},
	{
		id: 23,
		topic: 'Cerkak',
		question: 'Ing ngisor iki sing kalebu unsur intrinsik cerkak yaiku ...',
		options: [
			'Kahanan ekonomi pangripta',
			'Latar sosial pangripta',
			'Tema lan paraga',
			'Riwayat urip pangripta'
		],
		answer: 2,
		explanation:
			'Tema lan paraga kalebu unsur intrinsik amarga dadi bagean sing mbangun crita saka njero.'
	},
	{
		id: 24,
		topic: 'Cerkak',
		question: 'Unsur ekstrinsik cerkak yaiku ...',
		options: [
			'Alur lan paraga',
			'Latar lan tema',
			'Amanat lan sudut pandang',
			'Nilai sosial lan latar belakang pangripta'
		],
		answer: 3,
		explanation:
			'Unsur ekstrinsik yaiku faktor saka njaba karya sastra, kayata latar belakang pangripta, kahanan sosial, budaya, lan nilai masyarakat.'
	},
	{
		id: 25,
		topic: 'Cerkak',
		question: 'Cara pangripta nggambarake watak utawa sipat paraga diarani ...',
		options: ['Penokohan', 'Alur', 'Latar', 'Tema'],
		answer: 0,
		explanation:
			'Penokohan yaiku cara pangripta nggambarake watak, sipat, lan karakter paraga ing crita.'
	},
	{
		id: 26,
		topic: 'Cerkak',
		question: 'Papan, wektu, lan swasana dumadine kedadeyan ing crita diarani ...',
		options: ['Amanat', 'Latar', 'Tema', 'Sudut pandang'],
		answer: 1,
		explanation:
			'Latar yaiku katrangan ngenani papan, wektu, lan swasana sing dadi papan dumadine kedadeyan ing crita.'
	},
	{
		id: 27,
		topic: 'Cerkak',
		question: 'Pesen utawa piwulang sing arep diandharake pangripta marang pamaca diarani ...',
		options: ['Alur', 'Paraga', 'Amanat', 'Latar'],
		answer: 2,
		explanation:
			'Amanat yaiku pesen utawa piwulang sing bisa dijupuk saka crita.'
	},
	{
		id: 28,
		topic: 'Cerkak',
		question: 'Yen sawijining cerkak nyritakake paraga sing tetep jujur sanajan nemoni kangelan, nilai sing katon yaiku ...',
		options: [
			'Nilai moral',
			'Nilai ekonomi',
			'Nilai estetika',
			'Nilai hiburan'
		],
		answer: 0,
		explanation:
			'Kejujuran minangka nilai moral amarga gegayutan karo becik lan alane tumindak manungsa.'
	},
	{
		id: 29,
		topic: 'Cerkak',
		question: 'Nalika nemokake konflik ing cerkak, bab sing kudu digatekake yaiku ...',
		options: [
			'Mung jeneng pangripta',
			'Masalah sing dialami paraga lan sebab dumadine',
			'Cacahing paragraf',
			'Ukuran huruf ing crita'
		],
		answer: 1,
		explanation:
			'Konflik kudu dimangerteni saka masalah sing dialami paraga, sebab masalah, lan pengaruhe marang lakune crita.'
	},

	// =====================================================
	// BAB 3 — PARIWARA (11 SOAL)
	// =====================================================
	{
		id: 30,
		topic: 'Pariwara',
		question: 'Apa sing diarani pariwara?',
		options: [
			'Crita fiksi sing ngemot piwulang',
			'Informasi utawa pesen sing disampekake kanggo narik kawigaten masyarakat',
			'Tembang tradisional sing ditembangake bebarengan',
			'Cathetan pribadi kanggo awake dhewe'
		],
		answer: 1,
		explanation:
			'Pariwara yaiku pesen utawa informasi sing disampekake marang masyarakat kanggo menehi informasi, ngajak, utawa nawakake barang lan jasa.'
	},
	{
		id: 31,
		topic: 'Pariwara',
		question: 'Pariwara sing isine nawakake barang utawa produk kalebu jinis pariwara ...',
		options: ['Panjaluk', 'Pengumuman', 'Dagang utawa produk', 'Layanan masyarakat'],
		answer: 2,
		explanation:
			'Pariwara dagang utawa produk nduweni isi nawakake barang utawa produk supaya masyarakat kepengin tuku.'
	},
	{
		id: 32,
		topic: 'Pariwara',
		question: 'Pariwara sing tujuane menehi kabar utawa informasi marang masyarakat diarani ...',
		options: ['Pariwara pengumuman', 'Pariwara dagang', 'Pariwara produk', 'Pariwara hiburan'],
		answer: 0,
		explanation:
			'Pariwara pengumuman digunakake kanggo menehi kabar utawa informasi marang masyarakat.'
	},
	{
		id: 33,
		topic: 'Pariwara',
		question: 'Pariwara sing ngemot panyuwunan utawa ajakan supaya wong liya nindakake sawijining perkara kalebu ...',
		options: ['Pariwara dagang', 'Pariwara panjaluk', 'Pariwara produk', 'Pariwara komersial'],
		answer: 1,
		explanation:
			'Pariwara panjaluk ngemot panyuwunan utawa ajakan marang masyarakat supaya nindakake perkara tartamtu.'
	},
	{
		id: 34,
		topic: 'Pariwara',
		question: 'Pariwara layanan masyarakat umume nduweni tujuan ...',
		options: [
			'Nambah bathi perusahaan',
			'Nawakake produk anyar',
			'Ngajak masyarakat tumindak kanggo kepentingan umum',
			'Nggoleki pelanggan pribadi'
		],
		answer: 2,
		explanation:
			'Pariwara layanan masyarakat nduweni tujuan menehi informasi utawa ngajak masyarakat nindakake tumindak sing migunani kanggo kepentingan umum.'
	},
	{
		id: 35,
		topic: 'Pariwara',
		question: 'Adhedhasar tujuane, pariwara bisa dibedakake dadi ...',
		options: [
			'Cithak lan elektronik',
			'Komersial lan nonkomersial',
			'Pengumuman lan panjaluk',
			'Gambar lan tulisan'
		],
		answer: 1,
		explanation:
			'Adhedhasar tujuane, pariwara kaperang dadi komersial kanggo kepentingan dagang lan nonkomersial kanggo kepentingan umum utawa sosial.'
	},
	{
		id: 36,
		topic: 'Pariwara',
		question: 'Pariwara sing disebarake liwat koran, majalah, utawa poster kalebu media ...',
		options: ['Elektronik', 'Digital wae', 'Cithak', 'Audio'],
		answer: 2,
		explanation:
			'Media cithak yaiku media sing nggunakake bahan cetakan, kayata koran, majalah, brosur, lan poster.'
	},
	{
		id: 37,
		topic: 'Pariwara',
		question: 'Perangan pariwara sing dadi irah-irahan utawa judhul kanggo narik kawigaten diarani ...',
		options: ['Katrangan', 'Irah-irahan', 'Justifikasi', 'Panutup'],
		answer: 1,
		explanation:
			'Irah-irahan minangka judhul utawa bagean wiwitan pariwara sing nduweni fungsi narik kawigaten pamirsa.'
	},
	{
		id: 38,
		topic: 'Pariwara',
		question: 'Perangan awak pariwara utawa tubuh iklan ngemot ...',
		options: [
			'Informasi utama babagan barang, jasa, utawa pesen',
			'Mung jeneng pangripta',
			'Mung tanggal digawe',
			'Katrangan sing ora ana gandhengane'
		],
		answer: 0,
		explanation:
			'Awak pariwara ngemot isi utama, kayata katrangan produk, kaunggulan, ajakan, utawa informasi sing arep diandharake.'
	},
	{
		id: 39,
		topic: 'Pariwara',
		question: 'Slogan sing becik ing pariwara kudune ...',
		options: [
			'Dawa lan angel dieling-eling',
			'Ringkes, narik kawigaten, lan gampang dieling-eling',
			'Isine mung angka',
			'Ora ana gandhengane karo produk'
		],
		answer: 1,
		explanation:
			'Slogan sing becik kudu ringkes, cetha, narik kawigaten, lan gampang dieling-eling supaya pesen pariwara luwih gampang ditampa.'
	},
	{
		id: 40,
		topic: 'Pariwara',
		question: 'Ing pariwara produk Dhawet Sruput, informasi diskon utawa bonus nduweni fungsi kanggo ...',
		options: [
			'Ngganti jeneng produk',
			'Njlentrehake sejarah produk',
			'Narik kawigaten lan nyengkuyung calon pelanggan tuku',
			'Ngganti media pariwara'
		],
		answer: 2,
		explanation:
			'Informasi diskon lan bonus minangka daya tarik promosi. Informasi kasebut bisa nyengkuyung calon pelanggan supaya kepengin tuku produk.'
	}
];

export const getJawaQuizCount = () => bahasaJawaQuiz.length;

export const getJawaQuizTopicCount = (topic: JawaQuizTopic) =>
	bahasaJawaQuiz.filter((question) => question.topic === topic).length;
