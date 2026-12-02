
<script lang="ts">
	import { getContext } from 'svelte';
	import {
		PREFERENCES_KEY,
		type PreferencesContext
	} from '#lib/stores/preferences.svelte.ts';
	import JapaneseMaterials from '#lib/components/bahasaJepangMaterials.svelte';
	import JapaneseQuiz from '#lib/components/bahasaJepangQuiz.svelte';
	import { bahasaJepangQuiz } from '#lib/data/bahasaJepangQuiz.ts';

	const { preferences } = getContext<PreferencesContext>(PREFERENCES_KEY);

	let selectedTopic = $state(0);
	let activeView = $state<'overview' | 'materials' | 'quiz'>('overview');
	let previousView = $state<'overview' | 'materials'>('overview');

	const topics = [
		{
			number: '01',
			key: 'hiragana',
			title: {
				id: 'Hiragana Dasar',
				en: 'Basic Hiragana'
			},
			description: {
				id: 'Mengenal huruf Hiragana, cara membaca, menulis, serta memahami variasi bunyi dalam bahasa Jepang.',
				en: 'Learn Hiragana characters, pronunciation, writing, and sound variations in Japanese.'
			},
			subtopics: {
				id: [
					'Pengenalan 46 huruf Hiragana',
					'Kelompok huruf dasar あ sampai わ',
					'Dakuten dan handakuten',
					'Gabungan huruf Youon',
					'Chōon dan bunyi panjang',
					'Sokuon dan penggunaan っ'
				],
				en: [
					'Introduction to the 46 Hiragana characters',
					'Basic character groups from あ to わ',
					'Dakuten and handakuten',
					'Youon character combinations',
					'Chōon and long vowel sounds',
					'Sokuon and the small っ'
				]
			}
		},
		{
			number: '02',
			key: 'chapter-1',
			title: {
				id: 'Bab 1 — はじめまして',
				en: 'Chapter 1 — はじめまして'
			},
			description: {
				id: 'Mempelajari salam perkenalan, ungkapan sapaan, identitas diri, nama sekolah, dan cara menyebutkan kelas.',
				en: 'Learn introductory greetings, expressions, personal identity, school names, and how to state your class.'
			},
			subtopics: {
				id: [
					'Salam dan ungkapan perkenalan',
					'Memperkenalkan nama',
					'Menyebutkan asal sekolah',
					'Menyebutkan kelas dan tingkat',
					'Penggunaan さん dan 先生',
					'Penggunaan Katakana untuk nama asing'
				],
				en: [
					'Greetings and introductory expressions',
					'Introducing your name',
					'Stating your school',
					'Stating your class and grade',
					'Using さん and 先生',
					'Katakana for foreign names'
				]
			}
		},
		{
			number: '03',
			key: 'chapter-2',
			title: {
				id: 'Bab 2 — ありがとう',
				en: 'Chapter 2 — ありがとう'
			},
			description: {
				id: 'Memahami ungkapan terima kasih, permintaan, instruksi di kelas, serta cara meminta izin dan mengajukan pertanyaan.',
				en: 'Understand expressions of gratitude, requests, classroom instructions, asking permission, and asking questions.'
			},
			subtopics: {
				id: [
					'Ungkapan terima kasih',
					'Instruksi dan perintah sederhana',
					'Meminta seseorang untuk mendengarkan',
					'Meminta seseorang untuk melihat dan menulis',
					'Meminta izin kepada guru',
					'Meminta pengulangan penjelasan'
				],
				en: [
					'Expressions of gratitude',
					'Simple instructions and commands',
					'Asking someone to listen',
					'Asking someone to look and write',
					'Asking a teacher for permission',
					'Asking someone to repeat an explanation'
				]
			}
		},
		{
			number: '04',
			key: 'chapter-3',
			title: {
				id: 'Bab 3 — わたしのゆめはかしゅです',
				en: 'Chapter 3 — わたしのゆめはかしゅです'
			},
			description: {
				id: 'Mempelajari cita-cita, nama pekerjaan, angka bulan, tanggal, dan cara menanyakan serta menyebutkan ulang tahun.',
				en: 'Learn about aspirations, professions, months, dates, and how to ask and state birthdays.'
			},
			subtopics: {
				id: [
					'Kosakata cita-cita dan pekerjaan',
					'Menanyakan cita-cita seseorang',
					'Menjelaskan cita-cita sendiri',
					'Nama bulan dalam bahasa Jepang',
					'Angka dan penyebutan tanggal',
					'Menanyakan dan menyebutkan ulang tahun'
				],
				en: [
					'Aspirations and profession vocabulary',
					'Asking about someone’s aspirations',
					'Explaining your own aspirations',
					'Japanese names of months',
					'Numbers and date pronunciation',
					'Asking and stating birthdays'
				]
			}
		},
		{
			number: '05',
			key: 'chapter-4',
			title: {
				id: 'Bab 4 — ちちはスポーツがすきです',
				en: 'Chapter 4 — ちちはスポーツがすきです'
			},
			description: {
				id: 'Mempelajari kosakata anggota keluarga, sifat seseorang, kesukaan, dan cara menceritakan anggota keluarga.',
				en: 'Learn family vocabulary, personal characteristics, preferences, and how to describe family members.'
			},
			subtopics: {
				id: [
					'Kosakata anggota keluarga',
					'Memperkenalkan anggota keluarga',
					'Menanyakan sifat seseorang',
					'Kata sifat dalam bahasa Jepang',
					'Pola kalimat ～がすきです',
					'Menyatakan hobi dan kesukaan'
				],
				en: [
					'Family member vocabulary',
					'Introducing family members',
					'Asking about someone’s characteristics',
					'Japanese adjectives',
					'The ～がすきです sentence pattern',
					'Expressing hobbies and preferences'
				]
			}
		},
		{
			number: '06',
			key: 'chapter-5',
			title: {
				id: 'Bab 5 — りょうりができます',
				en: 'Chapter 5 — りょうりができます'
			},
			description: {
				id: 'Memahami cara menyatakan kemampuan, kosakata kegiatan, tingkat kemampuan, dan ungkapan mengajak seseorang.',
				en: 'Understand how to express abilities, activities, levels of skill, and how to invite someone.'
			},
			subtopics: {
				id: [
					'Kosakata kemampuan dan kegiatan',
					'Pola kalimat ～ができます',
					'Menyatakan kemampuan sedikit',
					'Menyatakan tidak bisa melakukan sesuatu',
					'Menanyakan kemampuan seseorang',
					'Pola kalimat ajakan'
				],
				en: [
					'Ability and activity vocabulary',
					'The ～ができます sentence pattern',
					'Expressing limited ability',
					'Expressing inability',
					'Asking about someone’s abilities',
					'Invitation sentence patterns'
				]
			}
		},
		{
			number: '07',
			key: 'chapter-6',
			title: {
				id: 'Bab 6 — ここはとしょしつです',
				en: 'Chapter 6 — ここはとしょしつです'
			},
			description: {
				id: 'Mempelajari nama ruangan di sekolah, keterangan lokasi, kata tunjuk tempat, dan cara menyebutkan lantai.',
				en: 'Learn school room vocabulary, location expressions, demonstratives, and how to state floor numbers.'
			},
			subtopics: {
				id: [
					'Kosakata ruangan di sekolah',
					'Pola kalimat ここは～です',
					'Kata tunjuk ここ・そこ・あそこ',
					'Menanyakan lokasi dengan どこ',
					'Nama dan nomor lantai',
					'Menjelaskan kondisi ruangan'
				],
				en: [
					'School room vocabulary',
					'The ここは～です sentence pattern',
					'Demonstratives ここ・そこ・あそこ',
					'Asking about locations with どこ',
					'Floor names and numbers',
					'Describing room conditions'
				]
			}
		}
	];

	const copy = {
		id: {
			breadcrumb: 'MATA PELAJARAN',
			eyebrow: 'MATA PELAJARAN 02 / PSAS GASAL 2026',
			title: 'Bahasa Jepang.',
			description:
				'Kenali huruf Hiragana, pelajari ungkapan sehari-hari, dan pahami pola kalimat bahasa Jepang. Mulai dari dasar hingga materi setiap bab, lalu uji pemahamanmu melalui latihan soal.',
			topicCount: 'Kelompok materi',
			learningPath: 'JALUR PEMBELAJARAN',
			sectionTitle: 'Jelajahi materi',
			sectionDescription:
				'Pilih salah satu kelompok materi untuk melihat pokok bahasan yang akan dipelajari.',
			topicLabel: 'KELOMPOK MATERI',
			subtopicLabel: 'POKOK BAHASAN',
			overview: 'Ringkasan',
			materials: 'Materi belajar',
			back: 'Kembali ke ringkasan',
			learn: 'Pelajari materi',
			practiceTitle: 'Uji pemahaman',
			practiceDescription:
				'Ukur pemahamanmu melalui latihan soal yang mencakup Hiragana dasar dan seluruh materi Bab 1–6.',
			practiceStatus: 'LATIHAN MANDIRI',
			questionCount: 'soal · 2,5 poin per jawaban benar',
			startQuiz: 'Mulai latihan',
			classLabel: 'KELAS / TJKT',
			yearLabel: 'TAHUN AJARAN',
			footerNote: 'BELAJAR SELANGKAH DEMI SELANGKAH',
			questionLabel: 'SOAL'
		},
		en: {
			breadcrumb: 'SUBJECTS',
			eyebrow: 'SUBJECT 02 / FIRST SEMESTER 2026',
			title: 'Japanese.',
			description:
				'Discover Hiragana, learn everyday expressions, and understand Japanese sentence patterns. Start with the basics, explore each chapter, and test your understanding through practice questions.',
			topicCount: 'Topic groups',
			learningPath: 'LEARNING PATH',
			sectionTitle: 'Explore the topics',
			sectionDescription:
				'Choose a topic group to see the subjects you will study.',
			topicLabel: 'TOPIC GROUP',
			subtopicLabel: 'SUBTOPICS',
			overview: 'Overview',
			materials: 'Learning materials',
			back: 'Back to overview',
			learn: 'Study this topic',
			practiceTitle: 'Test your understanding',
			practiceDescription:
				'Measure your understanding through practice questions covering basic Hiragana and Chapters 1–6.',
			practiceStatus: 'PRACTICE SESSION',
			questionCount: 'questions · 2.5 points per correct answer',
			startQuiz: 'Start practice',
			classLabel: 'CLASS / TJKT',
			yearLabel: 'ACADEMIC YEAR',
			footerNote: 'LEARN ONE STEP AT A TIME',
			questionLabel: 'QUESTIONS'
		}
	};

	let language = $derived<'id' | 'en'>(
		preferences.language === 'en' ? 'en' : 'id'
	);

	let text = $derived(copy[language]);
	let currentTopic = $derived(topics[selectedTopic]);
	let topicTitle = $derived(currentTopic.title[language]);
	let topicDescription = $derived(currentTopic.description[language]);
	let subtopics = $derived(currentTopic.subtopics[language]);

	const questionCount = $derived(bahasaJepangQuiz.length);
	const pointsPerQuestion = $derived(
		questionCount > 0 ? 100 / questionCount : 0
	);

	function openQuiz() {
		previousView = activeView === 'materials' ? 'materials' : 'overview';
		activeView = 'quiz';
	}

	function backFromQuiz() {
		activeView = previousView;
	}

	function backToOverview() {
		activeView = 'overview';
	}
