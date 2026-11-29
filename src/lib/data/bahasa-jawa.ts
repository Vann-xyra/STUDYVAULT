export type JawaLanguage = 'id' | 'en';

export type LocalizedText = {
	id: string;
	en: string;
};

export type LocalizedList = {
	id: string[];
	en: string[];
};

export type JawaExample = {
	title: LocalizedText;
	content: LocalizedText;
	analysis?: LocalizedList;
};

export type JawaLesson = {
	title: LocalizedText;
	explanation: LocalizedList;
	keyPoints?: LocalizedList;
	example?: JawaExample;
};

export type JawaTopic = {
	number: string;
	key: string;
	title: LocalizedText;
	description: LocalizedText;
	subtopics: LocalizedList;
	lessons: JawaLesson[];
};

export const bahasaJawaMaterials: JawaTopic[] = [
	// =========================================================
	// BAB 1 — SASTRA PIWULANG MACAPAT
	// =========================================================
	{
		number: '01',
		key: 'macapat',
		title: {
			id: 'Sastra Piwulang Macapat',
			en: 'Macapat Didactic Literature'
		},
		description: {
			id: 'Mempelajari sastra piwulang, tembang macapat, serat piwulang, serta nilai-nilai luhur yang terkandung di dalamnya.',
			en: 'Learn about didactic literature, macapat poetry, traditional teaching texts, and the values they contain.'
		},
		subtopics: {
			id: [
				'Pengertian sastra piwulang',
				'Sastra klasik dan sastra modern',
				'Pengertian dan aturan tembang macapat',
				'Sebelas jenis tembang macapat',
				'Serat Tripama, Wulang Sunu, Kalatidha, dan Sasana Sunu',
				'Memahami dan nggancarake tembang',
				'Piwulang tersurat dan tersirat',
				'Purwakanthi dan tembung garba',
				'Membuat tembang Dhandhanggula dan Sinom'
			],
			en: [
				'Introduction to didactic literature',
				'Classical and modern literature',
				'Macapat poetry and its rules',
				'Eleven types of macapat poetry',
				'Tripama, Wulang Sunu, Kalatidha, and Sasana Sunu',
				'Understanding and paraphrasing macapat',
				'Explicit and implicit teachings',
				'Purwakanthi and combined words',
				'Writing Dhandhanggula and Sinom poetry'
			]
		},
		lessons: [
			{
				title: {
					id: 'Pengertian Sastra Piwulang',
					en: 'Introduction to Didactic Literature'
				},
				explanation: {
					id: [
						'Sastra piwulang yaiku karya sastra sing ngemot piwulang, tuntunan, utawa nasihat babagan urip. Sastra iki nduweni tujuan menehi tuntunan supaya manungsa bisa tumindak kanthi becik.',
						'Piwulang yang disampaikan dapat berupa ajaran tentang budi pekerti, tata krama, hubungan dengan sesama, tanggung jawab, dan cara menjalani kehidupan.',
						'Dalam sastra Jawa, ajaran tersebut dapat disampaikan secara langsung maupun melalui cerita, tokoh, dan tembang.'
					],
					en: [
						'Didactic literature is a literary work containing teachings, guidance, or advice about life.',
						'Its teachings may cover character, manners, relationships, responsibility, and how to live properly.',
						'In Javanese literature, these lessons can be conveyed directly or through stories, characters, and poetry.'
					]
				},
				keyPoints: {
					id: [
						'Sastra piwulang berisi tuntunan atau nasihat kehidupan.',
						'Tujuannya membentuk perilaku dan budi pekerti yang baik.',
						'Piwulang dapat disampaikan secara tersurat maupun tersirat.'
					],
					en: [
						'Didactic literature contains guidance or life advice.',
						'Its purpose is to develop good character.',
						'Teachings can be explicit or implicit.'
					]
				}
			},
			{
				title: {
					id: 'Sastra Klasik dan Sastra Modern',
					en: 'Classical and Modern Literature'
				},
				explanation: {
					id: [
						'Sastra klasik yaiku karya sastra sing kaiket paugeran utawa aturan tradisional. Salah sawijining tuladha yaiku tembang macapat.',
						'Sastra modern yaiku karya sastra sing luwih bebas lan berkembang miturut kreativitas pengarang serta perkembangan zaman.',
						'Perbedaan utama keduanya terletak pada aturan penciptaan. Sastra klasik mengikuti ketentuan tradisional, sedangkan sastra modern lebih bebas dalam bentuk dan penyampaiannya.'
					],
					en: [
						'Classical literature follows traditional rules and conventions. Macapat poetry is one example.',
						'Modern literature is generally freer and develops according to the author’s creativity and changing times.',
						'The main difference lies in their conventions: classical literature follows traditional rules, while modern literature allows greater freedom.'
					]
				},
				keyPoints: {
					id: [
						'Sastra klasik: terikat aturan tradisional.',
						'Sastra modern: lebih bebas dalam bentuk dan penciptaannya.',
						'Macapat merupakan salah satu contoh sastra klasik.'
					],
					en: [
						'Classical literature follows traditional conventions.',
						'Modern literature allows greater creative freedom.',
						'Macapat is an example of classical literature.'
					]
				}
			},
			{
				title: {
					id: 'Pengertian Tembang Macapat',
					en: 'Introduction to Macapat Poetry'
				},
				explanation: {
					id: [
						'Tembang macapat yaiku salah sawijining jinis tembang tradisional Jawa sing nduweni paugeran tartamtu. Tembang iki disusun kanthi aturan jumlah gatra, jumlah wanda, dan bunyi vokal pada akhir setiap baris.',
						'Macapat merupakan bentuk puisi tradisional Jawa yang memiliki aturan khusus. Selain memperhatikan susunan kata, tembang macapat juga berkaitan dengan titilaras atau aturan nada ketika dilantunkan.',
						'Setiap jenis tembang macapat mempunyai karakter atau watak yang berbeda sehingga penggunaannya dapat disesuaikan dengan isi dan suasana tembang.'
					],
					en: [
						'Macapat is a traditional Javanese poetic form with specific rules concerning line count, syllable count, and ending vowels.',
						'It is also associated with titilaras, or musical notation used when singing the poem.',
						'Each macapat type has its own character and atmosphere.'
					]
				},
				keyPoints: {
					id: [
						'Macapat merupakan puisi tradisional Jawa.',
						'Memiliki aturan guru gatra, guru wilangan, dan guru lagu.',
						'Setiap jenis mempunyai watak yang berbeda.',
						'Titilaras berkaitan dengan aturan nada tembang.'
					],
					en: [
						'Macapat is traditional Javanese poetry.',
						'It follows guru gatra, guru wilangan, and guru lagu.',
						'Each type has a different character.',
						'Titilaras relates to the melody or musical notation.'
					]
				}
			},
			{
				title: {
					id: 'Paugeran Tembang Macapat',
					en: 'Rules of Macapat Poetry'
				},
				explanation: {
					id: [
						'Guru gatra yaiku cacahing larik utawa baris ing saben sapada tembang.',
						'Guru wilangan yaiku cacahing wanda utawa suku kata ing saben gatra.',
						'Guru lagu yaiku swara vokal ing pungkasan saben gatra.',
						'Ketiga aturan tersebut menjadi dasar dalam menyusun tembang macapat. Jika salah satu aturan tidak sesuai, susunan tembang dapat dianggap tidak mengikuti paugeran jenis macapat yang digunakan.'
					],
					en: [
						'Guru gatra is the number of lines in one stanza.',
						'Guru wilangan is the number of syllables in each line.',
						'Guru lagu is the vowel sound at the end of each line.',
						'These three rules form the foundation for composing macapat poetry.'
					]
				},
				keyPoints: {
					id: [
						'Guru gatra = jumlah baris dalam satu bait.',
						'Guru wilangan = jumlah suku kata setiap baris.',
						'Guru lagu = vokal akhir setiap baris.'
					],
					en: [
						'Guru gatra = number of lines in a stanza.',
						'Guru wilangan = syllable count per line.',
						'Guru lagu = final vowel of each line.'
					]
				},
				example: {
					title: {
						id: 'Contoh membaca paugeran',
						en: 'Reading a macapat pattern'
					},
					content: {
						id: 'Pola 8a berarti satu gatra terdiri dari 8 wanda dan diakhiri dengan vokal a.',
						en: 'The pattern 8a means a line contains 8 syllables and ends with the vowel a.'
					},
					analysis: {
						id: [
							'Angka 8 menunjukkan guru wilangan.',
							'Huruf a menunjukkan guru lagu.',
							'Pola tersebut harus diterapkan pada gatra yang bersangkutan.'
						],
						en: [
							'The number 8 indicates guru wilangan.',
							'The letter a indicates guru lagu.',
							'The pattern must be followed by the corresponding line.'
						]
					}
				}
			},
			{
				title: {
					id: 'Sebelas Jenis Tembang Macapat',
					en: 'The Eleven Types of Macapat'
				},
				explanation: {
					id: [
						'Tembang macapat nduweni sewelas jinis. Saben jinis nduweni paugeran guru gatra, guru wilangan, guru lagu, lan watak dhewe-dhewe.',
						'Berikut adalah aturan sebelas tembang macapat sebagaimana tercantum dalam materi buku.'
					],
					en: [
						'Macapat consists of eleven types, each with its own line count, syllable pattern, ending vowels, and character.',
						'The following table summarizes the rules provided in the learning material.'
					]
				},
				keyPoints: {
					id: [
						'Mijil: 6 gatra; 10i, 6o, 10e, 10i, 6i, 6u. Watak wedharing rasa.',
						'Sinom: 9 gatra; 8a, 8i, 8a, 8i, 7i, 8u, 7a, 8i, 12a. Watak sumeh, gembira, lan seneng.',
						'Kinanthi: 6 gatra; 8u, 8i, 8a, 8i, 8a, 8i. Watak seneng, asih, lan tresna.',
						'Asmarandana: 7 gatra; 8i, 8a, 8e/o, 8a, 7a, 8u, 8a. Watak sengsem, sedhih, lan prihatin.',
						'Gambuh: 5 gatra; 7u, 10u, 12i, 8u, 8o. Watak rumaket, kulina, lan wani wanuh.',
						'Dhandhanggula: 10 gatra; 10i, 10a, 8e, 7u, 9i, 7a, 6u, 8a, 12i, 7a. Watak luwes lan ngresepake.',
						'Durma: 7 gatra; 12a, 7i, 6a, 7a, 8i, 5a, 7i. Watak galak, nantang, nesu, lan muntab.',
						'Pangkur: 7 gatra; 8a, 11i, 8u, 7a, 12u, 8a, 8i. Watak sereng lan tegas.',
						'Maskumambang: 4 gatra; 12i, 6a, 8i, 8a. Watak sedhih lan nelangsa.',
						'Megatruh: 5 gatra; 12u, 8i, 8u, 8i, 8o. Watak susah lan karantaranta.',
						'Pocung: 4 gatra; 12u, 6a, 8i, 12a. Watak kendhon lan sembrana.'
					],
					en: [
						'Mijil: 6 lines; 10i, 6o, 10e, 10i, 6i, 6u. Character: expression of feelings.',
						'Sinom: 9 lines; 8a, 8i, 8a, 8i, 7i, 8u, 7a, 8i, 12a. Character: cheerful and friendly.',
						'Kinanthi: 6 lines; 8u, 8i, 8a, 8i, 8a, 8i. Character: affection and love.',
						'Asmarandana: 7 lines; 8i, 8a, 8e/o, 8a, 7a, 8u, 8a. Character: longing, sadness, and concern.',
						'Gambuh: 5 lines; 7u, 10u, 12i, 8u, 8o. Character: closeness and familiarity.',
						'Dhandhanggula: 10 lines; 10i, 10a, 8e, 7u, 9i, 7a, 6u, 8a, 12i, 7a. Character: flexible and pleasant.',
						'Durma: 7 lines; 12a, 7i, 6a, 7a, 8i, 5a, 7i. Character: fierce and challenging.',
						'Pangkur: 7 lines; 8a, 11i, 8u, 7a, 12u, 8a, 8i. Character: firm and assertive.',
						'Maskumambang: 4 lines; 12i, 6a, 8i, 8a. Character: sadness and grief.',
						'Megatruh: 5 lines; 12u, 8i, 8u, 8i, 8o. Character: sorrow and distress.',
						'Pocung: 4 lines; 12u, 6a, 8i, 12a. Character: relaxed and playful.'
					]
				},
				example: {
					title: {
						id: 'Cara membaca pola',
						en: 'How to read the pattern'
					},
					content: {
						id: 'Sinom memiliki pola 8a, 8i, 8a, 8i, 7i, 8u, 7a, 8i, 12a. Artinya terdapat 9 gatra dengan jumlah wanda dan vokal akhir sesuai urutan tersebut.',
						en: 'Sinom follows the pattern 8a, 8i, 8a, 8i, 7i, 8u, 7a, 8i, 12a. This means it has 9 lines, each following the specified syllable count and ending vowel.'
					}
				}
			},
			{
				title: {
					id: 'Serat Tripama',
					en: 'Serat Tripama'
				},
				explanation: {
					id: [
						'Serat Tripama yaiku karya KGPAA Mangkunegara IV sing nggunakake pupuh Dhandhanggula lan dumadi saka 7 pada.',
						'Serat ini mengisahkan tiga tokoh teladan, yaitu Patih Suwanda, Kumbakarna, dan Adipati Basukarna. Ketiganya menggambarkan keberanian, kesetiaan, pengabdian, serta sikap rela berkorban.',
						'Piwulang utama dari Serat Tripama adalah pentingnya mengabdi kepada negara dan menjalankan tanggung jawab dengan sungguh-sungguh.',
						'Patih Suwanda dikenal melalui tiga sifat utama, yaitu guna, kaya, dan purun.'
					],
					en: [
						'S erat Tripama was written by KGPAA Mangkunegara IV in the Dhandhanggula form and consists of 7 stanzas.',
						'It presents three exemplary figures: Patih Suwanda, Kumbakarna, and Adipati Basukarna.',
						'The text teaches courage, loyalty, devotion, selflessness, and service to the state.',
						'Patih Suwanda is associated with three qualities: guna, kaya, and purun.'
					]
				},
				keyPoints: {
					id: [
						'Pengarang: KGPAA Mangkunegara IV.',
						'Bentuk: pupuh Dhandhanggula.',
						'Jumlah: 7 pada.',
						'Tokoh: Patih Suwanda, Kumbakarna, dan Adipati Basukarna.',
						'Guna: memiliki kemampuan atau kepandaian.',
						'Kaya: memiliki kecukupan sarana atau bekal.',
						'Purun: memiliki kemauan dan keberanian untuk bertindak.'
					],
					en: [
						'Author: KGPAA Mangkunegara IV.',
						'Form: Dhandhanggula.',
						'Length: 7 stanzas.',
						'Figures: Patih Suwanda, Kumbakarna, and Adipati Basukarna.',
						'Guna: ability or competence.',
						'Kaya: having sufficient resources.',
						'Purun: willingness and courage to act.'
					]
				}
			},
			{
				title: {
					id: 'Serat Wulang Sunu',
					en: 'Serat Wulang Sunu'
				},
				explanation: {
					id: [
						'Serat Wulang Sunu ditulis dening Sunan Pakubuwono IV.',
						'Serat ini menggunakan dua jenis pupuh, yaitu Dhandhanggula sebanyak 12 pada dan Asmarandana sebanyak 22 pada.',
						'Isi piwulangnya berkaitan dengan kewajiban menghormati orang tua, menjaga kerukunan antaranggota keluarga, serta berperilaku baik dalam kehidupan sosial.'
					],
					en: [
						'Serat Wulang Sunu was written by Sunan Pakubuwono IV.',
						'It consists of 12 Dhandhanggula stanzas and 22 Asmarandana stanzas.',
						'Its teachings emphasize respecting parents, maintaining harmony among siblings, and behaving properly in society.'
					]
				},
				keyPoints: {
					id: [
						'Pengarang: Sunan Pakubuwono IV.',
						'Dhandhanggula: 12 pada.',
						'Asmarandana: 22 pada.',
						'Piwulang utama: menghormati orang tua, menjaga kerukunan saudara, dan berperilaku baik.'
					],
					en: [
						'Author: Sunan Pakubuwono IV.',
						'Dhandhanggula: 12 stanzas.',
						'Asmarandana: 22 stanzas.',
						'Main teachings: respect parents, maintain family harmony, and behave well.'
					]
				}
			},
			{
				title: {
					id: 'Serat Kalatidha',
					en: 'Serat Kalatidha'
				},
				explanation: {
					id: [
						'Serat Kalatidha yaiku karya R. Ng. Ranggawarsita sing kira-kira ditulis ing taun 1860. Serat ini menggunakan pupuh Sinom dan terdiri dari 12 pada.',
						'Salah satu gagasan yang terkenal dalam serat ini adalah ungkapan jaman edan, yang menggambarkan keadaan zaman ketika nilai dan perilaku masyarakat mengalami kemerosotan.',
						'Piwulang yang dapat diambil adalah manusia harus tetap sadar, berhati-hati, dan berpegang pada prinsip yang benar meskipun keadaan lingkungan sedang tidak baik.'
					],
					en: [
						'Serat Kalatidha was written by R. Ng. Ranggawarsita around 1860. It uses the Sinom form and consists of 12 stanzas.',
						'One of its well-known ideas is jaman edan, describing a period of social and moral decline.',
						'Its lesson is to remain aware, careful, and principled even when the surrounding environment is difficult.'
					]
				},
				keyPoints: {
					id: [
						'Pengarang: R. Ng. Ranggawarsita.',
						'Perkiraan tahun penulisan: 1860.',
						'Bentuk: pupuh Sinom.',
						'Jumlah: 12 pada.',
						'Piwulang utama: tetap waspada dan berpegang pada prinsip yang benar.'
					],
					en: [
						'Author: R. Ng. Ranggawarsita.',
						'Approximate year: 1860.',
						'Form: Sinom.',
						'Length: 12 stanzas.',
						'Main lesson: remain cautious and principled.'
					]
				}
			},
			{
				title: {
					id: 'Serat Sasana Sunu',
					en: 'Serat Sasana Sunu'
				},
				explanation: {
					id: [
						'Serat Sasana Sunu yaiku karya R. Ng. Yasadipura II sing kira-kira ditulis ing taun 1819.',
						'Serat ini terdiri dari 14 pupuh dengan jumlah keseluruhan 493 pada.',
						'Isi utamanya berkaitan dengan pendidikan, pembentukan perilaku, dan tuntunan kehidupan. Salah satu bagian yang dibahas adalah catur budi, yaitu empat kelompok yang menjadi perhatian dalam tuntunan budi pekerti.'
					],
					en: [
						'Serat Sasana Sunu was written by R. Ng. Yasadipura II around 1819.',
						'It consists of 14 poetic sections and 493 stanzas.',
						'Its main themes concern education, character development, and life guidance. It also discusses catur budi.'
					]
				},
				keyPoints: {
					id: [
						'Pengarang: R. Ng. Yasadipura II.',
						'Perkiraan tahun penulisan: 1819.',
						'Jumlah pupuh: 14.',
						'Jumlah pada: 493.',
						'Catur budi: priyayi, santri, sudagar, dan tani.'
					],
					en: [
						'Author: R. Ng. Yasadipura II.',
						'Approximate year: 1819.',
						'Number of poetic sections: 14.',
						'Number of stanzas: 493.',
						'Catur budi: priyayi, santri, sudagar, and tani.'
					]
				}
			},
			{
				title: {
					id: 'Memahami dan Nggancarake Tembang',
					en: 'Understanding and Paraphrasing Macapat'
				},
				explanation: {
					id: [
						'Nggancarake yaiku ngowahi tembang utawa puisi dadi wujud gancaran utawa prosa.',
						'Ketika menggancarake tembang, isi dan makna aslinya harus tetap dipertahankan. Susunan kalimat boleh diubah agar lebih mudah dipahami, tetapi pesan yang disampaikan tidak boleh berubah.',
						'Langkah yang dapat dilakukan adalah membaca tembang dengan teliti, memahami arti kata-kata yang digunakan, mengidentifikasi pesan setiap baris, kemudian menyusunnya kembali dalam bentuk paragraf.'
					],
					en: [
						'Nggancarake means converting poetry into prose.',
						'The original meaning must be preserved even when the sentence structure changes.',
						'Read the poem carefully, understand its vocabulary, identify the message of each line, and rewrite it as a paragraph.'
					]
				},
				keyPoints: {
					id: [
						'Gancaran adalah bentuk prosa.',
						'Nggancarake berarti mengubah tembang menjadi prosa.',
						'Makna dan pesan asli harus tetap dipertahankan.',
						'Gunakan kalimat yang lebih mudah dipahami.'
					],
					en: [
						'Gancaran is prose.',
						'Nggancarake means turning poetry into prose.',
						'The original meaning must be preserved.',
						'Use clearer and more understandable sentences.'
					]
				}
			},
			{
				title: {
					id: 'Piwulang Tersurat dan Tersirat',
					en: 'Explicit and Implicit Teachings'
				},
				explanation: {
					id: [
						'Piwulang tersurat yaiku piwulang sing ditulis utawa diandharake kanthi cetha lan langsung ing sawijining karya.',
						'Piwulang tersirat yaiku piwulang sing ora diandharake kanthi langsung. Pembaca perlu memahami isi, situasi, dan makna karya untuk menemukan pesan tersebut.',
						'Kedua jenis piwulang dapat ditemukan dalam karya sastra Jawa. Pesan tersebut dapat diterapkan dalam kehidupan sehari-hari.'
					],
					en: [
						'Explicit teachings are stated clearly and directly in a literary work.',
						'Implicit teachings are not stated directly and must be understood through the meaning and context of the work.',
						'Both forms of teaching can be applied in everyday life.'
					]
				},
				keyPoints: {
					id: [
						'Tersurat: pesan disampaikan secara langsung.',
						'Tersirat: pesan disampaikan secara tidak langsung.',
						'Memahami piwulang membantu pembaca mengambil nilai kehidupan dari karya sastra.'
					],
					en: [
						'Explicit: the message is stated directly.',
						'Implicit: the message is conveyed indirectly.',
						'Understanding teachings helps readers learn from literature.'
					]
				}
			},
			{
				title: {
					id: 'Purwakanthi',
					en: 'Purwakanthi'
				},
				explanation: {
					id: [
						'Purwakanthi yaiku runtuting swara utawa aksara ing tembung utawa ukara sing ndadekake basa luwih endah lan kepenak dirungokake.',
						'Dalam materi ini, purwakanthi dibagi menjadi tiga jenis, yaitu purwakanthi guru swara, guru sastra, dan lumaksita.'
					],
					en: [
						'Purwakanthi is the repetition or arrangement of sounds or letters that makes language more beautiful and pleasant to hear.',
						'It is divided into three types: guru swara, guru sastra, and lumaksita.'
					]
				},
				keyPoints: {
					id: [
						'Purwakanthi guru swara: pengulangan atau keselarasan bunyi vokal.',
						'Purwakanthi guru sastra: pengulangan atau keselarasan bunyi konsonan atau aksara.',
						'Purwakanthi lumaksita: pengulangan kata atau bagian kata dari akhir bagian sebelumnya ke awal bagian berikutnya.'
					],
					en: [
						'Guru swara: repetition or harmony of vowel sounds.',
						'Guru sastra: repetition or harmony of consonant sounds or letters.',
						'Lumaksita: repetition of a word or phrase from the end of one part at the beginning of the next.'
					]
				},
				example: {
					title: {
						id: 'Contoh mengenali purwakanthi',
						en: 'Recognizing purwakanthi'
					},
					content: {
						id: 'Untuk mengenali jenis purwakanthi, perhatikan bagian bunyi atau kata yang diulang dalam kalimat.',
						en: 'To identify a type of purwakanthi, pay attention to the sounds or words repeated in a sentence.'
					},
					analysis: {
						id: [
							'Jika yang berulang adalah bunyi vokal, termasuk guru swara.',
							'Jika yang berulang adalah bunyi konsonan atau aksara, termasuk guru sastra.',
							'Jika kata di akhir bagian diulang pada awal bagian berikutnya, termasuk lumaksita.'
						],
						en: [
							'Repeated vowel sounds indicate guru swara.',
							'Repeated consonant sounds or letters indicate guru sastra.',
							'A word repeated from the end of one part at the beginning of the next indicates lumaksita.'
						]
					}
				}
			},
			{
				title: {
					id: 'Tembung Garba',
					en: 'Tembung Garba'
				},
				explanation: {
					id: [
						'Tembung garba utawa tembung sinandhi yaiku gabungan rong tembung utawa luwih sing diringkes dadi wujud tembung sing luwih cekak.',
						'Penggabungan tersebut dilakukan dengan perubahan bentuk tertentu, tetapi makna dasarnya tetap dipertahankan.',
						'Tembung garba sering ditemukan dalam karya sastra Jawa, termasuk tembang, karena membantu menyesuaikan susunan kata dengan aturan tembang.'
					],
					en: [
						'Tembung garba, also called tembung sinandhi, is formed by combining two or more words into a shorter form.',
						'The form changes through combination, but the basic meaning is retained.',
						'It is often found in Javanese literary works, including macapat, to fit poetic conventions.'
					]
				},
				keyPoints: {
					id: [
						'aneng = ana + ing',
						'aranireki = aranira + iki',
						'dadyewuh = dadi + ewuh',
						'prapteng = prapta + ing'
					],
					en: [
						'aneng = ana + ing',
						'aranireki = aranira + iki',
						'dadyewuh = dadi + ewuh',
						'prapteng = prapta + ing'
					]
				}
			},
			{
				title: {
					id: 'Membuat Tembang Macapat',
					en: 'Composing Macapat Poetry'
				},
				explanation: {
					id: [
						'Tembang macapat bisa digawe kanthi nemtokake jinis tembang sing arep digunakake, banjur nyusun isi tembang miturut paugerane.',
						'Dalam materi ini, latihan penciptaan tembang diarahkan pada Dhandhanggula dengan tema sekolah dan Sinom dengan tema kritik sosial.',
						'Ketika membuat tembang, perhatikan kesesuaian isi, jumlah gatra, jumlah wanda, dan vokal akhir setiap gatra.'
					],
					en: [
						'Macapat can be composed by choosing a type of poem and arranging its content according to the required rules.',
						'The exercises in this chapter include Dhandhanggula with a school theme and Sinom with a social criticism theme.',
						'Pay attention to the meaning, line count, syllable count, and ending vowels.'
					]
				},
				keyPoints: {
					id: [
						'Tentukan jenis tembang yang akan dibuat.',
						'Tentukan tema dan pesan yang ingin disampaikan.',
						'Perhatikan guru gatra.',
						'Perhatikan guru wilangan.',
						'Perhatikan guru lagu.',
						'Pastikan isi tembang sesuai dengan tema.'
					],
					en: [
						'Choose the type of macapat.',
						'Determine the theme and message.',
						'Follow guru gatra.',
						'Follow guru wilangan.',
						'Follow guru lagu.',
						'Ensure the poem matches its theme.'
					]
				}
			}
		]
	},

	// =========================================================
	// BAB 2 — CERKAK
	// =========================================================
	{
		number: '02',
		key: 'cerkak',
		title: {
			id: 'Cerkak (Crita Cekak)',
			en: 'Cerkak (Short Story)'
		},
		description: {
			id: 'Memahami cerita pendek berbahasa Jawa, mulai dari struktur, unsur pembangun, nilai kehidupan, hingga cara menulis cerkak.',
			en: 'Understand Javanese short stories, including their structure, literary elements, life values, and writing process.'
		},
		subtopics: {
			id: [
				'Pengertian cerkak',
				'Struktur cerkak',
				'Unsur intrinsik',
				'Unsur ekstrinsik',
				'Jenis paraga dan penokohan',
				'Alur, latar, dan sudut pandang',
				'Nilai-nilai dalam cerkak',
				'Analisis cerita Becak dan Gelangmu Ndhuk',
				'Hubungan cerita dengan kehidupan masyarakat',
				'Menulis dan memublikasikan cerkak'
			],
			en: [
				'Definition of a short story',
				'Short story structure',
				'Intrinsic elements',
				'Extrinsic elements',
				'Characters and characterization',
				'Plot, setting, and point of view',
				'Values in short stories',
				'Analysis of Becak and Gelangmu Ndhuk',
				'Connecting stories with society',
				'Writing and publishing short stories'
			]
		},
		lessons: [
			{
				title: {
					id: 'Pengertian Cerkak',
					en: 'Definition of Cerkak'
				},
				explanation: {
					id: [
						'Cerkak yaiku cekakan saka crita cekak, yaiku karya sastra awujud prosa fiksi sing nyritakake sawijining kedadeyan utawa masalah kanthi ringkes.',
						'Cerkak berfokus pada satu peristiwa atau persoalan utama. Ceritanya tidak terlalu panjang sehingga dapat dibaca dalam satu kali duduk.',
						'Dalam materi buku, cerkak memiliki panjang maksimal sekitar 10.000 kata.'
					],
					en: [
						'Cerkak is short for crita cekak, a fictional prose work that tells a brief story about an event or problem.',
						'It focuses on one main event or issue and is generally short enough to be read in one sitting.',
						'The textbook describes a cerkak as having a maximum length of approximately 10,000 words.'
					]
				},
				keyPoints: {
					id: [
						'Cerkak merupakan karya sastra berbentuk prosa fiksi.',
						'Berfokus pada satu peristiwa atau masalah.',
						'Ceritanya ringkas dan dapat dibaca dalam satu kali duduk.',
						'Panjang maksimal menurut materi: sekitar 10.000 kata.'
					],
					en: [
						'Cerkak is fictional prose.',
						'It focuses on one main event or problem.',
						'It is short enough to read in one sitting.',
						'Maximum length in the material: approximately 10,000 words.'
					]
				}
			},
			{
				title: {
					id: 'Struktur Cerkak',
					en: 'Short Story Structure'
				},
				explanation: {
					id: [
						'Struktur cerkak yaiku bagean-bagean sing nyusun crita supaya kedadeyan bisa disampaikan secara runtut dan mudah dipahami.',
						'Struktur yang dibahas dalam buku terdiri dari orientasi, komplikasi, evaluasi, krisis, dan koda.'
					],
					en: [
						'The structure of a short story consists of sections that organize events so the story can be understood clearly.',
						'The textbook identifies five sections: orientation, complication, evaluation, crisis, and coda.'
					]
				},
				keyPoints: {
					id: [
						'Orientasi: pengenalan tokoh, tempat, waktu, suasana, dan keadaan awal.',
						'Komplikasi: munculnya masalah atau konflik beserta penyebabnya.',
						'Evaluasi: konflik mulai meningkat dan keadaan menjadi semakin rumit.',
						'Krisis: bagian puncak konflik yang menentukan keadaan atau nasib tokoh.',
						'Koda: bagian akhir cerita yang menjelaskan penyelesaian atau nasib tokoh; dapat juga dibiarkan terbuka.'
					],
					en: [
						'Orientation: introduces characters, place, time, atmosphere, and initial situation.',
						'Complication: introduces the problem or conflict and its causes.',
						'Evaluation: the conflict develops and becomes more complicated.',
						'Crisis: the climax that determines the character’s situation or fate.',
						'Coda: the ending, which may resolve the story or leave it open.'
					]
				}
			},
			{
				title: {
					id: 'Unsur Intrinsik Cerkak',
					en: 'Intrinsic Elements'
				},
				explanation: {
					id: [
						'Unsur intrinsik yaiku unsur sing mbangun crita saka njero. Unsur kasebut bisa ditemukan langsung melalui isi cerita.',
						'Unsur intrinsik membantu membentuk jalan cerita, menggambarkan tokoh, dan menyampaikan pesan kepada pembaca.'
					],
					en: [
						'Intrinsic elements are the components that build a story from within.',
						'They shape the plot, develop characters, and communicate the story’s message.'
					]
				},
				keyPoints: {
					id: [
						'Tema utawa underan: gagasan utama yang menjadi dasar cerita.',
						'Amanat: pesan atau nasihat yang ingin disampaikan pengarang.',
						'Paraga: tokoh yang terlibat dalam cerita.',
						'Dhapukan utawa penokohan: cara pengarang menggambarkan sifat tokoh.',
						'Alur: rangkaian peristiwa dalam cerita.',
						'Latar: tempat, waktu, suasana, dan kondisi sosial cerita.',
						'Punjering crita utawa pamawas: sudut pandang yang digunakan dalam cerita.',
						'Lelewaning basa: gaya bahasa atau cara pengarang menggunakan bahasa.'
					],
					en: [
						'Theme: the main idea of the story.',
						'Moral message: the lesson or advice conveyed by the author.',
						'Characters: the figures involved in the story.',
						'Characterization: how the author describes the characters.',
						'Plot: the sequence of events.',
						'Setting: place, time, atmosphere, and social conditions.',
						'Point of view: the perspective used to tell the story.',
						'Language style: the author’s way of using language.'
					]
				}
			},
			{
				title: {
					id: 'Unsur Ekstrinsik Cerkak',
					en: 'Extrinsic Elements'
				},
				explanation: {
					id: [
						'Unsur ekstrinsik yaiku unsur saka njaba karya sastra sing bisa memengaruhi isi cerita dan cara pengarang menyampaikan gagasan.',
						'Unsur ini berkaitan dengan keadaan atau latar belakang di luar cerita, misalnya lingkungan masyarakat, budaya, dan kondisi sosial.'
					],
					en: [
						'Extrinsic elements come from outside the literary work and may influence its content and the author’s ideas.',
						'They can include social conditions, culture, and the environment surrounding the creation of the story.'
					]
				},
				keyPoints: {
					id: [
						'Berkaitan dengan faktor di luar cerita.',
						'Dapat dipengaruhi keadaan sosial dan budaya.',
						'Membantu memahami latar belakang munculnya suatu cerita.'
					],
					en: [
						'They relate to factors outside the story.',
						'They may be influenced by social and cultural conditions.',
						'They help explain the background of a literary work.'
					]
				}
			},
			{
				title: {
					id: 'Paraga dan Dhapukan',
					en: 'Characters and Characterization'
				},
				explanation: {
					id: [
						'Paraga yaiku tokoh utawa pelaku sing ana ing sajroning crita. Tokoh memiliki peran dan sifat yang berbeda-beda.',
						'Dhapukan yaiku cara pengarang nggambarake watak utawa karakter tokoh.',
						'Penggambaran watak dapat dilakukan secara langsung melalui penjelasan pengarang atau secara tidak langsung melalui penampilan, dialog, dan tindakan tokoh.'
					],
					en: [
						'Paraga refers to the characters who appear in a story.',
						'Dhapukan refers to the way the author presents their personalities.',
						'Characterization can be direct through narration or indirect through appearance, dialogue, and actions.'
					]
				},
				keyPoints: {
					id: [
						'Protagonis: tokoh utama yang biasanya membawa nilai atau tujuan positif dalam cerita.',
						'Antagonis: tokoh yang menentang atau menjadi penghalang tokoh utama.',
						'Tritagonis: tokoh yang berperan sebagai penengah atau membantu perkembangan konflik.',
						'Analitik/langsung: watak dijelaskan langsung oleh pengarang.',
						'Dramatik/tidak langsung: watak diketahui melalui tindakan, dialog, dan penampilan tokoh.'
					],
					en: [
						'Protagonist: the main character, usually associated with the central positive goal.',
						'Antagonist: a character who opposes or obstructs the main character.',
						'Tritagonist: a character who may mediate or help develop the conflict.',
						'Direct characterization: the author explicitly describes the character.',
						'Indirect characterization: the character is understood through actions, dialogue, and appearance.'
					]
				}
			},
			{
				title: {
					id: 'Alur Cerkak',
					en: 'Story Plot'
				},
				explanation: {
					id: [
						'Alur yaiku urutan kedadeyan utawa prastawa sing mbentuk crita saka wiwitan nganti pungkasan.',
						'Alur menentukan bagaimana pembaca mengetahui peristiwa dalam cerita dan bagaimana konflik berkembang.'
					],
					en: [
						'Plot is the sequence of events that forms a story from beginning to end.',
						'It determines how readers discover events and how the conflict develops.'
					]
				},
				keyPoints: {
					id: [
						'Alur maju/progresif: peristiwa diceritakan secara berurutan dari awal menuju akhir.',
						'Alur mundur/regresif: cerita menampilkan peristiwa masa lalu atau kilas balik.',
						'Alur campuran: gabungan alur maju dan alur mundur.'
					],
					en: [
						'Progressive plot: events are told chronologically.',
						'Regressive plot: the story includes flashbacks to earlier events.',
						'Mixed plot: a combination of chronological events and flashbacks.'
					]
				}
			},
			{
				title: {
					id: 'Latar Cerkak',
					en: 'Story Setting'
				},
				explanation: {
					id: [
						'Latar yaiku katrangan ngenani papan, wektu, suasana, lan kahanan sosial ing sajroning crita.',
						'Latar membantu pembaca memahami tempat berlangsungnya peristiwa, kapan peristiwa terjadi, serta kondisi yang memengaruhi tokoh.'
					],
					en: [
						'Setting describes the place, time, atmosphere, and social conditions in a story.',
						'It helps readers understand where and when events occur and the conditions affecting the characters.'
					]
				},
				keyPoints: {
					id: [
						'Latar tempat: lokasi terjadinya peristiwa.',
						'Latar waktu: kapan peristiwa terjadi.',
						'Latar suasana: keadaan atau perasaan yang membangun suasana cerita.',
						'Latar sosial/budaya/ekonomi: keadaan masyarakat yang memengaruhi kehidupan tokoh.'
					],
					en: [
						'Place setting: where events occur.',
						'Time setting: when events occur.',
						'Atmospheric setting: the mood or feeling of the story.',
						'Social, cultural, or economic setting: conditions affecting the characters’ lives.'
					]
				}
			},
			{
				title: {
					id: 'Punjering Crita utawa Pamawas',
					en: 'Point of View'
				},
				explanation: {
					id: [
						'Punjering crita utawa pamawas yaiku cara pengarang nyritakake kedadeyan lan posisi narator terhadap cerita.',
						'Sudut pandang menentukan apakah cerita disampaikan oleh tokoh yang terlibat atau oleh narator yang berada di luar cerita.'
					],
					en: [
						'Point of view is the perspective from which the author tells the story.',
						'It determines whether the story is narrated by a participating character or an outside narrator.'
					]
				},
				keyPoints: {
					id: [
						'Sudut pandang orang pertama: menggunakan kata ganti seperti aku atau saya.',
						'Sudut pandang orang ketiga: menggunakan nama tokoh atau kata ganti seperti dia dan mereka.'
					],
					en: [
						'First-person point of view: uses pronouns such as I or me.',
						'Third-person point of view: uses character names or pronouns such as he, she, or they.'
					]
				}
			},
			{
				title: {
					id: 'Nilai-Nilai dalam Cerkak',
					en: 'Values in Short Stories'
				},
				explanation: {
					id: [
						'Nilai-nilai ing cerkak yaiku piwulang utawa pandangan tentang kehidupan yang dapat ditemukan melalui peristiwa, dialog, dan tindakan tokoh.',
						'Nilai tersebut dapat membantu pembaca memahami perilaku manusia serta mengambil pelajaran dari cerita.'
					],
					en: [
						'Values in short stories are lessons or perspectives on life found through events, dialogue, and character actions.',
						'They help readers understand human behavior and learn from the story.'
					]
				},
				keyPoints: {
					id: [
						'Nilai budaya: berkaitan dengan adat, kebiasaan, dan tradisi.',
						'Nilai agama: berkaitan dengan ajaran dan kepercayaan agama.',
						'Nilai moral: berkaitan dengan baik dan buruknya perilaku.',
						'Nilai sosial: berkaitan dengan hubungan antarmanusia.',
						'Nilai pendidikan: berkaitan dengan pengetahuan dan proses belajar.',
						'Nilai etika: berkaitan dengan tata krama dan perilaku yang pantas.',
						'Nilai estetika: berkaitan dengan keindahan.',
						'Nilai politik: berkaitan dengan kekuasaan dan kehidupan bernegara.',
						'Nilai patriotik: berkaitan dengan cinta tanah air dan pengabdian kepada bangsa.'
					],
					en: [
						'Cultural values: customs, habits, and traditions.',
						'Religious values: religious teachings and beliefs.',
						'Moral values: right and wrong behavior.',
						'Social values: relationships between people.',
						'Educational values: knowledge and learning.',
						'Ethical values: manners and appropriate conduct.',
						'Aesthetic values: beauty.',
						'Political values: power and civic life.',
						'Patriotic values: love of country and service to the nation.'
					]
				}
			},
			{
				title: {
					id: 'Analisis Cerkak Becak',
					en: 'Analysis of Becak'
				},
				explanation: {
					id: [
						'Becak yaiku cerkak anggitane Budi Wahyono sing dimuat ing Panjebar Semangat nomer 30 tanggal 27 Juli 2013.',
						'Cerita ini menggambarkan kehidupan Kardiman, seorang pengemudi becak, bersama istrinya Suminah dan anaknya Mulyanto. Mereka menghadapi kesulitan ekonomi, terutama dalam memenuhi kebutuhan sekolah Mulyanto di SMK.',
						'Kardiman berusaha bekerja lebih lama agar dapat membayar biaya sekolah. Namun, karena suatu kelalaian, becaknya tidak dikunci dan akhirnya dicuri.',
						'Cerita ini memperlihatkan perjuangan orang tua, tanggung jawab, kesulitan ekonomi, dan akibat dari kelalaian.'
					],
					en: [
						'Becak is a short story by Budi Wahyono, published in Panjebar Semangat issue 30 on 27 July 2013.',
						'It tells the story of Kardiman, a pedicab driver, his wife Suminah, and their son Mulyanto. They face financial difficulties, especially in paying for Mulyanto’s vocational school fees.',
						'Kardiman works longer hours to pay the fees, but his pedicab is eventually stolen after he forgets to lock it.',
						'The story highlights parental struggle, responsibility, financial hardship, and the consequences of carelessness.'
					]
				},
				keyPoints: {
					id: [
						'Pengarang: Budi Wahyono.',
						'Tokoh: Kardiman, Suminah, dan Mulyanto.',
						'Masalah utama: kesulitan ekonomi dan biaya sekolah.',
						'Peristiwa penting: becak Kardiman dicuri karena tidak dikunci.',
						'Nilai yang dapat dibahas: tanggung jawab, perjuangan, dan kehati-hatian.'
					],
					en: [
						'Author: Budi Wahyono.',
						'Characters: Kardiman, Suminah, and Mulyanto.',
						'Main problem: financial hardship and school fees.',
						'Important event: Kardiman’s pedicab is stolen because it was not locked.',
						'Values: responsibility, perseverance, and caution.'
					]
				}
			},
			{
				title: {
					id: 'Analisis Cerkak Gelangmu Ndhuk',
					en: 'Analysis of Gelangmu Ndhuk'
				},
				explanation: {
					id: [
						'Gelangmu Ndhuk yaiku cerkak anggitane Rianto Pujo Nugroho.',
						'Cerita ini mengisahkan Ani yang kehilangan ibunya. Ia memiliki gelang peninggalan ibunya. Suatu hari, gurunya, Pak Budi, mengambil gelang tersebut karena aturan sekolah melarang siswa memakai perhiasan.',
						'Gelang itu baru dikembalikan setelah bertahun-tahun. Ketika bertemu kembali dengan Pak Budi, Ani awalnya bersikap kurang sopan, tetapi kemudian menyadari siapa beliau dan meminta maaf. Pak Budi juga meminta maaf dan mengembalikan gelang tersebut.',
						'Cerita ini mengandung pelajaran tentang menghargai orang lain, memahami keadaan seseorang, meminta maaf, dan memaafkan.'
					],
					en: [
						'Gelangmu Ndhuk is a short story by Rianto Pujo Nugroho.',
						'It tells the story of Ani, who lost her mother and kept a bracelet inherited from her. Her teacher, Pak Budi, takes the bracelet because school rules prohibit students from wearing jewelry.',
						'The bracelet is returned many years later. Ani initially behaves rudely when she meets Pak Budi again, but eventually recognizes him and apologizes. Pak Budi also apologizes and returns the bracelet.',
						'The story teaches respect, empathy, apology, and forgiveness.'
					]
				},
				keyPoints: {
					id: [
						'Pengarang: Rianto Pujo Nugroho.',
						'Tokoh utama: Ani dan Pak Budi.',
						'Benda penting: gelang peninggalan ibu Ani.',
						'Konflik: gelang diambil karena aturan sekolah.',
						'Penyelesaian: gelang dikembalikan dan kedua tokoh saling meminta maaf.',
						'Nilai yang dapat dibahas: empati, kesopanan, tanggung jawab, dan memaafkan.'
					],
					en: [
						'Author: Rianto Pujo Nugroho.',
						'Main characters: Ani and Pak Budi.',
						'Important object: the bracelet inherited from Ani’s mother.',
						'Conflict: the bracelet is taken because of school rules.',
						'Resolution: the bracelet is returned and both characters apologize.',
						'Values: empathy, politeness, responsibility, and forgiveness.'
					]
				}
			},
			{
				title: {
					id: 'Menghubungkan Cerkak dengan Kehidupan Masyarakat',
					en: 'Connecting Stories with Society'
				},
				explanation: {
					id: [
						'Cerkak bisa nggambarake kahanan nyata ing masyarakat. Masalah yang dialami tokoh dapat dibandingkan dengan keadaan yang terjadi di lingkungan sekitar.',
						'Ketika menghubungkan cerita dengan kehidupan masyarakat, pembaca dapat memperhatikan kesamaan masalah, perilaku tokoh, nilai yang disampaikan, dan kemungkinan penerapannya dalam kehidupan sehari-hari.'
					],
					en: [
						'Short stories can portray real conditions in society. The problems experienced by characters can be compared with situations in everyday life.',
						'Readers can examine similarities, character behavior, lessons, and how those lessons may be applied.'
					]
				},
				keyPoints: {
					id: [
						'Identifikasi masalah utama dalam cerita.',
						'Perhatikan tindakan dan sikap tokoh.',
						'Bandingkan dengan kejadian di masyarakat.',
						'Temukan nilai atau amanat yang dapat diterapkan.'
					],
					en: [
						'Identify the main problem.',
						'Examine the characters’ actions and attitudes.',
						'Compare them with real situations in society.',
						'Identify lessons that can be applied.'
					]
				}
			},
			{
				title: {
					id: 'Menulis dan Memublikasikan Cerkak',
					en: 'Writing and Publishing a Short Story'
				},
				explanation: {
					id: [
						'Menulis cerkak bisa diwiwiti kanthi nemtokake tema, nggawe tokoh, menentukan latar, menyusun konflik, dan mengembangkan penyelesaian.',
						'Setelah cerita selesai, lakukan pemeriksaan terhadap alur, penggunaan bahasa, penokohan, dan pesan yang ingin disampaikan.',
						'Cerkak dapat dipublikasikan melalui media digital maupun media sekolah, misalnya majalah dinding.'
					],
					en: [
						'Writing a short story can begin by choosing a theme, creating characters, determining the setting, developing a conflict, and planning its resolution.',
						'After writing, review the plot, language, characterization, and intended message.',
						'Short stories can be published digitally or through school media such as noticeboards.'
					]
				},
				keyPoints: {
					id: [
						'Tentukan tema cerita.',
						'Buat tokoh dan penokohannya.',
						'Tentukan latar tempat, waktu, dan suasana.',
						'Susun alur dan konflik.',
						'Tentukan penyelesaian atau akhir cerita.',
						'Periksa kembali isi dan penggunaan bahasa.',
						'Publikasikan melalui media digital atau majalah dinding.'
					],
					en: [
						'Choose a theme.',
						'Create characters and their personalities.',
						'Determine the setting.',
						'Develop the plot and conflict.',
						'Plan the resolution or ending.',
						'Review the content and language.',
						'Publish digitally or through a school noticeboard.'
					]
				}
			}
		]
	},

	// =========================================================
	// BAB 3 — PARIWARA
	// =========================================================
	{
		number: '03',
		key: 'pariwara',
		title: {
			id: 'Pariwara',
			en: 'Advertising'
		},
		description: {
			id: 'Mempelajari pengertian, jenis, ciri-ciri, struktur, slogan, serta langkah membuat pariwara yang jelas dan menarik.',
			en: 'Learn about advertising definitions, types, characteristics, structure, slogans, and how to create clear and engaging advertisements.'
		},
		subtopics: {
			id: [
				'Pengertian pariwara',
				'Jenis pariwara berdasarkan isi',
				'Jenis pariwara berdasarkan tujuan',
				'Jenis pariwara berdasarkan media',
				'Ciri-ciri pariwara',
				'Struktur pariwara',
				'Slogan dan bahasa iklan',
				'Isi pariwara yang baik',
				'Langkah membuat pariwara',
				'Analisis dan praktik membuat iklan'
			],
			en: [
				'Definition of advertising',
				'Types based on content',
				'Types based on purpose',
				'Types based on media',
				'Characteristics of advertisements',
				'Advertisement structure',
				'Slogans and advertising language',
				'Qualities of good advertising',
				'Steps for creating an advertisement',
				'Advertisement analysis and practice'
			]
		},
		lessons: [
			{
				title: {
					id: 'Pengertian Pariwara',
					en: 'Definition of Advertising'
				},
				explanation: {
					id: [
						'Pariwara yaiku pawarta utawa informasi sing nduweni tujuan nawakake barang, jasa, utawa menehi informasi marang masyarakat.',
						'Pariwara dibuat agar masyarakat mengetahui sesuatu, tertarik terhadap penawaran, atau melakukan tindakan tertentu.',
						'Bahasa dalam pariwara biasanya disusun secara menarik dan persuasif agar pesan mudah dipahami dan diingat.'
					],
					en: [
						'Pariwara is information or an announcement intended to offer goods or services or inform the public.',
						'Advertisements aim to make people aware of something, interested in an offer, or willing to take a particular action.',
						'Advertising language is generally designed to be engaging, persuasive, and memorable.'
					]
				},
				keyPoints: {
					id: [
						'Pariwara menyampaikan informasi kepada masyarakat.',
						'Dapat menawarkan barang atau jasa.',
						'Dapat mengajak masyarakat melakukan tindakan tertentu.',
						'Disusun agar menarik perhatian dan mudah dipahami.'
					],
					en: [
						'Advertising communicates information to the public.',
						'It can promote goods or services.',
						'It can encourage people to take action.',
						'It is designed to attract attention and communicate clearly.'
					]
				}
			},
			{
				title: {
					id: 'Jenis Pariwara Berdasarkan Isi',
					en: 'Types Based on Content'
				},
				explanation: {
					id: [
						'Pariwara bisa dibedakake miturut isi utawa informasi sing disampaikan. Dalam materi ini terdapat empat jenis utama.'
					],
					en: [
						'Advertisements can be classified according to the information they communicate. The learning material identifies four main types.'
					]
				},
				keyPoints: {
					id: [
						'Pariwara pengumuman: berisi pemberitahuan tentang suatu kegiatan, acara, atau perlombaan.',
						'Pariwara panjaluk: berisi permintaan atau kebutuhan, misalnya lowongan pekerjaan dan permintaan bantuan atau donasi.',
						'Pariwara dagang/prodhuk: berisi penawaran barang atau jasa kepada masyarakat.',
						'Pariwara layanan masyarakat: berisi ajakan atau informasi untuk meningkatkan kesadaran masyarakat terhadap suatu hal.'
					],
					en: [
						'Announcement advertisement: informs people about events, activities, or competitions.',
						'Request advertisement: communicates a need or request, such as job vacancies or donations.',
						'Commercial/product advertisement: promotes goods or services.',
						'Public service advertisement: encourages public awareness about an issue.'
					]
				},
				example: {
					title: {
						id: 'Contoh pengelompokan',
						en: 'Classification examples'
					},
					content: {
						id: 'Pengumuman lomba sekolah termasuk pariwara pengumuman, sedangkan iklan lowongan kerja termasuk pariwara panjaluk.',
						en: 'A school competition announcement is an announcement advertisement, while a job vacancy is a request advertisement.'
					}
				}
			},
			{
				title: {
					id: 'Jenis Pariwara Berdasarkan Tujuan',
					en: 'Types Based on Purpose'
				},
				explanation: {
					id: [
						'Miturut tujuane, pariwara dibedakake dadi pariwara komersial lan nonkomersial.',
						'Perbedaan keduanya terletak pada tujuan utama penyampaian iklan.'
					],
					en: [
						'Based on purpose, advertisements are divided into commercial and non-commercial advertisements.',
						'The main difference lies in the intended outcome.'
					]
				},
				keyPoints: {
					id: [
						'Pariwara komersial: bertujuan memperoleh keuntungan atau meningkatkan penjualan barang dan jasa.',
						'Pariwara nonkomersial: bertujuan memberikan informasi, edukasi, atau mengajak masyarakat melakukan tindakan yang bermanfaat tanpa berorientasi pada keuntungan penjualan.'
					],
					en: [
						'Commercial advertising: aims to generate profit or increase sales of goods and services.',
						'Non-commercial advertising: aims to inform, educate, or encourage beneficial public action rather than generate sales.'
					]
				}
			},
			{
				title: {
					id: 'Jenis Pariwara Berdasarkan Media',
					en: 'Types Based on Media'
				},
				explanation: {
					id: [
						'Miturut media sing digunakake, pariwara bisa dibedakake dadi pariwara cetak lan pariwara elektronik.',
						'Pemilihan media harus disesuaikan dengan tujuan iklan dan masyarakat yang ingin dijangkau.'
					],
					en: [
						'Based on the medium used, advertisements are divided into print and electronic advertisements.',
						'The choice of medium should match the advertising goal and intended audience.'
					]
				},
				keyPoints: {
					id: [
						'Pariwara cetak: disampaikan melalui media tertulis atau tercetak, seperti koran, majalah, poster, dan brosur.',
						'Pariwara elektronik: disampaikan melalui media elektronik, seperti radio, televisi, dan media sosial.'
					],
					en: [
						'Print advertising: uses printed or written media such as newspapers, magazines, posters, and brochures.',
						'Electronic advertising: uses electronic media such as radio, television, and social media.'
					]
				}
			},
			{
				title: {
					id: 'Ciri-Ciri Pariwara',
					en: 'Characteristics of Advertising'
				},
				explanation: {
					id: [
						'Pariwara sing apik kudu nduweni ciri-ciri supaya informasi bisa ditampa kanthi cetha lan bisa narik kawigaten masyarakat.',
						'Isi iklan harus disusun dengan bahasa yang ringkas, mudah dipahami, dan sesuai fakta. Iklan juga sebaiknya menarik tanpa merendahkan produk atau pihak lain.'
					],
					en: [
						'A good advertisement needs certain characteristics so information can be understood clearly and attract public attention.',
						'It should use concise, understandable, and truthful language. It should also be engaging without disparaging other products or people.'
					]
				},
				keyPoints: {
					id: [
						'Ringkas dan tidak bertele-tele.',
						'Mudah dipahami oleh masyarakat.',
						'Informasinya jelas.',
						'Bersifat persuasif atau mengajak.',
						'Menggunakan slogan yang mudah diingat.',
						'Mempunyai tampilan visual yang menarik jika menggunakan media gambar.',
						'Objektif dan jujur sesuai kenyataan.',
						'Tidak menjelek-jelekkan produk atau orang lain.'
					],
					en: [
						'Concise and not unnecessarily lengthy.',
						'Easy for the public to understand.',
						'Clear information.',
						'Persuasive and encouraging.',
						'Uses memorable slogans.',
						'Has attractive visuals when images are used.',
						'Objective and truthful.',
						'Does not disparage other products or people.'
					]
				}
			},
			{
				title: {
					id: 'Struktur Pariwara',
					en: 'Advertisement Structure'
				},
				explanation: {
					id: [
						'Struktur pariwara yaiku susunan bagean-bagean sing digunakake kanggo nyampaikan informasi iklan secara runtut.',
						'Dalam materi ini, struktur pariwara terdiri dari irah-irahan atau orientasi, awak pariwara, dan katrangan atau justifikasi.'
					],
					en: [
						'Advertisement structure is the arrangement of sections used to present advertising information clearly.',
						'The learning material identifies three parts: irah-irahan or orientation, awak pariwara, and katrangan or justification.'
					]
				},
				keyPoints: {
					id: [
						'Irah-irahan/orientasi: judul atau bagian pembuka yang menarik perhatian pembaca.',
						'Awak pariwara: bagian utama yang menjelaskan produk, jasa, kegiatan, atau informasi yang ditawarkan.',
						'Katrangan/justifikasi: bagian yang memuat keterangan pendukung, seperti informasi tambahan, keunggulan, alamat, atau kontak.'
					],
					en: [
						'Irah-irahan/orientation: the title or opening that attracts attention.',
						'Awak pariwara: the main section explaining the product, service, event, or information.',
						'Katrangan/justification: supporting details such as additional information, advantages, address, or contact.'
					]
				}
			},
			{
				title: {
					id: 'Slogan dalam Pariwara',
					en: 'Slogans in Advertising'
				},
				explanation: {
					id: [
						'Slogan yaiku ukara cekak sing dirancang supaya gampang dielingi lan bisa nggambarake pesen utama sawijining iklan.',
						'Slogan yang baik menggunakan kata-kata yang menarik, singkat, dan sesuai dengan tujuan iklan.',
						'Slogan dapat digunakan untuk memperkuat pesan iklan dan membuatnya lebih mudah diingat masyarakat.'
					],
					en: [
						'A slogan is a short phrase designed to be memorable and communicate the main message of an advertisement.',
						'A good slogan uses engaging, concise wording that matches the advertisement’s purpose.',
						'Slogans reinforce advertising messages and make them easier to remember.'
					]
				},
				keyPoints: {
					id: [
						'Kalimatnya singkat.',
						'Mudah diingat.',
						'Menarik perhatian.',
						'Sesuai dengan isi dan tujuan iklan.'
					],
					en: [
						'Short wording.',
						'Easy to remember.',
						'Attention-grabbing.',
						'Matches the advertisement’s content and purpose.'
					]
				},
				example: {
					title: {
						id: 'Contoh slogan',
						en: 'Slogan example'
					},
					content: {
						id: 'Resik Lingkungane, Sehat Wargane.',
						en: 'A clean environment, a healthy community.'
					}
				}
			},
			{
				title: {
					id: 'Isi Pariwara yang Baik',
					en: 'Qualities of Good Advertising'
				},
				explanation: {
					id: [
						'Isi pariwara kudu disusun kanthi becik supaya masyarakat bisa memahami informasi yang diberikan tanpa kebingungan.',
						'Informasi harus disampaikan secara langsung, tidak bertele-tele, menggunakan bahasa sehari-hari yang mudah dipahami, serta tetap menarik dan informatif.'
					],
					en: [
						'An advertisement should be organized well so the public can understand its information without confusion.',
						'Information should be direct, concise, easy to understand, informative, and engaging.'
					]
				},
				keyPoints: {
					id: [
						'Jelas dan tidak menimbulkan makna ganda.',
						'Tidak bertele-tele.',
						'Menggunakan bahasa sehari-hari yang mudah dipahami.',
						'Bersifat informatif.',
						'Menarik atau menghibur.',
						'Ringkas dan sesuai tujuan.'
					],
					en: [
						'Clear and unambiguous.',
						'Not unnecessarily lengthy.',
						'Uses everyday language that is easy to understand.',
						'Informative.',
						'Engaging or entertaining.',
						'Concise and purposeful.'
					]
				}
			},
			{
				title: {
					id: 'Langkah-Langkah Membuat Pariwara',
					en: 'Steps for Creating an Advertisement'
				},
				explanation: {
					id: [
						'Nggawe pariwara kudu direncanakake supaya pesan yang disampaikan sesuai dengan tujuan dan mudah diterima oleh masyarakat.',
						'Proses pembuatan iklan dapat dimulai dengan menentukan tujuan, memilih media, menyusun informasi, lalu membuat judul dan slogan yang menarik.',
						'Beberapa iklan juga menggunakan testimoni, tanda pagar atau hashtag, tokoh terkenal sebagai pendukung, dan video kreatif untuk menarik perhatian.'
					],
					en: [
						'Creating an advertisement requires planning so that its message matches the goal and reaches the intended audience.',
						'The process begins by setting an objective, choosing a medium, preparing information, and creating an engaging title and slogan.',
						'Some advertisements also use testimonials, hashtags, well-known endorsers, and creative videos.'
					]
				},
				keyPoints: {
					id: [
						'Tentukan tujuan iklan.',
						'Tentukan masyarakat yang menjadi sasaran.',
						'Pilih media yang sesuai.',
						'Siapkan informasi atau detail yang akan disampaikan.',
						'Buat penawaran yang menarik dan sesuai kenyataan.',
						'Gunakan kalimat persuasif.',
						'Buat judul dan slogan yang mudah diingat.',
						'Tambahkan testimoni atau unsur pendukung jika diperlukan.',
						'Gunakan hashtag atau video kreatif jika sesuai dengan media.'
					],
					en: [
						'Determine the advertising objective.',
						'Identify the target audience.',
						'Choose an appropriate medium.',
						'Prepare the information to communicate.',
						'Create an attractive and truthful offer.',
						'Use persuasive language.',
						'Create a memorable title and slogan.',
						'Add testimonials or supporting elements when appropriate.',
						'Use hashtags or creative video when suitable for the medium.'
					]
				}
			},
			{
				title: {
					id: 'Analisis Pariwara',
					en: 'Analyzing Advertisements'
				},
				explanation: {
					id: [
						'Analisis pariwara yaiku kegiatan mangerteni isi lan bagean-bagean iklan untuk mengetahui tujuan, jenis, informasi, serta cara iklan menarik perhatian masyarakat.',
						'Ketika menganalisis iklan, perhatikan judul, isi utama, keterangan pendukung, bahasa, gambar, dan ajakan yang digunakan.'
					],
					en: [
						'Advertisement analysis is the process of examining an advertisement’s content and structure to identify its purpose, type, information, and persuasive techniques.',
						'Look at the title, main content, supporting details, language, visuals, and call to action.'
					]
				},
				keyPoints: {
					id: [
						'Identifikasi jenis pariwara berdasarkan isi.',
						'Identifikasi tujuan komersial atau nonkomersial.',
						'Perhatikan media yang digunakan.',
						'Tentukan bagian irah-irahan, awak pariwara, dan katrangan.',
						'Perhatikan slogan dan kalimat persuasif.',
						'Nilai apakah informasi jelas, ringkas, dan sesuai kenyataan.'
					],
					en: [
						'Identify the type based on content.',
						'Determine whether the purpose is commercial or non-commercial.',
						'Identify the medium.',
						'Find the title, main body, and supporting details.',
						'Examine the slogan and persuasive wording.',
						'Evaluate whether the information is clear, concise, and truthful.'
					]
				}
			},
			{
				title: {
					id: 'Praktik Membuat Pariwara',
					en: 'Creating an Advertisement'
				},
				explanation: {
					id: [
						'Sawise mangerteni jinis, ciri-ciri, lan struktur pariwara, siswa bisa latihan nggawe iklan kanthi tema sing wis ditemtokake.',
						'Contoh kegiatan dalam materi meliputi membuat poster layanan masyarakat, iklan kegiatan sekolah, dan iklan pembukaan usaha atau restoran.',
						'Pastikan iklan memiliki judul, informasi utama, keterangan pendukung, dan slogan yang sesuai.'
					],
					en: [
						'After learning about types, characteristics, and structure, students can practice creating advertisements based on a given theme.',
						'Activities include making public service posters, school event advertisements, and advertisements for a new business or restaurant.',
						'Make sure the advertisement includes a title, main information, supporting details, and a suitable slogan.'
					]
				},
				keyPoints: {
					id: [
						'Tentukan tema iklan.',
						'Pilih jenis dan media pariwara.',
						'Buat judul yang menarik.',
						'Susun informasi utama dengan jelas.',
						'Tambahkan keterangan pendukung.',
						'Buat slogan yang singkat dan mudah diingat.',
						'Gunakan tampilan yang menarik dan mudah dibaca.'
					],
					en: [
						'Choose the advertising theme.',
						'Select the advertisement type and medium.',
						'Create an engaging title.',
						'Present the main information clearly.',
						'Add supporting details.',
						'Create a short, memorable slogan.',
						'Use an attractive and readable design.'
					]
				}
			}
		]
	}
];

/**
 * Mengambil materi berdasarkan key topik.
 */
export function getJawaTopic(key: string): JawaTopic | undefined {
	return bahasaJawaMaterials.find((topic) => topic.key === key);
}

/**
 * Mengambil jumlah seluruh bab.
 */
export function getJawaTopicCount(): number {
	return bahasaJawaMaterials.length;
}

/**
 * Mengambil jumlah seluruh pembahasan dari ketiga bab.
 */
export function getJawaLessonCount(): number {
	return bahasaJawaMaterials.reduce(
		(total, topic) => total + topic.lessons.length,
		0
	);
}