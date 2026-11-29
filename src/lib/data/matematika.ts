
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

export const mathematicsMaterials: MaterialTopic[] = [
	{
		key: 'arithmetic',
		lessons: [
			{
				title: 'Pengertian Barisan Aritmatika',
				explanation: [
					'Barisan aritmatika adalah susunan bilangan yang memiliki selisih atau beda tetap antara dua suku berurutan.',
					'Suku pertama dilambangkan dengan a, sedangkan suku berikutnya diperoleh dengan menambahkan beda (b) pada suku sebelumnya.',
					'Jika beda positif, barisan bertambah. Jika beda negatif, barisan berkurang. Jika beda nol, semua suku bernilai sama.'
				],
				formulas: ['\\(b=U_2-U_1\\)', '\\(b=U_3-U_2\\)', '\\(b=U_n-U_{n-1}\\)'],
				example: {
					question: 'Tentukan beda dari barisan 5, 9, 13, 17, ...',
					steps: [
						'Identifikasi: \\(U_1=5\\) dan \\(U_2=9\\).',
						'Gunakan rumus: \\(b=U_2-U_1\\).',
						'\\(b=9-5\\).',
						'\\(b=4\\).'
					],
					answer: 'Beda barisan tersebut adalah 4.'
				}
			},
			{
				title: 'Rumus Suku ke-n',
				explanation: [
					'Suku ke-n adalah nilai suku yang berada pada urutan ke-n dalam suatu barisan.',
					'Pada barisan aritmatika, suku dapat ditentukan tanpa menuliskan seluruh suku sebelumnya.',
					'Caranya menggunakan suku pertama, beda, dan nomor suku yang ingin dicari.'
				],
				formulas: [
					'\\(U_n=a+(n-1)\\cdot b\\)',
					'\\(a\\) = suku pertama',
					'\\(b\\) = beda',
					'\\(n\\) = nomor suku'
				],
				example: {
					question: 'Diketahui barisan 5, 9, 13, 17, ... Tentukan suku ke-15.',
					steps: [
						'Identifikasi: \\(a=5\\), \\(b=4\\), dan \\(n=15\\).',
						'Gunakan rumus \\(U_n=a+(n-1)\\cdot b\\).',
						'\\(U_{15}=5+(15-1)\\cdot4\\).',
						'\\(U_{15}=5+14\\cdot4\\).',
						'\\(U_{15}=5+56=61\\).'
					],
					answer: 'Suku ke-15 adalah 61.'
				}
			},
			{
				title: 'Beda dan Pola Barisan',
				explanation: [
					'Beda adalah selisih antara suatu suku dengan suku sebelumnya. Dalam barisan aritmatika, nilai beda selalu tetap.',
					'Jika dua suku yang tidak berurutan diketahui, kita dapat menentukan beda dengan menggunakan rumus suku ke-n untuk membentuk dua persamaan.',
					'Setelah mendapatkan dua persamaan, nilai beda dapat dicari menggunakan metode eliminasi.'
				],
				formulas: [
					'\\(U_n=a+(n-1)\\cdot b\\)',
					'\\(a\\) = suku pertama',
					'\\(b\\) = beda',
					'\\(n\\) = nomor suku'
				],
				example: {
					question: 'Diketahui \\(U_4=19\\) dan \\(U_{10}=49\\). Tentukan bedanya.',
					steps: [
						'Identifikasi: \\(U_4=19\\) dan \\(U_{10}=49\\).',
						'Gunakan rumus suku ke-n: \\(U_n=a+(n-1)\\cdot b\\).',
						'Masukkan nilai \\(U_4\\): \\(19=a+(4-1)\\cdot b\\).',
						'Sederhanakan: \\(a+3b=19\\quad\\text{...(1)}\\).',
						'Masukkan nilai \\(U_{10}\\): \\(49=a+(10-1)\\cdot b\\).',
						'Sederhanakan: \\(a+9b=49\\quad\\text{...(2)}\\).',
						'Eliminasi persamaan (2) dengan persamaan (1).',
						'\\(a+9b=49\\)',
						'\\(a+3b=19\\)',
						'---------------- −',
						'\\(6b=30\\).',
						'Angka 6 menjadi pembagi: \\(b=\\frac{30}{6}\\).',
						'Diperoleh \\(b=5\\).'
					],
					answer: 'Beda barisan tersebut adalah 5.'
				}
			},
			{
				title: 'Pengertian Deret Aritmatika',
				explanation: [
					'Deret aritmatika adalah hasil penjumlahan suku-suku dari suatu barisan aritmatika.',
					'Barisan menunjukkan urutan bilangan, sedangkan deret menunjukkan penjumlahan bilangan-bilangan tersebut.',
					'Contohnya, barisan 2, 5, 8, 11, ... membentuk deret 2 + 5 + 8 + 11 + ...'
				],
				formulas: ['\\(S_n=U_1+U_2+U_3+\\cdots+U_n\\)'],
				example: {
					question: 'Tuliskan deret dari barisan aritmatika 4, 7, 10, 13, ...',
					steps: [
						'Barisan yang diketahui adalah 4, 7, 10, 13, ...',
						'Ubah tanda pemisah antarbilangan menjadi tanda penjumlahan.'
					],
					answer: 'Deretnya adalah 4 + 7 + 10 + 13 + ...'
				}
			},
			{
				title: 'Jumlah n Suku Pertama',
				explanation: [
					'Jumlah n suku pertama adalah hasil penjumlahan suku pertama sampai suku ke-n pada suatu deret aritmatika.',
					'Jumlah tersebut dapat dihitung menggunakan suku pertama dan suku terakhir, atau menggunakan suku pertama dan beda.',
					'Rumus ini membantu menghitung jumlah suku tanpa harus menjumlahkannya satu per satu.'
				],
				formulas: [
					'\\(S_n=\\frac{n}{2}\\left(2a+(n-1)b\\right)\\)',
					'\\(S_n=\\frac{n}{2}(a+U_n)\\)',
					'\\(a\\) = suku pertama',
					'\\(U_n\\) = suku ke-n',
					'\\(b\\) = beda',
					'\\(n\\) = banyak suku'
				],
				example: {
					question: 'Tentukan jumlah 12 suku pertama dari deret 4 + 7 + 10 + 13 + ...',
					steps: [
						'Identifikasi: \\(a=4\\), \\(b=3\\), dan \\(n=12\\).',
						'Gunakan rumus \\(S_n=\\frac{n}{2}(2a+(n-1)b)\\).',
						'\\(S_{12}=\\frac{12}{2}(2(4)+(12-1)\\cdot3)\\).',
						'\\(S_{12}=6(8+33)\\).',
						'\\(S_{12}=6\\cdot41=246\\).'
					],
					answer: 'Jumlah 12 suku pertama adalah 246.'
				}
			},
			{
				title: 'Menentukan Suku dari Jumlah Deret',
				explanation: [
					'Jika jumlah n suku pertama suatu deret aritmatika diketahui, suku ke-n dapat ditentukan dengan mengurangi jumlah n suku pertama dengan jumlah n − 1 suku pertama.',
					'Sₙ merupakan penjumlahan suku pertama sampai suku ke-n, sedangkan Sₙ₋₁ merupakan penjumlahan sampai suku sebelumnya.',
					'Selisih kedua jumlah tersebut adalah suku ke-n.'
				],
				formulas: ['\\(U_n=S_n-S_{n-1}\\)'],
				example: {
					question: 'Diketahui S₈ = 160 dan S₇ = 140. Tentukan U₈.',
					steps: [
						'Identifikasi: \\(S_8=160\\) dan \\(S_7=140\\).',
						'Gunakan rumus \\(U_n=S_n-S_{n-1}\\).',
						'\\(U_8=S_8-S_7\\).',
						'\\(U_8=160-140\\).',
						'\\(U_8=20\\).'
					],
					answer: 'Suku ke-8 adalah 20.'
				}
			}
		]
	},
	{
		key: 'geometric',
		lessons: [
			{
				title: 'Pengertian Barisan Geometri',
				explanation: [
					'Barisan geometri adalah susunan bilangan yang memiliki perbandingan atau rasio tetap antara dua suku berurutan.',
					'Setiap suku diperoleh dengan mengalikan suku sebelumnya dengan suatu bilangan tetap yang disebut rasio.',
					'Rasio dapat bernilai positif maupun negatif, dan tidak boleh nol jika barisan memiliki suku-suku berikutnya.'
				],
				formulas: ['\\(r=\\frac{U_2}{U_1}\\)', '\\(r=\\frac{U_n}{U_{n-1}}\\)'],
				example: {
					question: 'Tentukan rasio dari barisan 6, 18, 54, 162, ...',
					steps: [
						'Identifikasi: \\(U_1=6\\) dan \\(U_2=18\\).',
						'Gunakan rumus \\(r=\\frac{U_2}{U_1}\\).',
						'\\(r=\\frac{18}{6}\\).',
						'\\(r=3\\).'
					],
					answer: 'Rasio barisan tersebut adalah 3.'
				}
			},
			{
				title: 'Rasio dan Rumus Suku ke-n',
				explanation: [
					'Rasio adalah hasil pembagian suatu suku dengan suku sebelumnya.',
					'Jika rasio diketahui, suku ke-n dapat dihitung menggunakan suku pertama dan nomor suku yang dicari.',
					'Barisan geometri menggunakan perkalian rasio, berbeda dengan barisan aritmatika yang menggunakan penjumlahan beda.'
				],
				formulas: [
					'\\(U_n=a\\cdot r^{n-1}\\)',
					'\\(a\\) = suku pertama',
					'\\(r\\) = rasio',
					'\\(n\\) = nomor suku'
				],
				example: {
					question: 'Diketahui U₂ = 6 dan U₅ = 162. Tentukan rumus suku ke-n jika r positif.',
					steps: [
						'Gunakan rumus \\(U_n=a\\cdot r^{n-1}\\).',
						'Masukkan nilai U₂: \\(6=a\\cdot r^{2-1}\\).',
						'Sederhanakan: \\(a\\cdot r=6\\quad\\text{...(1)}\\).',
						'Masukkan nilai U₅: \\(162=a\\cdot r^{5-1}\\).',
						'Sederhanakan: \\(a\\cdot r^4=162\\quad\\text{...(2)}\\).',
						'Bagi persamaan (2) dengan persamaan (1).',
						'\\(\\frac{a\\cdot r^4}{a\\cdot r}=\\frac{162}{6}\\).',
						'Kurangi pangkat dengan basis sama: \\(r^{4-1}=27\\).',
						'\\(r^3=27\\).',
						'Akar pangkat tiga kedua ruas: \\(r=\\sqrt[3]{27}\\).',
						'Diperoleh \\(r=3\\).',
						'Substitusikan r = 3 ke persamaan (1): \\(a\\cdot3=6\\).',
						'\\(a=\\frac{6}{3}=2\\).',
						'Masukkan a = 2 dan r = 3 ke rumus suku ke-n.'
					],
					answer: 'Rumus suku ke-n adalah \\(U_n=2\\cdot3^{n-1}\\).'
				}
			},
			{
				title: 'Deret Geometri Berhingga',
				explanation: [
					'Deret geometri berhingga adalah penjumlahan suku-suku barisan geometri dengan jumlah suku yang terbatas.',
					'Setiap suku diperoleh dengan mengalikan suku sebelumnya dengan rasio yang sama.',
					'Untuk rasio positif kurang dari satu, gunakan bentuk rumus dengan 1 − r. Untuk rasio lebih dari satu, gunakan bentuk rumus dengan r − 1.'
				],
				formulas: [
					'\\(S_n=\\frac{a(1-r^n)}{1-r},\\quad 0<r<1\\)',
					'\\(S_n=\\frac{a(r^n-1)}{r-1},\\quad r>1\\)',
					'\\(a\\) = suku pertama',
					'\\(r\\) = rasio',
					'\\(n\\) = banyak suku'
				],
				example: {
					question: 'Tentukan jumlah lima suku pertama dari deret 2 + 4 + 8 + 16 + ...',
					steps: [
						'Identifikasi: \\(a=2\\), \\(r=2\\), dan \\(n=5\\).',
						'Karena \\(r>1\\), gunakan rumus \\(S_n=\\frac{a(r^n-1)}{r-1}\\).',
						'\\(S_5=\\frac{2(2^5-1)}{2-1}\\).',
						'\\(S_5=\\frac{2(32-1)}{1}\\).',
						'\\(S_5=2\\cdot31=62\\).'
					],
					answer: 'Jumlah lima suku pertama adalah 62.'
				}
			},
			{
				title: 'Jumlah n Suku Pertama',
				explanation: [
					'Jumlah n suku pertama merupakan hasil penjumlahan suku pertama hingga suku ke-n pada deret geometri.',
					'Rumus yang digunakan bergantung pada nilai rasio. Untuk r = 1, semua suku bernilai sama sehingga jumlahnya adalah n dikalikan suku pertama.',
					'Untuk rasio positif kurang dari satu, gunakan rumus dengan 1 − r. Untuk rasio lebih dari satu, gunakan rumus dengan r − 1.'
				],
				formulas: [
					'\\(S_n=\\frac{a(1-r^n)}{1-r},\\quad 0<r<1\\)',
					'\\(S_n=\\frac{a(r^n-1)}{r-1},\\quad r>1\\)',
					'\\(S_n=n\\cdot a,\\quad r=1\\)'
				],
				example: {
					question: 'Diketahui \\(a=3\\), \\(r=2\\), dan \\(n=4\\). Tentukan jumlah empat suku pertama.',
					steps: [
						'Identifikasi: \\(a=3\\), \\(r=2\\), dan \\(n=4\\).',
						'Karena \\(r>1\\), gunakan rumus \\(S_n=\\frac{a(r^n-1)}{r-1}\\).',
						'\\(S_4=\\frac{3(2^4-1)}{2-1}\\).',
						'\\(S_4=\\frac{3(16-1)}{1}\\).',
						'\\(S_4=3\\cdot15=45\\).'
					],
					answer: 'Jumlah empat suku pertama adalah 45.'
				}
			},
			{
				title: 'Deret Geometri Tak Hingga',
				explanation: [
					'Deret geometri tak hingga adalah penjumlahan suku-suku barisan geometri yang jumlah sukunya tidak terbatas.',
					'Tidak semua deret geometri tak hingga memiliki jumlah yang bernilai terbatas.',
					'Untuk rasio positif, deret memiliki jumlah hingga jika rasionya lebih besar dari 0 dan lebih kecil dari 1.',
					'Jika syarat tersebut terpenuhi, jumlah deret tak hingga dapat dihitung menggunakan suku pertama dan rasio.'
				],
				formulas: [
					'\\(S_\\infty=\\frac{a}{1-r}\\)',
					'\\(a\\) = suku pertama',
					'\\(r\\) = rasio'
				],
				example: {
					question: 'Tentukan jumlah deret tak hingga 24 + 12 + 6 + 3 + ...',
					steps: [
						'Identifikasi: \\(a=24\\) dan \\(r=\\frac{12}{24}=\\frac{1}{2}\\).',
						'Gunakan rumus \\(S_\\infty=\\frac{a}{1-r}\\).',
						'\\(S_\\infty=\\frac{24}{1-\\frac{1}{2}}\\).',
						'\\(S_\\infty=\\frac{24}{\\frac{1}{2}}=48\\).'
					],
					answer: 'Jumlah deret geometri tak hingga adalah 48.'
				}
			},
			{
				title: 'Deret Geometri Tak Hingga pada Soal Pantulan',
				explanation: [
					'Deret geometri tak hingga dapat digunakan untuk menyelesaikan soal benda yang dijatuhkan atau dipantulkan berulang kali.',
					'Pada soal pantulan, benda bergerak dari ketinggian awal H, kemudian memantul hingga mencapai ketinggian yang semakin rendah.',
					'Jika perbandingan tinggi pantulan terhadap tinggi sebelumnya tetap, peristiwa tersebut membentuk barisan geometri.',
					'Jumlah seluruh lintasan terdiri atas ketinggian awal dan dua kali setiap tinggi pantulan berikutnya karena setiap pantulan dilalui saat naik dan turun.'
				],
				formulas: [
					'\\(S_\\infty=\\frac{b+a}{b-a}\\cdot H\\)',
					'\\(S_\\infty=H+\\frac{2h}{1-r}\\)',
					'\\(h=H\\cdot\\frac{a}{b}\\)',
					'\\(a\\) = pembilang rasio',
					'\\(b\\) = penyebut rasio',
					'\\(H\\) = ketinggian awal',
					'\\(h\\) = tinggi pantulan pertama',
					'\\(r\\) = rasio pantulan'
				],
				example: {
					question: 'Sebuah bola dijatuhkan dari ketinggian 10 meter. Setiap pantulan mencapai \\(\\frac{3}{5}\\) dari ketinggian sebelumnya. Tentukan jumlah seluruh lintasan bola sampai berhenti.',
					steps: [
						'Identifikasi: H = 10 meter, a = 3, dan b = 5.',
						'Tentukan rasio pantulan: \\(r=\\frac{a}{b}=\\frac{3}{5}\\).',
						'Gunakan rumus \\(S_\\infty=\\frac{b+a}{b-a}\\cdot H\\).',
						'\\(S_\\infty=\\frac{5+3}{5-3}\\cdot10\\).',
						'\\(S_\\infty=\\frac{8}{2}\\cdot10\\).',
						'\\(S_\\infty=4\\cdot10=40\\) meter.'
					],
					answer: 'Jumlah seluruh lintasan bola adalah 40 meter.'
				}
			}
		]
	},
	{
		key: 'interest',
		lessons: [
			{
				title: 'Bunga Tunggal',
				explanation: [
					'Bunga tunggal adalah bunga yang dihitung berdasarkan modal awal selama jangka waktu tertentu.',
					'Besarnya bunga setiap periode tetap selama persentase bunga dan lama periode tidak berubah.',
					'Bunga tunggal dihitung dari modal awal, sehingga bunga yang diperoleh tidak ditambahkan ke dasar perhitungan bunga periode berikutnya.',
					'Jumlah modal setelah ditambah bunga diperoleh dengan menjumlahkan modal awal dan besar bunga.'
				],
				formulas: [
					'\\(I=M\\times\\frac{p}{100}\\times t\\)',
					'\\(M_n=M+I\\)',
					'\\(M\\) = modal awal',
					'\\(p\\) = persentase suku bunga',
					'\\(t\\) = lama menabung, disesuaikan dengan periode suku bunga',
					'\\(I\\) = besar bunga',
					'\\(M_n\\) = modal setelah ditambah bunga'
				],
				example: {
					question: 'Budi menabung Rp4.000.000 dengan bunga tunggal 9% per tahun selama 8 bulan. Berapa jumlah tabungan akhirnya?',
					steps: [
						'Identifikasi: \\(M=\\text{Rp}4.000.000\\), \\(p=9\\), dan \\(t=\\frac{8}{12}\\) tahun.',
						'Gunakan rumus \\(I=M\\times\\frac{p}{100}\\times t\\).',
						'\\(I=4.000.000\\times\\frac{9}{100}\\times\\frac{8}{12}\\).',
						'\\(I=4.000.000\\times0,09\\times\\frac{8}{12}\\).',
						'\\(I=\\text{Rp}240.000\\).',
						'Gunakan rumus \\(M_n=M+I\\).',
						'\\(M_n=4.000.000+240.000=\\text{Rp}4.240.000\\).'
					],
					answer: 'Jumlah tabungan akhir adalah Rp4.240.000.'
				}
			},
			{
				title: 'Bunga Majemuk',
				explanation: [
					'Bunga majemuk adalah bunga yang dihitung berdasarkan modal yang telah bertambah karena bunga dari periode sebelumnya.',
					'Setiap bunga yang diperoleh pada suatu periode ditambahkan ke modal, sehingga menjadi dasar perhitungan bunga pada periode berikutnya.',
					'Karena bunga ikut menghasilkan bunga, bunga majemuk sering disebut bunga berbunga.'
				],
				formulas: [
					'\\(M_n=M_0\\times(1+i)^n\\)',
					'\\(M_0\\) = modal awal',
					'\\(i\\) = suku bunga per periode dalam bentuk desimal',
					'\\(n\\) = jumlah periode',
					'\\(M_n\\) = modal akhir setelah n periode'
				],
				example: {
					question: 'Modal Rp1.000.000 disimpan dengan bunga majemuk 10% per tahun selama 3 tahun. Tentukan modal akhirnya.',
					steps: [
						'Identifikasi: \\(M_0=\\text{Rp}1.000.000\\), \\(i=10\\%=0,10\\), dan \\(n=3\\).',
						'Gunakan rumus \\(M_n=M_0\\times(1+i)^n\\).',
						'\\(M_3=1.000.000\\times(1+0,10)^3\\).',
						'\\(M_3=1.000.000\\times(1,1)^3\\).',
						'\\(M_3=1.000.000\\times1,331\\).',
						'\\(M_3=\\text{Rp}1.331.000\\).'
					],
					answer: 'Modal akhir adalah Rp1.331.000.'
				}
			},
			{
				title: 'Perhitungan Modal dan Bunga',
				explanation: [
					'Dalam perhitungan bunga majemuk, modal awal, modal akhir, suku bunga, dan lama penyimpanan saling berhubungan.',
					'Jika modal awal, modal akhir, dan lama penyimpanan diketahui, suku bunga per periode dapat ditentukan.',
					'Modal akhir adalah jumlah modal setelah memperoleh bunga selama beberapa periode.'
				],
				formulas: [
					'\\(M_n=M_0\\times(1+i)^n\\)',
					'\\(i=\\sqrt[n]{\\frac{M_n}{M_0}}-1\\)',
					'\\(I=M_n-M_0\\)',
					'\\(M_0\\) = modal awal',
					'\\(M_n\\) = modal akhir',
					'\\(i\\) = suku bunga per periode',
					'\\(n\\) = jumlah periode',
					'\\(I\\) = total bunga'
				],
				example: {
					question: 'Modal Rp2.000.000 menjadi Rp2.420.000 setelah 2 tahun dengan bunga majemuk. Tentukan suku bunga per tahun.',
					steps: [
						'Identifikasi: \\(M_0=2.000.000\\), \\(M_2=2.420.000\\), dan \\(n=2\\).',
						'Gunakan rumus \\(M_n=M_0\\times(1+i)^n\\).',
						'\\(2.420.000=2.000.000\\times(1+i)^2\\).',
						'Bagi kedua ruas dengan 2.000.000.',
						'\\(1,21=(1+i)^2\\).',
						'Akar kuadrat kedua ruas: \\(1,1=1+i\\).',
						'\\(i=1,1-1=0,1\\).',
						'\\(i=10\\%\\).'
					],
					answer: 'Suku bunga majemuk adalah 10% per tahun.'
				}
			},
			{
				title: 'Pengertian Anuitas',
				explanation: [
					'Anuitas adalah sistem pembayaran pinjaman atau kewajiban keuangan dalam jumlah yang tetap pada setiap periode pembayaran.',
					'Setiap pembayaran anuitas terdiri atas dua bagian, yaitu bunga dan angsuran pokok pinjaman.',
					'Meskipun jumlah pembayaran setiap periode tetap, bagian bunga dan angsuran pokok dapat berubah.',
					'Pastikan suku bunga dan jumlah periode menggunakan satuan waktu yang sama.'
				],
				formulas: [
					'\\(A=P\\times\\frac{i(1+i)^n}{(1+i)^n-1}\\)',
					'\\(A\\) = besar anuitas atau cicilan tetap per periode',
					'\\(P\\) = pokok pinjaman',
					'\\(i\\) = suku bunga per periode dalam bentuk desimal',
					'\\(n\\) = jumlah periode pembayaran'
				],
				example: {
					question: 'Suatu pinjaman sebesar Rp10.000.000,00 akan dilunasi dengan sistem anuitas bulanan selama 4 bulan dengan bunga 2% per bulan. Jika diketahui faktor perhitungan sebesar 0,262624, tentukan besar anuitasnya.',
					steps: [
						'Identifikasi: \\(P=\\text{Rp}10.000.000\\), \\(i=2\\%=0,02\\), dan \\(n=4\\) bulan.',
						'Gunakan rumus \\(A=P\\times\\frac{i(1+i)^n}{(1+i)^n-1}\\).',
						'\\(A=10.000.000\\times\\frac{0,02(1+0,02)^4}{(1+0,02)^4-1}\\).',
						'\\(A=10.000.000\\times\\frac{0,02(1,02)^4}{(1,02)^4-1}\\).',
						'\\((1,02)^4=1,08243216\\).',
						'\\(A=10.000.000\\times\\frac{0,02\\times1,08243216}{1,08243216-1}\\).',
						'Pembilang: \\(0,02\\times1,08243216=0,0216486432\\).',
						'Penyebut: \\(1,08243216-1=0,08243216\\).',
						'\\(\\frac{0,0216486432}{0,08243216}\\approx0,262624\\).',
						'\\(A=10.000.000\\times0,262624\\).',
						'\\(A=\\text{Rp}2.626.240\\).'
					],
					answer: 'Besar anuitas atau cicilan tetap setiap bulan adalah sekitar Rp2.626.240,00.'
				}
			},
			{
				title: 'Perhitungan Angsuran',
				explanation: [
					'Angsuran pokok adalah bagian pembayaran yang digunakan untuk mengurangi jumlah pinjaman.',
					'Dalam sistem anuitas, pembayaran total tetap, tetapi bagian bunga dan angsuran pokok dapat berubah setiap periode.',
					'Bunga periode berjalan dihitung dari saldo pinjaman sebelum pembayaran dilakukan.',
					'Angsuran pokok diperoleh dengan mengurangi pembayaran anuitas dengan bunga periode tersebut.'
				],
				formulas: [
					'\\(\\text{Bunga periode ke-}n=i\\cdot\\text{saldo pinjaman}\\)',
					'\\(\\text{Angsuran pokok}=\\text{anuitas}-\\text{bunga}\\)',
					'\\(\\text{Angsuran pokok berikutnya}=\\text{angsuran pokok sebelumnya}\\cdot(1+i)\\)'
				],
				example: {
					question: 'Pembayaran anuitas Rp1.500.000 per bulan. Angsuran pokok pertama Rp1.100.000 dan bunga 2% per bulan. Tentukan angsuran pokok ketiga.',
					steps: [
						'Identifikasi: angsuran pokok pertama = Rp1.100.000 dan \\(i=2\\%=0,02\\).',
						'Angsuran pokok berikutnya meningkat dengan faktor (1 + i).',
						'\\(\\text{Angsuran pokok kedua}=1.100.000\\times1,02=\\text{Rp}1.122.000\\).',
						'\\(\\text{Angsuran pokok ketiga}=1.122.000\\times1,02\\).',
						'\\(\\text{Angsuran pokok ketiga}=\\text{Rp}1.144.440\\).'
					],
					answer: 'Angsuran pokok ketiga adalah Rp1.144.440.'
				}
			}
		]
	},
	{
		key: 'functions',
		lessons: [
			{
				title: 'Pengertian Fungsi',
				explanation: [
					'Fungsi adalah hubungan yang memasangkan setiap anggota daerah asal (domain) dengan tepat satu anggota daerah kawan (kodomain).',
					'Anggota kodomain yang benar-benar memiliki pasangan dari domain disebut daerah hasil (range).',
					'Fungsi biasanya ditulis menggunakan notasi f(x), dengan x sebagai variabel masukan dan f(x) sebagai nilai keluaran.',
					'Bentuk fungsi linear yang sering digunakan adalah f(x) = ax + b. Pada bentuk ini, a dan b merupakan konstanta.'
				],
				formulas: [
					'\\(y=f(x)\\text{ atau } f(x)\\)',
					'\\(f(x)=ax+b\\)',
					'\\(f(a)=\\text{nilai fungsi saat }x=a\\)'
				],
				example: {
					question: 'Diketahui f(x) = 3x − 5 dan f(p) = 13. Tentukan nilai p.',
					steps: [
						'Substitusikan x = p ke fungsi: \\(f(p)=3p-5\\).',
						'Diketahui f(p) = 13, sehingga \\(3p-5=13\\).',
						'\\(3p=13+5\\).',
						'\\(3p=18\\).',
						'\\(p=\\frac{18}{3}=6\\).'
					],
					answer: 'Nilai p adalah 6.'
				}
			},
			{
				title: 'Operasi Komposisi Fungsi',
				explanation: [
					'Komposisi fungsi adalah penggabungan dua fungsi atau lebih sehingga keluaran dari satu fungsi menjadi masukan bagi fungsi berikutnya.',
					'Pada (f ∘ g)(x), fungsi g dikerjakan terlebih dahulu, kemudian hasilnya dimasukkan ke fungsi f.',
					'Urutan komposisi perlu diperhatikan karena (f ∘ g)(x) pada umumnya berbeda dengan (g ∘ f)(x).',
					'Komposisi juga dapat dilakukan dengan fungsi yang sama secara berulang.'
				],
				formulas: [
					'\\((f\\circ g)(x)=f(g(x))\\)',
					'\\((g\\circ f)(x)=g(f(x))\\)',
					'\\((f\\circ f)(x)=f(f(x))\\)',
					'\\((g\\circ g)(x)=g(g(x))\\)'
				],
				example: {
					question: 'Diketahui f(x) = 2x + 1 dan g(x) = x + 3. Tentukan (f ∘ g)(x) dan (g ∘ f)(x).',
					steps: [
						'Untuk komposisi pertama, gunakan \\((f\\circ g)(x)=f(g(x))\\).',
						'\\(f(x+3)=2(x+3)+1\\).',
						'\\(=2x+6+1=2x+7\\).',
						'Untuk komposisi kedua, gunakan \\((g\\circ f)(x)=g(f(x))\\).',
						'\\(g(2x+1)=(2x+1)+3\\).',
						'\\(=2x+4\\).'
					],
					answer: '\\((f\\circ g)(x)=2x+7\\) dan \\((g\\circ f)(x)=2x+4\\).'
				}
			},
			{
				title: 'Menentukan Fungsi Komposisi',
				explanation: [
					'Untuk menentukan hasil komposisi fungsi, masukkan seluruh bentuk fungsi pertama ke variabel fungsi berikutnya.',
					'Jika salah satu fungsi belum diketahui, gunakan informasi komposisi untuk membentuk persamaan, kemudian selesaikan persamaan tersebut.',
					'Perhatikan urutan fungsi dan lakukan operasi aljabar secara bertahap.',
					'Komposisi fungsi juga dapat digunakan untuk menentukan fungsi yang belum diketahui jika hasil komposisi dan salah satu fungsi telah diberikan.'
				],
				formulas: [
					'\\((f\\circ g)(x)=f(g(x))\\)',
					'\\((g\\circ f)(x)=g(f(x))\\)'
				],
				example: {
					question: 'Diketahui (f ∘ g)(x) = 4x − 5 dan f(x) = x + 1. Tentukan g(x).',
					steps: [
						'Gunakan definisi komposisi: \\(f(g(x))=4x-5\\).',
						'Karena \\(f(x)=x+1\\), maka \\(f(g(x))=g(x)+1\\).',
						'\\(g(x)+1=4x-5\\).',
						'Pindahkan 1 ke ruas kanan: \\(g(x)=4x-5-1\\).',
						'\\(g(x)=4x-6\\).'
					],
					answer: 'Fungsi yang dicari adalah \\(g(x)=4x-6\\).'
				}
			},
			{
				title: 'Menentukan Fungsi dari Komposisi',
				explanation: [
					'Selain menentukan hasil komposisi, kita juga dapat mencari fungsi f(x) atau g(x) yang belum diketahui.',
					'Caranya adalah memasukkan fungsi yang diketahui ke dalam fungsi komposisi, kemudian menyelesaikan persamaan yang terbentuk.',
					'Jika bentuk fungsi yang diketahui berupa fungsi linear, persamaan dapat diselesaikan menggunakan operasi aljabar sederhana.'
				],
				formulas: [
					'\\((f\\circ g)(x)=f(g(x))\\)',
					'\\((g\\circ f)(x)=g(f(x))\\)'
				],
				example: {
					question: 'Diketahui (f ∘ g)(x) = 2x + 6 dan g(x) = 2x + 1. Tentukan f(x).',
					steps: [
						'Gunakan definisi komposisi: \\(f(g(x))=2x+6\\).',
						'Masukkan \\(g(x)=2x+1\\), sehingga \\(f(2x+1)=2x+6\\).',
						'Misalkan \\(u=2x+1\\), maka \\(x=\\frac{u-1}{2}\\).',
						'Substitusikan ke persamaan: \\(f(u)=2\\left(\\frac{u-1}{2}\\right)+6\\).',
						'Sederhanakan: \\(f(u)=u-1+6\\).',
						'\\(f(u)=u+5\\).',
						'Ganti u dengan x.'
					],
					answer: 'Fungsi yang dicari adalah \\(f(x)=x+5\\).'
				}
			},
			{
				title: 'Domain Fungsi dan Komposisi',
				explanation: [
					'Domain adalah himpunan nilai masukan yang diperbolehkan untuk suatu fungsi.',
					'Pada fungsi pecahan, penyebut tidak boleh bernilai nol.',
					'Pada fungsi akar kuadrat, bilangan di dalam akar harus lebih besar dari atau sama dengan nol.',
					'Pada komposisi fungsi, nilai masukan harus memenuhi syarat fungsi yang dikerjakan terlebih dahulu dan fungsi berikutnya.',
					'Karena itu, domain komposisi perlu memperhatikan syarat dari kedua fungsi.',
					'Kenali tanda pertidaksamaan berikut agar lebih mudah membaca syarat domain:',
					'\\(<\\) berarti kurang dari. Contoh: \\(x<3\\), artinya x harus lebih kecil dari 3.',
					'\\(\\leq\\) berarti kurang dari atau sama dengan. Contoh: \\(x\\leq3\\), artinya x boleh bernilai 3 atau lebih kecil dari 3.',
					'\\(>\\) berarti lebih dari. Contoh: \\(x>3\\), artinya x harus lebih besar dari 3.',
					'\\(\\geq\\) berarti lebih dari atau sama dengan. Contoh: \\(x\\geq3\\), artinya x boleh bernilai 3 atau lebih besar dari 3.',
					'\\(\\neq\\) berarti tidak sama dengan. Contoh: \\(x\\neq3\\), artinya x boleh bernilai apa saja selain 3.',
					'Trik mengingat: tanda yang memiliki garis bawah (≤ dan ≥) memperbolehkan angka batasnya ikut. Tanda ≠ justru mengecualikan angka yang disebutkan.'
				],
				formulas: [
					'\\(\\text{Penyebut}\\neq0\\)',
					'\\(\\text{Isi akar}\\geq0\\)'
				],
				example: {
					question: 'Diketahui \\(f(x)=\\frac{x+1}{x-2}\\) dan \\(g(x)=\\sqrt{x+3}\\). Tentukan domain dari (f ∘ g)(x).',
					steps: [
						'Gunakan komposisi: \\((f\\circ g)(x)=f(g(x))\\).',
						'Masukkan \\(g(x)=\\sqrt{x+3}\\) ke fungsi f.',
						'\\((f\\circ g)(x)=\\frac{\\sqrt{x+3}+1}{\\sqrt{x+3}-2}\\).',
						'Syarat akar: \\(x+3\\geq0\\), sehingga \\(x\\geq-3\\).',
						'Syarat penyebut: \\(\\sqrt{x+3}-2\\neq0\\).',
						'\\(\\sqrt{x+3}\\neq2\\).',
						'Kuadratkan kedua ruas: \\(x+3\\neq4\\), sehingga \\(x\\neq1\\).',
						'Gabungkan kedua syarat domain.'
					],
					answer: 'Domainnya adalah semua x dengan \\(x\\geq-3\\) dan \\(x\\neq1\\).'
				}
			},
			{
				title: 'Pengertian Fungsi Invers',
				explanation: [
					'Fungsi invers adalah fungsi yang membalik hubungan masukan dan keluaran dari suatu fungsi.',
					'Jika suatu fungsi memetakan x menjadi y, fungsi invers memetakan y kembali menjadi x.',
					'Fungsi invers ditulis dengan notasi f⁻¹(x). Notasi ini bukan berarti satu dibagi f(x).',
					'Sebuah fungsi memiliki invers sebagai fungsi jika setiap keluaran yang digunakan memiliki tepat satu masukan asal.'
				],
				formulas: [
					'\\(y=f(x)\\)',
					'\\(x=f^{-1}(y)\\)',
					'\\(f^{-1}(f(x))=x\\)'
				],
				example: {
					question: 'Jika f(2) = 7 dan fungsi memiliki invers, tentukan nilai f⁻¹(7).',
					steps: [
						'Informasi f(2) = 7 berarti fungsi memetakan 2 menjadi 7.',
						'Fungsi invers membalik pemetaan tersebut.',
						'Maka \\(f^{-1}(7)=2\\).'
					],
					answer: 'Nilai f⁻¹(7) adalah 2.'
				}
			},
			{
				title: 'Menentukan Fungsi Invers',
				explanation: [
					'Untuk menentukan invers fungsi, ubah f(x) menjadi y terlebih dahulu.',
					'Tukar posisi x dan y, lalu selesaikan persamaan agar y menjadi variabel tunggal.',
					'Bentuk akhir y merupakan fungsi invers.',
					'Untuk fungsi linear, invers dapat diperoleh dengan rumus cepat. Untuk fungsi lain, perhatikan batasan domain agar inversnya merupakan fungsi.'
				],
				formulas: [
					'Jika \\(f(x)=ax+b\\), maka:',
					'\\(f^{-1}(x)=\\frac{x-b}{a},\\quad a\\neq0\\)'
				],
				example: {
					question: 'Diketahui f(x) = 2x + 3. Tentukan f⁻¹(x).',
					steps: [
						'Misalkan \\(y=2x+3\\).',
						'Pindahkan 3 ke ruas kiri: \\(y-3=2x\\).',
						'Bagi kedua ruas dengan 2: \\(x=\\frac{y-3}{2}\\).',
						'Tukar x dan y: \\(y=\\frac{x-3}{2}\\).',
						'Ganti y dengan notasi invers.'
					],
					answer: '\\(f^{-1}(x)=\\frac{x-3}{2}\\).'
				}
			},
			{
				title: 'Rumus Cepat Invers Beberapa Fungsi',
				explanation: [
					'Selain menggunakan langkah menukar x dan y, terdapat rumus cepat untuk menentukan invers beberapa bentuk fungsi.',
					'Rumus cepat dapat digunakan selama bentuk fungsi dan syaratnya sesuai.',
					'Untuk fungsi pecahan atau rasional, penyebut fungsi awal tidak boleh nol dan determinan ad − bc tidak boleh nol.',
					'Untuk fungsi kuadrat atau akar, perhatikan batasan domain agar fungsi memiliki invers.'
				],
				formulas: [
					'Fungsi linear:',
					'Jika \\(f(x)=ax+b\\), maka \\(f^{-1}(x)=\\frac{x-b}{a}\\), dengan \\(a\\neq0\\).',
					'Fungsi pecahan/rasional:',
					'Jika \\(f(x)=\\frac{ax+b}{cx+d}\\), maka \\(f^{-1}(x)=\\frac{-dx+b}{cx-a}\\), dengan \\(ad-bc\\neq0\\).'
				],
				example: {
					question: 'Tentukan invers dari \\(f(x)=\\frac{2x+3}{x+4}\\).',
					steps: [
						'Identifikasi: a = 2, b = 3, c = 1, dan d = 4.',
						'Gunakan rumus invers fungsi rasional: \\(f^{-1}(x)=\\frac{-dx+b}{cx-a}\\).',
						'Masukkan nilai a, b, c, dan d.',
						'\\(f^{-1}(x)=\\frac{-4x+3}{x-2}\\).'
					],
					answer: 'Inversnya adalah \\(f^{-1}(x)=\\frac{-4x+3}{x-2}\\), dengan \\(x\\neq2\\).'
				}
			},
			{
				title: 'Invers Fungsi dengan Batasan Domain',
				explanation: [
					'Beberapa fungsi tidak memiliki invers sebagai fungsi jika domainnya tidak dibatasi.',
					'Fungsi kuadrat dapat memiliki invers jika domain dibatasi pada bagian yang membuat fungsi selalu naik atau selalu turun.',
					'Fungsi akar juga memiliki batasan domain dan range yang perlu diperhatikan ketika menentukan invers.',
					'Setelah mendapatkan invers, perhatikan domain dan range agar keduanya sesuai dengan fungsi asal.'
				],
				formulas: [
					'Jika \\(f(x)=x^2+4\\) dengan \\(x\\geq0\\), maka:',
					'\\(f^{-1}(x)=\\sqrt{x-4}\\)',
					'Jika \\(f(x)=\\sqrt{x+1}\\) dengan \\(x\\geq-1\\), maka:',
					'\\(f^{-1}(x)=x^2-1,\\quad x\\geq0\\)'
				],
				example: {
					question: 'Diketahui \\(f(x)=x^2+4\\) dengan domain \\(x\\geq0\\). Tentukan inversnya.',
					steps: [
						'Misalkan \\(y=x^2+4\\).',
						'Pindahkan 4 ke ruas kiri: \\(y-4=x^2\\).',
						'Akar kuadrat kedua ruas: \\(x=\\sqrt{y-4}\\).',
						'Tukar x dan y: \\(y=\\sqrt{x-4}\\).',
						'Karena hasil fungsi awal minimal 4, domain invers adalah \\(x\\geq4\\).'
					],
					answer: '\\(f^{-1}(x)=\\sqrt{x-4}\\), dengan domain \\(x\\geq4\\).'
				}
			},
			{
				title: 'Invers dari Fungsi Komposisi',
				explanation: [
					'Invers dari komposisi dua fungsi dapat ditentukan dengan membalik urutan fungsi dan menggunakan invers masing-masing fungsi.',
					'Jika komposisi yang diketahui adalah f ∘ g, maka inversnya adalah g⁻¹ ∘ f⁻¹.',
					'Ketika soal meminta nilai invers komposisi pada suatu masukan, perhatikan urutan pengerjaan fungsi invers.'
				],
				formulas: [
					'\\((f\\circ g)^{-1}=g^{-1}\\circ f^{-1}\\)',
					'\\((f\\circ g)^{-1}(x)=g^{-1}(f^{-1}(x))\\)'
				],
				example: {
					question: 'Diketahui f(x) = 3x − 2 dan g(x) = x + 4. Tentukan (f ∘ g)⁻¹(x).',
					steps: [
						'Hitung komposisi: \\((f\\circ g)(x)=f(x+4)\\).',
						'\\(f(x+4)=3(x+4)-2=3x+10\\).',
						'Misalkan \\(y=3x+10\\).',
						'Tukar x dan y: \\(x=3y+10\\).',
						'Pindahkan 10: \\(x-10=3y\\).',
						'Bagi dengan 3: \\(y=\\frac{x-10}{3}\\).'
					],
					answer: '\\((f\\circ g)^{-1}(x)=\\frac{x-10}{3}\\).'
				}
			}
		]
	}
];