</script>

<svelte:head>
	<title>Bahasa Jepang — STUDYVAULT</title>
	<meta
		name="description"
		content="Ruang belajar Bahasa Jepang STUDYVAULT untuk persiapan PSAS Gasal 2026."
	/>
</svelte:head>

<main class="japanese-page">
	<div class="page-shell">
		<nav class="breadcrumb" aria-label="Breadcrumb">
			<a href="/">STUDYVAULT</a>
			<span>/</span>
			<a href="/subjects">{text.breadcrumb}</a>
			<span>/</span>
			<span class="current-crumb">BAHASA JEPANG</span>
		</nav>

		{#if activeView === 'quiz'}
			<section class="quiz-focus">
				<div class="topic-detail">
					<div class="quiz-view">
						<button
							class="back-button quiz-back"
							onclick={backFromQuiz}
							type="button"
						>
							← {text.back}
						</button>

						<JapaneseQuiz />
					</div>
				</div>
			</section>
		{:else}
			<section class="subject-hero">
				<div class="hero-copy">
					<p class="eyebrow">
						<span class="eyebrow-line"></span>
						{text.eyebrow}
					</p>

					<h1>{text.title}</h1>

					<p class="hero-description">{text.description}</p>

					<button
						class="primary-button"
						type="button"
						onclick={() => {
							selectedTopic = 0;
							activeView = 'materials';
						}}
					>
						{text.learn}
						<span aria-hidden="true">↗</span>
					</button>
				</div>

				<div class="hero-art" aria-hidden="true">
					<div class="art-orbit orbit-one"></div>
					<div class="art-orbit orbit-two"></div>
					<div class="art-symbol">あ</div>
					<span class="art-small symbol-one">い</span>
					<span class="art-small symbol-two">う</span>
					<span class="art-small symbol-three">え・お</span>
					<span class="art-coordinate">NIHONGO / 02</span>
				</div>

				<div class="hero-meta">
					<div>
						<strong>07</strong>
						<span>{text.topicCount}</span>
					</div>

					<div class="meta-divider"></div>

					<div>
						<strong>XI</strong>
						<span>{text.classLabel}</span>
					</div>

					<div class="meta-divider"></div>

					<div>
						<strong>2026</strong>
						<span>{text.yearLabel}</span>
					</div>
				</div>
			</section>

			<section class="topics-section" id="topics">
				<div class="section-heading">
					<div>
						<p class="eyebrow">{text.learningPath}</p>
						<h2>{text.sectionTitle}</h2>
						<p class="section-description">{text.sectionDescription}</p>
					</div>

					<span class="section-index">01 — 07</span>
				</div>

				<div class="topic-layout">
					<div class="topic-list" aria-label={text.sectionTitle}>
						{#each topics as topic, index (topic.key)}
							<button
								type="button"
								class:active={selectedTopic === index}
								class="topic-item"
								aria-pressed={selectedTopic === index}
								aria-label={`${topic.number}. ${topic.title[language]}`}
								onclick={() => {
									selectedTopic = index;
									activeView = 'overview';
								}}
							>
								<span class="topic-number">{topic.number}</span>
								<span class="topic-name">{topic.title[language]}</span>
								<span class="topic-arrow" aria-hidden="true">↗</span>
							</button>
						{/each}
					</div>

					<div class="topic-detail">
						<div class="detail-topline">
							<span>{text.topicLabel} {currentTopic.number}</span>
							<span>STUDYVAULT / NIHONGO</span>
						</div>

						{#if activeView === 'overview'}
							<div class="detail-content">
								<h3>{topicTitle}</h3>
								<p class="detail-description">{topicDescription}</p>

								<div class="subtopic-heading">
									<span>{text.subtopicLabel}</span>
									<span>{String(subtopics.length).padStart(2, '0')}</span>
								</div>

								<ol class="subtopic-list">
									{#each subtopics as subtopic, index (`${currentTopic.key}-${index}`)}
										<li>
											<span>{String(index + 1).padStart(2, '0')}</span>
											<span>{subtopic}</span>
										</li>
									{/each}
								</ol>

								<button
									class="text-button"
									type="button"
									onclick={() => (activeView = 'materials')}
								>
									{text.learn}
									<span aria-hidden="true">→</span>
								</button>
							</div>
						{:else}
							<div class="detail-content material-state">
								<button
									class="back-button"
									type="button"
									onclick={backToOverview}
								>
									← {text.back}
								</button>

								<p class="eyebrow">{text.materials}</p>
								<h3>{topicTitle}</h3>
								<p class="detail-description">{topicDescription}</p>

								<JapaneseMaterials
									topicKey={currentTopic.key}
									language={language}
								/>
							</div>
						{/if}
					</div>
				</div>
			</section>

			<section class="practice-section">
				<div class="practice-copy">
					<p class="eyebrow">{text.practiceStatus}</p>
					<h2>{text.practiceTitle}<span>.</span></h2>
					<p>{text.practiceDescription}</p>
				</div>

				<div class="practice-action">
					<div class="practice-count">
						<strong>{questionCount}</strong>
						<span>
							{text.questionCount}
							{pointsPerQuestion.toLocaleString(language === 'id' ? 'id-ID' : 'en-US', {
								maximumFractionDigits: 2
							})}
						</span>
					</div>

					<button
						class="practice-button"
						type="button"
						onclick={openQuiz}
						disabled={questionCount === 0}
					>
						{text.startQuiz}
						<span aria-hidden="true">↗</span>
					</button>
				</div>
			</section>

			<div class="page-end">
				<span>{text.footerNote}</span>
				<span>STUDYVAULT © 2026</span>
			</div>
		{/if}
	</div>
</main>

<style>
	.japanese-page {
		--japanese-bg: #101820;
		--japanese-surface: #192a32;
		--japanese-surface-hover: #20343c;
		--japanese-text: #f5f1e8;
		--japanese-muted: #9ba6a7;
		--japanese-border: rgba(245, 241, 232, 0.13);
		--japanese-gold: #d6bd8a;
		--japanese-mint: #a8c8b7;

		min-height: 100vh;
		overflow: clip;
		background: var(--japanese-bg);
		color: var(--japanese-text);
	}

	:global([data-theme='light']) .japanese-page {
		--japanese-bg: #f5f1e8;
		--japanese-surface: #ebe6da;
		--japanese-surface-hover: #e2ddcf;
		--japanese-text: #192a32;
		--japanese-muted: #687678;
		--japanese-border: rgba(25, 42, 50, 0.16);
		--japanese-gold: #987a43;
		--japanese-mint: #527e6a;
	}

	.page-shell {
		width: min(1120px, calc(100% - 64px));
		margin-inline: auto;
		padding-block: 30px 24px;
	}

	.breadcrumb {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 10px;
		color: var(--japanese-muted);
		font-size: 9px;
		letter-spacing: 1.3px;
	}

	.breadcrumb a {
		color: inherit;
		text-decoration: none;
		transition: color 0.2s;
	}

	.breadcrumb a:hover,
	.current-crumb {
		color: var(--japanese-gold);
	}

	.quiz-focus {
		margin-top: 35px;
	}

	.subject-hero {
		position: relative;
		display: grid;
		grid-template-columns: minmax(0, 1fr) 300px;
		align-items: center;
		gap: 32px;
		margin-top: 55px;
		padding: 55px 48px 30px;
		border: 1px solid var(--japanese-border);
		background:
			radial-gradient(ellipse at 82% 42%, rgba(168, 200, 183, 0.09), transparent 36%),
			linear-gradient(135deg, var(--japanese-surface), var(--japanese-bg) 75%);
	}

	.hero-copy {
		position: relative;
		z-index: 1;
		min-width: 0;
	}

	.eyebrow {
		display: flex;
		align-items: center;
		gap: 10px;
		margin: 0;
		color: var(--japanese-mint);
		font-size: 9px;
		font-weight: 600;
		letter-spacing: 2px;
	}

	.eyebrow-line {
		width: 25px;
		height: 1px;
		background: var(--japanese-mint);
	}

	.hero-copy h1 {
		margin: 22px 0 14px;
		font-family: var(--font-display, Georgia, serif);
		font-size: clamp(48px, 7vw, 78px);
		font-weight: 400;
		letter-spacing: -3px;
		line-height: 1.05;
	}

	.hero-description {
		max-width: 510px;
		margin: 0;
		color: var(--japanese-muted);
		font-size: 13px;
		line-height: 1.9;
	}

	.primary-button {
		display: inline-flex;
		align-items: center;
		gap: 28px;
		margin-top: 28px;
		padding: 13px 17px;
		border: 1px solid var(--japanese-gold);
		background: var(--japanese-gold);
		color: #101820;
		font-size: 10px;
		font-weight: 700;
		letter-spacing: 0.5px;
		cursor: pointer;
		transition: background 0.2s, transform 0.2s;
	}

	.primary-button:hover {
		transform: translateY(-2px);
		background: var(--japanese-mint);
		border-color: var(--japanese-mint);
	}

	.hero-art {
		position: relative;
		display: grid;
		place-items: center;
		aspect-ratio: 1;
		max-width: 270px;
		width: 100%;
		justify-self: end;
	}

	.art-orbit {
		position: absolute;
		width: 82%;
		aspect-ratio: 1;
		border: 1px solid rgba(168, 200, 183, 0.3);
		border-radius: 50%;
	}

	.orbit-one {
		transform: rotate(-28deg) scaleY(0.58);
	}

	.orbit-two {
		transform: rotate(48deg) scaleY(0.58);
	}

	.art-symbol {
		color: var(--japanese-gold);
		font-family: var(--font-display, Georgia, serif);
		font-size: 100px;
		font-weight: 400;
	}

	.art-small {
		position: absolute;
		color: var(--japanese-mint);
		font-family: var(--font-display, Georgia, serif);
		font-size: 19px;
	}

	.symbol-one {
		top: 12%;
		right: 22%;
	}

	.symbol-two {
		bottom: 16%;
		left: 17%;
		font-size: 25px;
	}

	.symbol-three {
		right: 4%;
		bottom: 33%;
		font-size: 14px;
	}

	.art-coordinate {
		position: absolute;
		bottom: 2%;
		color: var(--japanese-muted);
		font-size: 8px;
		letter-spacing: 2px;
	}

	.hero-meta {
		grid-column: 1 / -1;
		display: flex;
		align-items: center;
		gap: 27px;
		padding-top: 24px;
		border-top: 1px solid var(--japanese-border);
	}

	.hero-meta div:not(.meta-divider) {
		display: flex;
		flex-direction: column;
		gap: 5px;
	}

	.hero-meta strong {
		color: var(--japanese-gold);
		font-family: var(--font-display, Georgia, serif);
		font-size: 20px;
		font-weight: 400;
	}

	.hero-meta span {
		color: var(--japanese-muted);
		font-size: 8px;
		letter-spacing: 1px;
	}

	.meta-divider {
		width: 1px;
		height: 30px;
		background: var(--japanese-border);
	}

	.topics-section {
		padding-block: 90px 75px;
	}

	.section-heading {
		display: flex;
		align-items: end;
		justify-content: space-between;
		gap: 20px;
		margin-bottom: 30px;
	}

	.section-heading h2,
	.practice-copy h2 {
		margin: 13px 0 8px;
		font-family: var(--font-display, Georgia, serif);
		font-size: clamp(30px, 4vw, 43px);
		font-weight: 400;
		letter-spacing: -1px;
	}

	.section-description,
	.practice-copy > p:last-child {
		margin: 0;
		color: var(--japanese-muted);
		font-size: 12px;
		line-height: 1.8;
	}

	.section-index {
		padding-bottom: 5px;
		color: var(--japanese-muted);
		font-size: 9px;
		letter-spacing: 1.5px;
		white-space: nowrap;
	}

	.topic-layout {
		display: grid;
		grid-template-columns: minmax(230px, 0.8fr) minmax(0, 1.4fr);
		gap: 18px;
		align-items: stretch;
	}

	.topic-list {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}

	.topic-item {
		display: grid;
		grid-template-columns: 30px minmax(0, 1fr) 18px;
		align-items: center;
		gap: 10px;
		min-height: 75px;
		padding: 15px;
		border: 1px solid var(--japanese-border);
		background: transparent;
		color: var(--japanese-text);
		text-align: left;
		cursor: pointer;
		transition: background 0.2s, border-color 0.2s;
	}

	.topic-item:hover,
	.topic-item.active {
		border-color: var(--japanese-mint);
		background: var(--japanese-surface);
	}

	.topic-number {
		color: var(--japanese-gold);
		font-family: var(--font-display, Georgia, serif);
		font-size: 17px;
	}

	.topic-name {
		font-size: 11px;
		line-height: 1.6;
		overflow-wrap: anywhere;
	}

	.topic-arrow {
		color: var(--japanese-muted);
		font-size: 15px;
		text-align: right;
	}

	.topic-item.active .topic-arrow {
		color: var(--japanese-mint);
	}

	.topic-detail {
		min-width: 0;
		border: 1px solid var(--japanese-border);
		background: var(--japanese-surface);
	}

	.detail-topline {
		display: flex;
		justify-content: space-between;
		gap: 12px;
		padding: 17px 22px;
		border-bottom: 1px solid var(--japanese-border);
		color: var(--japanese-muted);
		font-size: 8px;
		letter-spacing: 1.2px;
	}

	.detail-content {
		padding: 28px;
	}

	.detail-content h3 {
		margin: 0;
		font-family: var(--font-display, Georgia, serif);
		font-size: clamp(25px, 3vw, 34px);
		font-weight: 400;
		line-height: 1.3;
		overflow-wrap: anywhere;
	}

	.detail-description {
		margin: 12px 0 25px;
		color: var(--japanese-muted);
		font-size: 12px;
		line-height: 1.8;
	}

	.subtopic-heading {
		display: flex;
		justify-content: space-between;
		padding-bottom: 12px;
		border-bottom: 1px solid var(--japanese-border);
		color: var(--japanese-mint);
		font-size: 8px;
		letter-spacing: 1.5px;
	}

	.subtopic-list {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.subtopic-list li {
		display: grid;
		grid-template-columns: 30px minmax(0, 1fr);
		gap: 10px;
		padding: 12px 0;
		border-bottom: 1px solid var(--japanese-border);
		font-size: 11px;
		line-height: 1.6;
	}

	.subtopic-list li span:first-child {
		color: var(--japanese-muted);
		font-size: 9px;
	}

	.text-button,
	.back-button {
		display: inline-flex;
		align-items: center;
		gap: 16px;
		margin-top: 23px;
		padding: 0;
		border: 0;
		background: transparent;
		color: var(--japanese-gold);
		font-size: 10px;
		cursor: pointer;
	}

	.back-button {
		margin: 0 0 30px;
		color: var(--japanese-muted);
	}

	.text-button:hover,
	.back-button:hover {
		color: var(--japanese-mint);
	}

	.material-state .eyebrow {
		margin-bottom: 12px;
	}

	.quiz-view {
		padding: 23px;
	}

	.quiz-back {
		margin-bottom: 23px;
	}

	.practice-section {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 30px;
		padding: 35px;
		border: 1px solid var(--japanese-border);
		background: linear-gradient(110deg, var(--japanese-surface), transparent);
	}

	.practice-copy {
		min-width: 0;
		flex: 1;
	}

	.practice-copy h2 {
		margin-block: 10px;
	}

	.practice-copy h2 span {
		color: var(--japanese-gold);
	}

	.practice-action {
		display: flex;
		align-items: center;
		gap: 22px;
		flex-shrink: 0;
	}

	.practice-count {
		display: flex;
		flex-direction: column;
		align-items: center;
		min-width: 120px;
		padding-left: 25px;
		border-left: 1px solid var(--japanese-border);
	}

	.practice-count strong {
		color: var(--japanese-gold);
		font-family: var(--font-display, Georgia, serif);
		font-size: 48px;
		font-weight: 400;
	}

	.practice-count span {
		max-width: 150px;
		color: var(--japanese-muted);
		font-size: 9px;
		line-height: 1.6;
		text-align: center;
	}

	.practice-button {
		display: inline-flex;
		align-items: center;
		gap: 18px;
		min-height: 42px;
		padding: 12px 16px;
		border: 1px solid var(--japanese-gold);
		background: var(--japanese-gold);
		color: #101820;
		font-size: 9px;
		font-weight: 700;
		cursor: pointer;
		transition: background 0.2s, border-color 0.2s, transform 0.2s;
	}

	.practice-button:hover:not(:disabled) {
		transform: translateY(-2px);
		border-color: var(--japanese-mint);
		background: var(--japanese-mint);
	}

	.practice-button:disabled {
		opacity: 0.5;
		cursor: not-allowed;
	}

	.page-end {
		display: flex;
		justify-content: space-between;
		gap: 15px;
		padding-block: 25px 5px;
		color: var(--japanese-muted);
		font-size: 8px;
		letter-spacing: 1.4px;
	}

	:global(.japanese-page button:focus-visible),
	:global(.japanese-page a:focus-visible) {
		outline: 2px solid var(--japanese-mint);
		outline-offset: 4px;
	}

	@media (max-width: 900px) {
		.practice-section {
			align-items: flex-start;
			flex-direction: column;
			gap: 22px;
		}

		.practice-action {
			width: 100%;
			justify-content: flex-start;
		}
	}

	@media (max-width: 760px) {
		.page-shell {
			width: min(100% - 36px, 560px);
			padding-top: 22px;
		}

		.quiz-focus {
			margin-top: 25px;
		}

		.subject-hero {
			grid-template-columns: minmax(0, 1fr);
			gap: 10px;
			margin-top: 35px;
			padding: 32px 24px 22px;
		}

		.hero-art {
			position: absolute;
			top: 20px;
			right: 5px;
			width: 145px;
			opacity: 0.3;
		}

		.art-symbol {
			font-size: 65px;
		}

		.art-small,
		.art-coordinate {
			font-size: 9px;
		}

		.hero-copy h1 {
			position: relative;
			font-size: clamp(45px, 12vw, 65px);
			letter-spacing: -2px;
		}

		.hero-description {
			max-width: 390px;
			font-size: 12px;
		}

		.hero-meta {
			gap: 13px;
			margin-top: 22px;
			padding-top: 18px;
		}

		.hero-meta strong {
			font-size: 17px;
		}

		.hero-meta span {
			font-size: 7px;
			letter-spacing: 0.5px;
		}

		.topics-section {
			padding-block: 65px 50px;
		}

		.topic-layout {
			grid-template-columns: minmax(0, 1fr);
		}

		.topic-list {
			display: grid;
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		.topic-item {
			grid-template-columns: 22px minmax(0, 1fr) 14px;
			gap: 7px;
			min-height: 85px;
			padding: 12px;
		}

		.topic-name {
			font-size: 10px;
		}

		.detail-content {
			padding: 22px;
		}

		.quiz-view {
			padding: 17px;
		}

		.practice-section {
			padding: 24px;
		}
	}

	@media (max-width: 480px) {
		.page-shell {
			width: calc(100% - 28px);
		}

		.subject-hero {
			padding-inline: 19px;
		}

		.hero-meta {
			gap: 9px;
		}

		.hero-meta span {
			max-width: 75px;
			line-height: 1.5;
		}

		.meta-divider {
			height: 25px;
		}

		.section-heading {
			align-items: flex-start;
		}

		.section-index {
			font-size: 8px;
		}

		.topic-item {
			grid-template-columns: 1fr auto;
			grid-template-rows: auto auto;
			gap: 5px 8px;
			min-height: 100px;
		}

		.topic-number {
			grid-column: 1 / -1;
			font-size: 14px;
		}

		.topic-name {
			grid-column: 1;
			grid-row: 2;
		}

		.topic-arrow {
			grid-column: 2;
			grid-row: 2;
		}

		.detail-topline {
			font-size: 7px;
		}

		.practice-section {
			gap: 22px;
		}

		.practice-action {
			flex-wrap: wrap;
		}

		.practice-count {
			flex-direction: row;
			align-items: center;
			gap: 12px;
			min-width: 0;
			padding: 0;
			border: 0;
		}

		.practice-count strong {
			font-size: 35px;
		}

		.practice-count span {
			text-align: left;
		}

		.practice-button {
			width: 100%;
			justify-content: space-between;
		}

		.page-end {
			font-size: 7px;
			letter-spacing: 0.8px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.japanese-page *,
		.japanese-page *::before,
		.japanese-page *::after {
			scroll-behavior: auto !important;
			transition-duration: 0.01ms !important;
		}
	}
</style>
