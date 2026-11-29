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

export const pjokMaterials: MaterialTopic[] = [
	{
		key: 'fitness',
		lessons: [
			{
				title: 'Pengertian Kebugaran Jasmani',
				explanation: [
					'Kebugaran jasmani adalah kemampuan tubuh untuk melakukan aktivitas sehari-hari secara efektif tanpa mengalami kelelahan berlebihan dan masih memiliki tenaga untuk melakukan kegiatan lainnya.',
					'Kebugaran jasmani yang berkaitan dengan kesehatan memiliki beberapa komponen utama, yaitu daya tahan, kekuatan, komposisi tubuh, dan kelenturan.',
					'Setiap komponen memiliki fungsi yang berbeda, tetapi semuanya saling mendukung untuk menjaga kemampuan tubuh dalam beraktivitas.',
					'Tingkat kebugaran jasmani dapat dipengaruhi oleh aktivitas fisik, pola istirahat, asupan gizi, usia, dan kondisi kesehatan.'
				]
			},
			{
				title: 'Komponen Kebugaran Jasmani',
				explanation: [
					'Daya tahan adalah kemampuan jantung, paru-paru, dan sistem peredaran darah dalam memasok oksigen ketika tubuh melakukan aktivitas dalam waktu relatif lama.',
					'Kekuatan adalah kemampuan otot untuk menghasilkan tenaga ketika menghadapi suatu beban atau tahanan.',
					'Komposisi tubuh menggambarkan perbandingan antara berbagai komponen penyusun tubuh, seperti massa lemak dan massa bebas lemak.',
					'Kelenturan adalah kemampuan persendian untuk bergerak dalam rentang gerak tertentu secara leluasa.',
					'Keempat komponen tersebut perlu diperhatikan dalam program kebugaran karena memiliki kontribusi terhadap kesehatan dan kemampuan bergerak.'
				]
			},
			{
				title: 'Prinsip-Prinsip Program Latihan',
				explanation: [
					'Program latihan kebugaran jasmani perlu disusun berdasarkan prinsip latihan agar hasilnya efektif, terukur, dan sesuai dengan kemampuan tubuh.',
					'Prinsip overload atau beban berlebih berarti memberikan beban latihan secara bertahap melebihi tingkat aktivitas yang biasa dilakukan tubuh. Peningkatan beban harus disesuaikan dengan kemampuan dan pemulihan.',
					'Prinsip specificity atau kekhususan berarti latihan harus disesuaikan dengan tujuan dan kemampuan fisik yang ingin dikembangkan.',
					'Prinsip progression atau peningkatan bertahap berarti intensitas, durasi, atau beban latihan dinaikkan secara terencana.',
					'Prinsip individualization berarti program latihan perlu mempertimbangkan perbedaan kemampuan, usia, kondisi fisik, dan kebutuhan setiap individu.',
					'Prinsip reversibility menjelaskan bahwa kemampuan fisik dapat menurun apabila latihan dihentikan dalam waktu cukup lama.',
					'Prinsip recovery atau pemulihan menekankan pentingnya waktu istirahat agar tubuh dapat beradaptasi terhadap beban latihan.'
				],
				formulas: [
					'Overload = peningkatan beban latihan secara bertahap',
					'Specificity = latihan sesuai tujuan',
					'Progression = peningkatan latihan secara terencana',
					'Recovery = waktu pemulihan setelah latihan'
				]
			},
			{
				title: 'Prinsip Overload dan Penerapannya',
				explanation: [
					'Prinsip overload bertujuan memberikan rangsangan latihan yang cukup agar tubuh beradaptasi dan meningkatkan kemampuan fisiknya.',
					'Jika beban latihan selalu sama dan tidak lagi memberikan tantangan yang sesuai, peningkatan kemampuan dapat menjadi lebih lambat.',
					'Peningkatan beban dapat dilakukan melalui penambahan intensitas, durasi, frekuensi, atau jumlah pengulangan latihan.',
					'Overload tidak berarti memaksakan tubuh. Beban yang terlalu berat tanpa pemulihan dapat meningkatkan risiko cedera dan kelelahan berlebihan.',
					'Contohnya, seseorang yang terbiasa melakukan latihan kekuatan dengan beban tertentu dapat meningkatkan beban sedikit demi sedikit setelah teknik dan kemampuannya berkembang.'
				]
			},
			{
				title: 'Latihan Spesifik dan Transfer of Training',
				explanation: [
					'Transfer of training adalah pengaruh latihan terhadap peningkatan kemampuan dalam aktivitas atau cabang olahraga lain yang memiliki kesamaan gerakan maupun tuntutan fisik.',
					'Latihan yang memiliki transfer tinggi adalah latihan yang karakteristik gerak, kelompok otot, pola tenaga, dan tuntutan fisiknya mendekati aktivitas olahraga yang dituju.',
					'Pada cabang olahraga dayung, kekuatan dan daya tahan otot tubuh bagian atas, punggung, lengan, serta otot inti berperan penting dalam menghasilkan gerakan mendayung.',
					'Latihan seperti gerakan menarik beban atau rowing exercise dapat memiliki transfer yang baik karena menyerupai pola gerak mendayung.',
					'Pemilihan latihan tetap harus mempertimbangkan teknik yang benar, kemampuan atlet, dan tujuan program latihan.'
				]
			},
			{
				title: 'Kecepatan dan Kecepatan Reaksi',
				explanation: [
					'Kecepatan adalah kemampuan melakukan gerakan atau menempuh jarak dalam waktu sesingkat mungkin.',
					'Kecepatan murni dapat dilatih melalui gerakan cepat dalam jarak pendek karena tujuan utamanya adalah mencapai kecepatan tinggi, bukan mempertahankan aktivitas dalam waktu lama.',
					'Jarak latihan perlu disesuaikan dengan kemampuan atlet agar kecepatan dapat dipertahankan tanpa penurunan teknik yang berarti.',
					'Kecepatan reaksi adalah kemampuan memberikan respons gerak secepat mungkin setelah menerima rangsangan, seperti suara peluit, aba-aba, atau isyarat visual.',
					'Latihan kecepatan reaksi dapat dilakukan melalui permainan respons terhadap aba-aba, latihan start, atau perubahan gerakan berdasarkan isyarat.'
				]
			},
			{
				title: 'Kelincahan dan Variasi Latihan',
				explanation: [
					'Kelincahan adalah kemampuan mengubah arah dan posisi tubuh secara cepat serta tepat tanpa kehilangan keseimbangan dan kontrol gerakan.',
					'Kelincahan dipengaruhi oleh kekuatan otot, kecepatan, keseimbangan, koordinasi, waktu reaksi, dan kemampuan mengendalikan tubuh.',
					'Pada sepak bola, kelincahan diperlukan ketika pemain menggiring bola, menghindari lawan, mengubah arah lari, dan mencari ruang.',
					'Latihan variasi dirancang untuk mengembangkan kemampuan fisik dan keterampilan melalui bentuk gerakan yang beragam sesuai tujuan latihan.',
					'Variasi latihan juga membantu mengurangi kejenuhan dan melatih kemampuan tubuh menghadapi situasi permainan yang berubah-ubah.',
					'Contoh latihan kelincahan adalah shuttle run, zig-zag run, dan perubahan arah berdasarkan aba-aba.'
				]
			},
			{
				title: 'Pengukuran Hasil Kebugaran Jasmani',
				explanation: [
					'Pengukuran kebugaran jasmani dilakukan untuk mengetahui kondisi fisik dan perkembangan kemampuan seseorang setelah menjalani latihan.',
					'Daya tahan dapat dinilai melalui tes aktivitas aerobik seperti lari dalam waktu tertentu atau tes lari bertahap.',
					'Kekuatan dapat diukur melalui tes kemampuan otot dalam menghasilkan tenaga, sedangkan kelenturan dapat dinilai melalui tes jangkauan gerak.',
					'Komposisi tubuh dapat dinilai melalui pengukuran antropometri atau metode pengukuran tubuh lainnya.',
					'Hasil pengukuran perlu ditafsirkan sesuai usia, jenis kelamin, kondisi kesehatan, dan standar tes yang digunakan.',
					'Pengukuran sebaiknya dilakukan secara konsisten agar hasil sebelum dan sesudah program latihan dapat dibandingkan.'
				]
			}
		]
	},
	{
		key: 'floor-exercise',
		lessons: [
			{
				title: 'Pengertian Senam Lantai dan Lompat Kangkang',
				explanation: [
					'Senam lantai merupakan aktivitas olahraga yang dilakukan di atas permukaan lantai atau matras dengan mengutamakan koordinasi, keseimbangan, kelentukan, kekuatan, dan ketepatan gerak.',
					'Lompat kangkang adalah salah satu gerakan senam lantai yang dilakukan dengan melompati peti lompat sambil membuka kedua tungkai ke arah samping.',
					'Gerakan ini membutuhkan koordinasi antara awalan, tolakan kaki, tumpuan tangan, posisi tubuh ketika melewati peti, dan pendaratan.',
					'Pelaksanaan lompat kangkang harus menggunakan alat yang sesuai dan pengawasan guru atau pelatih.'
				]
			},
			{
				title: 'Tahapan Gerakan Lompat Kangkang',
				explanation: [
					'Gerakan lompat kangkang dilakukan melalui beberapa tahapan yang saling berhubungan.',
					'Tahap awalan dilakukan dengan berlari menuju peti lompat secara terkontrol untuk memperoleh kecepatan yang sesuai.',
					'Tahap tolakan dilakukan dengan menumpukan kedua kaki pada papan tolakan untuk menghasilkan dorongan ke atas dan ke depan.',
					'Tahap tumpuan tangan dilakukan dengan meletakkan kedua telapak tangan pada peti lompat sebagai penopang sekaligus membantu mengangkat tubuh.',
					'Tahap melayang dilakukan dengan membuka kedua tungkai ke samping sehingga tubuh dapat melewati peti lompat.',
					'Tahap pendaratan dilakukan dengan mendarat menggunakan kedua kaki secara seimbang dan lutut sedikit ditekuk.'
				]
			},
			{
				title: 'Teknik Awalan dan Tolakan',
				explanation: [
					'Awalan berfungsi membangun kecepatan dan momentum sebelum melakukan tolakan.',
				'Kecepatan awalan harus dikendalikan agar pelompat dapat memperkirakan jarak menuju papan tolakan.',
					'Tolakan dilakukan menggunakan kedua kaki secara bersamaan pada papan tolakan.',
					'Tolakan yang baik menghasilkan dorongan tubuh ke atas dan ke depan sehingga pelompat memiliki waktu serta ruang yang cukup untuk melewati peti.',
					'Kesalahan dalam memperkirakan jarak awalan atau posisi kaki pada papan tolakan dapat mengganggu keseimbangan dan keberhasilan gerakan.'
				]
			},
			{
				title: 'Tumpuan Tangan pada Peti Lompat',
				explanation: [
					'Kedua tangan menjadi tumpuan ketika tubuh melewati peti lompat.',
					'Telapak tangan diletakkan pada permukaan peti dengan posisi yang stabil dan kedua lengan menopang tubuh.',
					'Tolakan tangan membantu mengangkat dan mendorong tubuh agar dapat melewati peti dengan aman.',
					'Posisi tangan yang tepat membantu menjaga keseimbangan dan mengurangi kemungkinan tubuh membentur peti.',
					'Tumpuan tangan harus dilakukan dengan koordinasi yang baik bersama gerakan bahu, lengan, dan otot inti.'
				]
			},
			{
				title: 'Posisi Tubuh Saat Melayang',
				explanation: [
					'Fase melayang merupakan bagian ketika tubuh berada di atas peti lompat setelah melakukan tolakan.',
					'Pada lompat kangkang, kedua tungkai dibuka ke arah samping sehingga membentuk posisi kangkang.',
					'Kedua kaki perlu dijaga agar tidak menyentuh peti ketika tubuh melewatinya.',
					'Kedua tangan tetap menjadi tumpuan sampai tubuh berhasil melewati peti.',
					'Koordinasi antara tolakan kaki, dorongan tangan, posisi pinggul, dan pembukaan tungkai sangat menentukan keberhasilan fase melayang.'
				]
			},
			{
				title: 'Teknik Pendaratan yang Benar',
				explanation: [
					'Pendaratan merupakan tahap akhir dalam gerakan lompat kangkang dan berfungsi menjaga tubuh tetap seimbang setelah melewati peti.',
					'Kedua kaki diarahkan untuk menyentuh matras secara seimbang.',
					'Lutut sedikit ditekuk saat mendarat untuk membantu meredam gaya benturan.',
					'Badan dijaga tetap terkendali dan pandangan diarahkan ke depan.',
					'Pendaratan yang benar membantu mengurangi risiko cedera pada pergelangan kaki, lutut, dan bagian tubuh lainnya.'
				]
			},
			{
				title: 'Kesalahan Umum dalam Lompat Kangkang',
				explanation: [
					'Kesalahan dapat terjadi ketika awalan terlalu cepat atau terlalu lambat sehingga jarak menuju papan tolakan tidak sesuai.',
					'Tolakan kaki yang kurang kuat dapat menyebabkan tubuh tidak mencapai ketinggian yang diperlukan untuk melewati peti.',
					'Posisi tangan yang kurang tepat dapat membuat tumpuan tidak stabil dan mengganggu dorongan tubuh.',
					'Pembukaan tungkai yang terlambat atau kurang lebar dapat menyebabkan kaki menyentuh peti.',
					'Pendaratan dengan kaki tidak seimbang atau lutut terlalu kaku dapat meningkatkan risiko kehilangan keseimbangan.',
					'Perbaikan dilakukan dengan mengevaluasi tahapan gerak, bukan hanya mengulang gerakan tanpa memperbaiki penyebab kesalahan.'
				]
			},
			{
				title: 'Evaluasi Mekanika Gerak dan Keselamatan',
				explanation: [
					'Evaluasi mekanika gerak dilakukan dengan mengamati awalan, tolakan, tumpuan tangan, posisi tubuh saat melayang, dan pendaratan.',
					'Jika tubuh gagal melewati peti, penyebabnya dapat berasal dari kurangnya kecepatan awalan, tolakan kaki yang tidak optimal, atau tumpuan tangan yang kurang tepat.',
					'Guru atau pelatih dapat membantu mengidentifikasi bagian gerak yang perlu diperbaiki melalui pengamatan langsung.',
					'Latihan harus dilakukan di atas matras dan menggunakan peti lompat yang stabil serta sesuai dengan kemampuan peserta didik.',
					'Peserta didik tidak boleh mencoba gerakan berisiko tanpa pemanasan, pengawasan, dan perlengkapan keselamatan yang memadai.'
				]
			}
		]
	},
	{
		key: 'basketball',
		lessons: [
			{
				title: 'Pengertian Permainan Bola Basket',
				explanation: [
					'Bola basket adalah permainan bola besar yang dimainkan oleh dua tim. Setiap tim berusaha mencetak angka dengan memasukkan bola ke keranjang lawan.',
					'Permainan bola basket membutuhkan keterampilan menggiring, mengoper, menangkap, menembak, serta kemampuan bergerak tanpa bola.',
					'Lay-up merupakan salah satu teknik menembak yang dilakukan dari jarak dekat dengan memanfaatkan langkah dan tolakan untuk mendekati ring.',
					'Keberhasilan lay-up dipengaruhi oleh koordinasi langkah kaki, keseimbangan tubuh, kontrol bola, dan ketepatan pelepasan bola.'
				]
			},
			{
				title: 'Pengertian dan Tujuan Teknik Lay-Up',
				explanation: [
					'Lay-up adalah teknik memasukkan bola ke ring dari jarak dekat dengan melakukan langkah menuju ring, tolakan menggunakan satu kaki, dan melepaskan bola ke arah papan pantul atau ring.',
					'Tujuan lay-up adalah memperoleh peluang mencetak angka dari jarak dekat dengan gerakan yang cepat dan terkoordinasi.',
					'Lay-up dapat dilakukan dari sisi kanan maupun kiri ring.',
					'Pada lay-up kanan, pemain umumnya melakukan langkah kanan-kiri sebelum bertolak dengan kaki kiri dan melepaskan bola menggunakan tangan kanan.',
					'Pada lay-up kiri, pola langkahnya berlawanan, yaitu kiri-kanan, bertolak dengan kaki kanan, dan melepaskan bola menggunakan tangan kiri.'
				]
			},
			{
				title: 'Koordinasi Langkah Kaki dan Tolakan',
				explanation: [
					'Koordinasi langkah kaki menjadi bagian penting agar pemain dapat mendekati ring dengan seimbang.',
					'Pada lay-up kanan, dua langkah terakhir umumnya dilakukan dengan kaki kanan kemudian kaki kiri sebagai tumpuan tolakan.',
					'Pada lay-up kiri, dua langkah terakhir dilakukan dengan kaki kiri kemudian kaki kanan sebagai tumpuan tolakan.',
					'Pemain melakukan tolakan menggunakan satu kaki yang berlawanan dengan tangan yang digunakan untuk menembak.',
					'Kesalahan urutan langkah dapat menyebabkan pemain kehilangan keseimbangan atau melakukan pelanggaran langkah.'
				]
			},
			{
				title: 'Gerakan Tangan dan Badan Saat Lay-Up',
				explanation: [
					'Ketika melakukan lay-up, bola dikontrol dengan kedua tangan sebelum dibawa ke posisi menembak.',
					'Saat mendekati ring, bola diarahkan ke sisi tubuh yang sesuai dengan tangan penembak.',
					'Pada lay-up satu tangan, tangan penembak mengangkat bola ke arah ring, sedangkan tangan lainnya membantu menjaga dan mengontrol bola.',
					'Badan dijaga tetap seimbang dan diarahkan menuju ring.',
					'Pandangan diarahkan ke titik sasaran pada papan pantul atau ring.'
				]
			},
			{
				title: 'Teknik Pelepasan Bola dan Finishing',
				explanation: [
					'Pelepasan bola merupakan fase akhir ketika pemain mengarahkan bola menuju ring.',
					'Pada lay-up, bola dapat dilepaskan dengan sentuhan lembut menggunakan ujung jari tangan penembak.',
					'Untuk lay-up dari sisi kanan, pemain umumnya menggunakan tangan kanan dan mengarahkan bola ke bagian papan pantul yang sesuai.',
					'Finishing yang baik membutuhkan kontrol tenaga, sudut pelepasan, dan ketepatan sasaran.',
					'Gerakan lanjutan setelah bola dilepaskan perlu tetap terkendali agar pemain dapat mendarat dengan seimbang.'
				]
			},
			{
				title: 'Pantulan Bola pada Tembakan Lay-Up',
				explanation: [
					'Papan pantul dapat digunakan untuk membantu mengarahkan bola menuju ring.',
					'Pemain perlu memperhatikan titik sasaran pada papan pantul agar bola memantul dengan arah yang tepat.',
					'Pantulan yang baik terjadi ketika bola mengenai bagian papan yang sesuai dengan sudut dan arah tembakan.',
					'Tenaga yang terlalu besar dapat membuat bola memantul terlalu jauh, sedangkan tenaga yang terlalu lemah dapat membuat bola tidak mencapai ring.',
					'Latihan lay-up dari kedua sisi membantu pemain memahami sudut pantulan dan meningkatkan ketepatan tembakan.'
				]
			},
			{
				title: 'Peraturan Permainan Bola Basket',
				explanation: [
					'Permainan bola basket memiliki peraturan yang mengatur cara membawa bola, pergerakan pemain, kontak fisik, dan pencatatan angka.',
					'Travelling adalah pelanggaran ketika pemain melakukan langkah kaki yang tidak sesuai ketentuan saat memegang bola.',
					'Double dribble terjadi ketika pemain menggiring bola, menghentikannya, lalu menggiring kembali atau menggiring bola menggunakan kedua tangan secara bersamaan.',
					'Goaltending terjadi ketika pemain melakukan gangguan ilegal terhadap bola yang sedang berada pada lintasan turun menuju ring atau ketika bola berada dalam kondisi tertentu yang dilindungi peraturan.',
					'Pelanggaran dapat menghasilkan penguasaan bola bagi lawan atau tambahan angka sesuai jenis pelanggarannya.',
					'Peraturan resmi dapat memiliki perbedaan teknis antara kompetisi yang menggunakan ketentuan FIBA dan organisasi lainnya.'
				]
			},
			{
				title: 'Komponen Kondisi Fisik dalam Lay-Up',
				explanation: [
					'Kekuatan otot tungkai membantu pemain melakukan tolakan ketika melompat menuju ring.',
					'Kecepatan membantu pemain bergerak cepat mendekati ring, terutama saat melakukan serangan balik.',
					'Koordinasi menghubungkan gerakan kaki, tangan, dan tubuh agar lay-up dilakukan secara tepat.',
					'Keseimbangan membantu pemain mengontrol posisi tubuh saat melompat dan mendarat.',
					'Kelincahan membantu pemain mengubah arah gerak ketika melewati penjagaan lawan.',
					'Kelentukan dan daya tahan juga mendukung kelancaran gerak serta kemampuan mempertahankan performa selama pertandingan.'
				]
			}
		]
	},
	{
		key: 'relay',
		lessons: [
			{
				title: 'Pengertian Lari Estafet',
				explanation: [
					'Lari estafet adalah nomor lari dalam atletik yang dilakukan secara beregu dengan cara memindahkan tongkat dari satu pelari kepada pelari berikutnya.',
					'Setiap pelari menempuh bagian lintasan yang telah ditentukan dan harus menyerahkan tongkat kepada rekan satu tim di zona pergantian.',
					'Keberhasilan tim tidak hanya ditentukan oleh kecepatan masing-masing pelari, tetapi juga koordinasi dan ketepatan pergantian tongkat.',
					'Nomor estafet yang dikenal dalam atletik antara lain 4 × 100 meter dan 4 × 400 meter.'
				]
			},
			{
				title: 'Peraturan Dasar Lari Estafet',
				explanation: [
					'Setiap tim lari estafet terdiri atas pelari yang bekerja sama membawa tongkat hingga garis finis.',
					'Tongkat harus dipindahkan kepada pelari berikutnya di dalam zona pergantian yang telah ditentukan.',
					'Jika tongkat terjatuh, pelari yang menjatuhkannya harus mengambil kembali tongkat tersebut sesuai ketentuan perlombaan tanpa mengganggu peserta lain.',
					'Pelari tidak boleh menghalangi atau mengganggu pelari dari tim lain.',
					'Tim dapat didiskualifikasi apabila melakukan pelanggaran yang ditentukan dalam peraturan, seperti pergantian tongkat di luar zona yang sah.'
				]
			},
			{
				title: 'Zona Pergantian Tongkat',
				explanation: [
					'Zona pergantian adalah area khusus di lintasan yang digunakan untuk menyerahkan tongkat dari pelari pemberi kepada pelari penerima.',
					'Dalam aturan World Athletics untuk estafet 4 × 100 meter, zona pergantian tongkat memiliki panjang 30 meter.',
					'Tongkat harus berpindah tangan di dalam zona tersebut agar pergantian dinyatakan sah.',
					'Pelari penerima perlu mengatur kecepatan dan posisi agar dapat menerima tongkat tanpa menghambat laju tim.',
					'Kedua pelari harus memahami batas zona dan melakukan latihan pergantian secara teratur.'
				]
			},
			{
				title: 'Teknik Pergantian Visual dan Non-Visual',
				explanation: [
					'Pergantian visual adalah teknik ketika pelari penerima melihat ke arah pelari pemberi saat menerima tongkat.',
					'Pergantian non-visual adalah teknik ketika pelari penerima tidak menoleh ke belakang dan mengandalkan aba-aba serta koordinasi yang telah dilatih.',
					'Pergantian non-visual sering digunakan pada nomor 4 × 100 meter karena membantu pelari mempertahankan kecepatan lari.',
					'Teknik ini membutuhkan komunikasi, ketepatan waktu, dan latihan yang konsisten agar tongkat dapat diterima dengan aman.',
					'Pemilihan teknik pergantian disesuaikan dengan nomor lomba, kemampuan pelari, dan strategi tim.'
				]
			},
			{
				title: 'Teknik Pemberian dan Penerimaan Tongkat',
				explanation: [
					'Pelari pemberi bertugas menyerahkan tongkat kepada pelari berikutnya dengan gerakan yang terarah dan sesuai aba-aba.',
					'Pelari penerima menyiapkan posisi tangan sesuai teknik pergantian yang digunakan.',
					'Dalam teknik dorong ke bawah, pelari penerima menyiapkan tangan dengan telapak terbuka sehingga pemberi dapat menempatkan tongkat ke dalam genggaman.',
					'Dalam teknik dorong ke atas, tongkat diarahkan ke telapak tangan penerima dari arah bawah.',
					'Pergantian harus dilakukan tanpa menjatuhkan tongkat dan tetap berada di dalam zona yang ditentukan.'
				]
			},
			{
				title: 'Strategi Penyusunan Tim Estafet 4 × 100 Meter',
				explanation: [
					'Penyusunan pelari dalam tim estafet perlu mempertimbangkan kecepatan, kemampuan berlari di tikungan, kemampuan berlari di lintasan lurus, dan keterampilan pergantian tongkat.',
					'Pelari pertama biasanya memiliki kemampuan start yang baik karena memulai perlombaan dari posisi start.',
					'Pelari kedua perlu mampu mempertahankan kecepatan pada lintasan lurus.',
					'Pelari ketiga perlu memiliki kemampuan berlari di tikungan dengan baik.',
					'Pelari keempat biasanya dipilih dari pelari yang memiliki kecepatan dan kemampuan menyelesaikan perlombaan dengan kuat.',
					'Strategi tersebut bukan aturan mutlak karena susunan tim dapat disesuaikan dengan karakteristik dan kemampuan setiap pelari.'
				]
			},
			{
				title: 'Cara Membawa Tongkat Estafet',
				explanation: [
					'Tongkat estafet harus dibawa dengan pegangan yang kuat tetapi tetap nyaman agar tidak mudah terlepas.',
					'Pelari perlu memilih posisi genggaman yang memungkinkan tongkat diserahkan dengan mudah kepada pelari berikutnya.',
					'Pegangan yang terlalu kaku dapat mengganggu kenyamanan gerak tangan dan koordinasi ketika berlari.',
					'Cara membawa tongkat yang efisien bertujuan menjaga kontrol, mengurangi gerakan yang tidak perlu, dan mempermudah proses pergantian.',
					'Pelari harus tetap memperhatikan lintasan serta menjaga posisi tubuh agar tidak mengganggu peserta lain.'
				]
			},
			{
				title: 'Kesalahan Umum dan Evaluasi Pergantian',
				explanation: [
					'Kesalahan yang sering terjadi dalam estafet adalah pelari penerima mulai berlari terlalu cepat atau terlalu lambat.',
					'Kesalahan lain adalah aba-aba yang kurang jelas, posisi tangan yang tidak tepat, dan tongkat berpindah tangan di luar zona pergantian.',
					'Jika tongkat hampir terjatuh, kedua pelari perlu menjaga kontrol dan mengutamakan keselamatan sesuai peraturan.',
					'Evaluasi dilakukan dengan mengamati waktu mulai pelari penerima, posisi tangan, komunikasi, dan titik pergantian.',
					'Latihan pergantian secara berulang membantu meningkatkan ketepatan dan mengurangi kehilangan waktu.'
				]
			}
		]
	},
	{
		key: 'breaststroke',
		lessons: [
			{
				title: 'Pengertian Renang Gaya Dada',
				explanation: [
					'Renang gaya dada adalah gaya renang yang dilakukan dengan posisi tubuh menghadap permukaan air, gerakan kedua lengan dan tungkai yang relatif simetris, serta pengambilan napas melalui pengangkatan kepala.',
					'Gaya dada sering disebut gaya katak karena pola gerakan tungkainya menyerupai gerakan kaki katak ketika berenang.',
					'Gerakan gaya dada memerlukan koordinasi antara lengan, tungkai, pernapasan, dan posisi tubuh.',
					'Gerakan yang efisien membantu perenang bergerak maju dengan hambatan air yang lebih kecil.'
				]
			},
			{
				title: 'Tahapan Gerakan Kaki Gaya Dada',
				explanation: [
					'Gerakan kaki gaya dada terdiri atas tahap persiapan, penarikan tumit, pembukaan telapak kaki, tendangan ke arah luar dan belakang, serta gerakan merapatkan kedua kaki.',
					'Pada tahap persiapan, kedua kaki berada dalam posisi lurus dan rapat di belakang tubuh.',
					'Kedua tumit kemudian ditarik mendekati pinggul dengan lutut ditekuk secara terkontrol.',
					'Telapak kaki diarahkan ke luar agar dapat mendorong air ke arah belakang.',
					'Kedua kaki melakukan tendangan melingkar ke luar dan belakang, kemudian dirapatkan kembali.',
					'Setelah tendangan selesai, tubuh berada pada posisi meluncur untuk memanfaatkan dorongan yang dihasilkan.'
				]
			},
			{
				title: 'Gerakan Lengan pada Gaya Dada',
				explanation: [
					'Gerakan lengan gaya dada dimulai dari posisi kedua tangan lurus ke depan dan telapak tangan berdekatan.',
					'Kedua tangan kemudian membuka ke arah luar untuk menangkap dan mendorong air.',
					'Gerakan tangan dilanjutkan dengan menarik air ke arah dalam menuju bagian dada.',
					'Setelah tarikan selesai, kedua tangan kembali diluruskan ke depan untuk membentuk posisi streamline.',
					'Gerakan lengan yang terlalu lebar atau terlalu dalam dapat meningkatkan hambatan air dan mengurangi efisiensi renang.'
				]
			},
			{
				title: 'Teknik Pengambilan Napas',
				explanation: [
					'Pengambilan napas pada renang gaya dada dilakukan ketika tarikan lengan membantu mengangkat bahu dan kepala ke atas permukaan air.',
					'Perenang mengambil udara melalui mulut ketika mulut berada di atas permukaan air.',
					'Setelah mengambil napas, kepala kembali masuk ke air ketika kedua tangan diluruskan ke depan.',
					'Udara dikeluarkan secara bertahap melalui hidung atau mulut ketika wajah berada di dalam air.',
					'Pengambilan napas harus dilakukan secara teratur agar tidak mengganggu koordinasi gerakan lengan dan tungkai.'
				]
			},
			{
				title: 'Koordinasi Gerakan Renang Gaya Dada',
				explanation: [
					'Koordinasi gerakan gaya dada menggabungkan tarikan lengan, pengambilan napas, tendangan kaki, dan fase meluncur.',
					'Secara umum, lengan melakukan tarikan untuk membantu mengangkat kepala dan mengambil napas.',
					'Ketika kedua tangan kembali lurus ke depan, tungkai melakukan tendangan untuk menghasilkan dorongan ke depan.',
					'Setelah tendangan selesai, tubuh berada pada posisi lurus dan meluncur sebelum siklus gerakan berikutnya dimulai.',
					'Gerakan yang terlalu cepat tanpa fase meluncur dapat meningkatkan hambatan air dan membuat tenaga lebih cepat terkuras.'
				]
			},
			{
				title: 'Peran Gerakan Tungkai dan Lengan',
				explanation: [
					'Gerakan tungkai menghasilkan dorongan utama ke depan melalui tendangan yang diarahkan ke luar dan belakang.',
					'Gerakan lengan membantu menangkap air, mengatur posisi tubuh, dan mendukung proses pengambilan napas.',
					'Kedua gerakan harus dilakukan secara seimbang agar tubuh bergerak maju dengan efisien.',
					'Gerakan kaki yang kurang tepat dapat mengurangi dorongan, sedangkan tarikan tangan yang terlalu lebar dapat meningkatkan hambatan.',
					'Perenang perlu menguasai teknik setiap bagian gerak sebelum menggabungkannya menjadi satu rangkaian.'
				]
			},
			{
				title: 'Posisi Tubuh dan Efisiensi Gerakan',
				explanation: [
					'Posisi tubuh yang baik membantu mengurangi hambatan air selama berenang.',
					'Ketika meluncur, tubuh diusahakan berada dalam posisi relatif lurus dengan kedua lengan mengarah ke depan dan kedua kaki rapat.',
					'Kepala sebaiknya tidak diangkat terlalu tinggi karena dapat membuat pinggul dan tungkai turun.',
					'Gerakan tangan yang efisien membantu menjaga keseimbangan tubuh dan mengatur waktu pengambilan napas.',
					'Gerakan yang terlalu besar atau tidak terkoordinasi dapat memperbesar hambatan air dan membuat perenang lebih cepat lelah.'
				]
			},
			{
				title: 'Kesalahan Umum dan Keselamatan di Air',
				explanation: [
					'Kesalahan yang sering terjadi pada gaya dada adalah gerakan kaki tidak simetris, lutut terlalu lebar, telapak kaki tidak mengarah dengan tepat, dan koordinasi lengan serta tungkai yang kurang baik.',
					'Kepala yang terus-menerus diangkat dapat menyebabkan posisi pinggul turun sehingga tubuh mengalami hambatan lebih besar.',
					'Tendangan yang terlalu lemah dapat membuat dorongan maju berkurang, sedangkan gerakan tangan yang terlalu lebar dapat mengganggu posisi tubuh.',
					'Latihan renang harus dilakukan di kolam yang aman dan sesuai kemampuan perenang, dengan pengawasan guru atau petugas yang kompeten.',
					'Perenang tidak boleh memaksakan diri ketika lelah, mengalami kram, atau merasa tidak nyaman di air.',
					'Keselamatan di air mencakup pemanasan, mengenali kedalaman kolam, mematuhi aturan kolam, dan tidak berenang sendirian.'
				]
			}
		]
	}
];
