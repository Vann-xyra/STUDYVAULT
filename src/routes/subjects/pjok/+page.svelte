
<script lang="ts">
	import { getContext } from 'svelte';
	import {
		PREFERENCES_KEY,
		type PreferencesContext
	} from '#lib/stores/preferences.svelte.ts';
	import PJOKMaterials from '#lib/components/PJOKMaterials.svelte';
	import PJOKQuiz from '#lib/components/PJOKQuiz.svelte';
	import { pjokQuiz } from '#lib/data/pjokQuiz.ts';

	const { preferences } = getContext<PreferencesContext>(PREFERENCES_KEY);

	let selectedTopic = $state(0);
	let activeView = $state<'overview' | 'materials' | 'quiz'>('overview');

	const topics = [
		{
			number: '01',
			key: 'fitness',
			title: {
				id: 'Kebugaran Jasmani',
				en: 'Physical Fitness'
			},
			description: {
				id: 'Memahami komponen kebugaran jasmani, prinsip latihan, serta penerapannya untuk meningkatkan kemampuan fisik dalam berbagai aktivitas olahraga.',
				en: 'Understand physical fitness components, training principles, and their application to improve physical abilities in various sports activities.'
			},
			subtopics: {
				id: [
					'Komponen kebugaran jasmani terkait kesehatan',
					'Prinsip latihan kebugaran jasmani',
					'Prinsip overload dan peningkatan beban latihan',
					'Latihan kekuatan dan daya tahan otot',
					'Latihan kecepatan dan waktu reaksi',
					'Latihan kelincahan dalam permainan sepak bola',
					'Variasi latihan dan transfer of training',
					'Faktor yang memengaruhi kemampuan fisik'
				],
				en: [
					'Health-related physical fitness components',
					'Physical fitness training principles',
					'Overload principle and training progression',
					'Strength and muscular endurance training',
					'Speed and reaction-time training',
					'Agility training in football',
					'Training variation and transfer of training',
					'Factors affecting physical abilities'
				]
			}
		},
		{
			number: '02',
			key: 'floor-exercise',
			title: {
				id: 'Senam Lantai: Lompat Kangkang',
				en: 'Floor Exercise: Straddle Vault'
			},
			description: {
				id: 'Mempelajari teknik lompat kangkang mulai dari awalan, tolakan, posisi tubuh saat melayang, hingga pendaratan yang benar dan aman.',
				en: 'Learn the straddle vault technique, from the approach and take-off to body positioning in flight and a proper, safe landing.'
			},
			subtopics: {
				id: [
					'Pengertian dan tujuan lompat kangkang',
				'Teknik awalan dan kecepatan berlari',
					'Posisi kaki saat melakukan tolakan',
					'Teknik tumpuan dan dorongan kedua tangan',
					'Posisi tubuh pada fase melayang',
					'Gerakan membuka dan mengangkat kedua kaki',
					'Kesalahan gerak dan cara memperbaikinya',
					'Teknik pendaratan yang benar'
				],
				en: [
					'Introduction and purpose of the straddle vault',
					'Approach technique and running speed',
					'Foot position during take-off',
					'Hand support and pushing technique',
					'Body position during flight',
					'Opening and lifting both legs',
					'Movement errors and how to correct them',
					'Proper landing technique'
				]
			}
		},
		{
			number: '03',
			key: 'basketball',
			title: {
				id: 'Bola Basket: Lay-up',
				en: 'Basketball: Lay-up'
			},
			description: {
				id: 'Memahami teknik dasar lay-up shoot, koordinasi langkah dan gerakan tangan, pemanfaatan papan pantul, serta peraturan permainan bola basket.',
				en: 'Understand the lay-up shoot technique, footwork and hand coordination, backboard use, and basketball rules.'
			},
			subtopics: {
				id: [
					'Pengertian dan tujuan lay-up shoot',
					'Koordinasi langkah sebelum melompat',
					'Gerakan kaki saat melakukan lay-up',
					'Posisi tangan dan tubuh ketika menembak',
					'Teknik pelepasan bola',
					'Pemanfaatan papan pantul',
					'Peraturan goaltending dalam bola basket',
					'Komponen kebugaran dalam gerakan lay-up'
				],
				en: [
					'Introduction and purpose of the lay-up shoot',
					'Footwork coordination before take-off',
					'Leg movements during a lay-up',
					'Hand and body positioning when shooting',
					'Ball release technique',
					'Using the backboard',
					'Goaltending rules in basketball',
					'Physical fitness components used in a lay-up'
				]
			}
		},
		{
			number: '04',
			key: 'relay',
			title: {
				id: 'Atletik: Lari Estafet',
				en: 'Athletics: Relay Race'
			},
			description: {
				id: 'Mempelajari teknik pergantian tongkat estafet, zona pergantian, strategi pelari, dan peraturan yang berlaku dalam perlombaan estafet.',
				en: 'Learn baton exchange techniques, exchange zones, runner strategies, and the rules of relay competitions.'
			},
			subtopics: {
				id: [
					'Pengertian dan karakteristik lari estafet',
					'Teknik menerima tongkat secara visual',
					'Teknik menerima tongkat secara nonvisual',
					'Teknik memberikan dan menyerahkan tongkat',
					'Zona pergantian tongkat estafet',
					'Strategi penempatan pelari dalam tim 4 × 100 meter',
					'Peraturan perlombaan lari estafet',
					'Cara memegang tongkat secara efektif'
				],
				en: [
					'Introduction and characteristics of relay races',
					'Visual baton receiving technique',
					'Non-visual baton receiving technique',
					'Baton passing and handoff technique',
					'Baton exchange zone',
					'Runner placement strategy in the 4 × 100 m relay',
					'Official relay race rules',
					'Effective baton grip technique'
				]
			}
		},
		{
			number: '05',
			key: 'breaststroke',
			title: {
				id: 'Renang Gaya Dada',
				en: 'Breaststroke Swimming'
			},
			description: {
				id: 'Memahami teknik renang gaya dada melalui koordinasi gerakan kaki, tangan, dan pernapasan untuk menghasilkan gerakan yang efektif dan efisien.',
				en: 'Understand breaststroke swimming through coordinated leg, arm, and breathing movements to achieve effective and efficient motion.'
			},
			subtopics: {
				id: [
					'Pengertian dan karakteristik renang gaya dada',
					'Tahapan gerakan kaki gaya dada',
					'Teknik gerakan tangan',
					'Teknik mengambil dan mengeluarkan napas',
					'Koordinasi gerakan tangan, kaki, dan pernapasan',
					'Peran gerakan kaki dalam menghasilkan dorongan',
					'Efisiensi gerakan tangan dan posisi tubuh',
					'Kesalahan koordinasi dan penyebab tubuh tenggelam'
				],
				en: [
					'Introduction and characteristics of breaststroke',
					'Stages of breaststroke leg movements',
					'Arm movement technique',
					'Breathing in and out technique',
					'Coordination of arm, leg, and breathing movements',
					'The role of leg movements in propulsion',
					'Arm efficiency and body position',
					'Coordination errors and causes of sinking'
				]
			}
		}
	];

	const copy = {
		id: {
			breadcrumb: 'MATA PELAJARAN',
			eyebrow: 'MATA PELAJARAN 08 / PSAS GASAL 2026',
			title: 'PJOK.',
			description:
				'Pelajari berbagai konsep pendidikan jasmani, olahraga, dan kesehatan. Pahami teknik gerak, kenali prinsip latihan, dan tingkatkan pemahamanmu melalui materi serta latihan soal.',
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
				'Ukur pemahamanmu melalui 40 soal latihan yang mencakup seluruh kelompok materi Pendidikan Jasmani, Olahraga, dan Kesehatan.',
			practiceStatus: 'LATIHAN MANDIRI',
			questionCount: '40 soal · Nilai berdasarkan persentase jawaban benar',
			startQuiz: 'Mulai latihan',
			classLabel: 'KELAS / TJKT',
			yearLabel: 'TAHUN AJARAN',
			footerNote: 'BELAJAR SELANGKAH DEMI SELANGKAH',
			questionLabel: 'SOAL'
		},
		en: {
			breadcrumb: 'SUBJECTS',
			eyebrow: 'SUBJECT 08 / FIRST SEMESTER 2026',
			title: 'Physical Education.',
			description:
				'Explore physical education, sports, and health concepts. Understand movement techniques, learn training principles, and strengthen your knowledge through learning materials and practice questions.',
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
				'Measure your understanding through 40 practice questions covering all Physical Education topic groups.',
			practiceStatus: 'PRACTICE SESSION',
			questionCount: '40 questions · Score based on correct-answer percentage',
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

	function openQuiz() {
		activeView = 'quiz';
	}

	function backToOverview() {
		activeView = 'overview';
	}
</script>

<svelte:head>
	<title>PJOK — STUDYVAULT</title>
	<meta
		name="description"
		content="Ruang belajar PJOK STUDYVAULT untuk persiapan PSAS Gasal 2026."
	/>
</svelte:head>

<main class="math-page">
	<div class="page-shell">
		<nav class="breadcrumb" aria-label="Breadcrumb">
			<a href="/">STUDYVAULT</a>
			<span>/</span>
			<a href="/subjects">{text.breadcrumb}</a>
			<span>/</span>
			<span class="current-crumb">PJOK</span>
		</nav>

		{#if activeView === 'quiz'}
			<section class="quiz-focus">
				<div class="topic-detail">
					<div class="quiz-view">
						<button
							class="back-button quiz-back"
							onclick={backToOverview}
						>
							← {text.back}
						</button>

						<PJOKQuiz />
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
					<div class="art-symbol">↗</div>
					<span class="art-small symbol-one">01</span>
					<span class="art-small symbol-two">Ⅱ</span>
					<span class="art-small symbol-three">FIT</span>
					<span class="art-coordinate">SPORT / 08</span>
				</div>

				<div class="hero-meta">
					<div>
						<strong>05</strong>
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

					<span class="section-index">01 — 05</span>
				</div>

				<div class="topic-layout">
					<div class="topic-list" aria-label={text.sectionTitle}>
						{#each topics as topic, index (topic.key)}
							<button
								class:active={selectedTopic === index}
								class="topic-item"
								aria-pressed={selectedTopic === index}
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
							<span>STUDYVAULT / PJOK</span>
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
									{#each subtopics as subtopic, index}
										<li>
											<span>{String(index + 1).padStart(2, '0')}</span>
											<span>{subtopic}</span>
										</li>
									{/each}
								</ol>

								<button
									class="text-button"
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
									onclick={backToOverview}
								>
									← {text.back}
								</button>

								<p class="eyebrow">{text.materials}</p>
								<h3>{topicTitle}</h3>
								<p class="detail-description">{topicDescription}</p>

								<PJOKMaterials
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
						<strong>{pjokQuiz.length}</strong>
						<span>{text.questionCount}</span>
					</div>

					<button class="practice-button" onclick={openQuiz}>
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
	.math-page {
		--math-bg: #101820;
		--math-surface: #192a32;
		--math-surface-hover: #20343c;
		--math-text: #f5f1e8;
		--math-muted: #9ba6a7;
		--math-border: rgba(245, 241, 232, 0.13);
		--math-gold: #d6bd8a;
		--math-mint: #a8c8b7;

		min-height: 100vh;
		overflow: clip;
		background: var(--math-bg);
		color: var(--math-text);
	}

	:global([data-theme='light']) .math-page {
		--math-bg: #f5f1e8;
		--math-surface: #ebe6da;
		--math-surface-hover: #e2ddcf;
		--math-text: #192a32;
		--math-muted: #687678;
		--math-border: rgba(25, 42, 50, 0.16);
		--math-gold: #987a43;
		--math-mint: #527e6a;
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
		color: var(--math-muted);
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
		color: var(--math-gold);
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
		border: 1px solid var(--math-border);
		background:
			radial-gradient(ellipse at 82% 42%, rgba(168, 200, 183, 0.09), transparent 36%),
			linear-gradient(135deg, var(--math-surface), var(--math-bg) 75%);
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
		color: var(--math-mint);
		font-size: 9px;
		font-weight: 600;
		letter-spacing: 2px;
	}

	.eyebrow-line {
		width: 25px;
		height: 1px;
		background: var(--math-mint);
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
		color: var(--math-muted);
		font-size: 13px;
		line-height: 1.9;
	}

	.primary-button {
		display: inline-flex;
		align-items: center;
		gap: 28px;
		margin-top: 28px;
		padding: 13px 17px;
		border: 1px solid var(--math-gold);
		background: var(--math-gold);
		color: #101820;
		font-size: 10px;
		font-weight: 700;
		letter-spacing: 0.5px;
		cursor: pointer;
		transition:
			background 0.2s,
			transform 0.2s;
	}

	.primary-button:hover {
		transform: translateY(-2px);
		background: var(--math-mint);
		border-color: var(--math-mint);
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
		color: var(--math-gold);
		font-family: var(--font-display, Georgia, serif);
		font-size: 100px;
		font-weight: 400;
	}

	.art-small {
		position: absolute;
		color: var(--math-mint);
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
		color: var(--math-muted);
		font-size: 8px;
		letter-spacing: 2px;
	}

	.hero-meta {
		grid-column: 1 / -1;
		display: flex;
		align-items: center;
		gap: 27px;
		padding-top: 24px;
		border-top: 1px solid var(--math-border);
	}

	.hero-meta div:not(.meta-divider) {
		display: flex;
		flex-direction: column;
		gap: 5px;
	}

	.hero-meta strong {
		color: var(--math-gold);
		font-family: var(--font-display, Georgia, serif);
		font-size: 20px;
		font-weight: 400;
	}

	.hero-meta span {
		color: var(--math-muted);
		font-size: 8px;
		letter-spacing: 1px;
	}

	.meta-divider {
		width: 1px;
		height: 30px;
		background: var(--math-border);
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
		color: var(--math-muted);
		font-size: 12px;
		line-height: 1.8;
	}

	.section-index {
		padding-bottom: 5px;
		color: var(--math-muted);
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
		grid-template-columns: 30px minmax(0, 1fr) auto 18px;
		align-items: center;
		gap: 10px;
		min-height: 75px;
		padding: 15px;
		border: 1px solid var(--math-border);
		background: transparent;
		color: var(--math-text);
		text-align: left;
		cursor: pointer;
		transition:
			background 0.2s,
			border-color 0.2s;
	}

	.topic-item:hover,
	.topic-item.active {
		border-color: var(--math-mint);
		background: var(--math-surface);
	}

	.topic-number {
		color: var(--math-gold);
		font-family: var(--font-display, Georgia, serif);
		font-size: 17px;
	}

	.topic-name {
		font-size: 11px;
		line-height: 1.6;
	}

	.topic-arrow {
		color: var(--math-muted);
		font-size: 15px;
		text-align: right;
	}

	.topic-item.active .topic-arrow {
		color: var(--math-mint);
	}

	.topic-detail {
		min-width: 0;
		border: 1px solid var(--math-border);
		background: var(--math-surface);
	}

	.detail-topline {
		display: flex;
		justify-content: space-between;
		gap: 12px;
		padding: 17px 22px;
		border-bottom: 1px solid var(--math-border);
		color: var(--math-muted);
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
		color: var(--math-muted);
		font-size: 12px;
		line-height: 1.8;
	}

	.subtopic-heading {
		display: flex;
		justify-content: space-between;
		padding-bottom: 12px;
		border-bottom: 1px solid var(--math-border);
		color: var(--math-mint);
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
		border-bottom: 1px solid var(--math-border);
		font-size: 11px;
		line-height: 1.6;
	}

	.subtopic-list li span:first-child {
		color: var(--math-muted);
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
		color: var(--math-gold);
		font-size: 10px;
		cursor: pointer;
	}

	.back-button {
		margin: 0 0 30px;
		color: var(--math-muted);
	}

	.text-button:hover,
	.back-button:hover {
		color: var(--math-mint);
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
		border: 1px solid var(--math-border);
		background: linear-gradient(110deg, var(--math-surface), transparent);
	}

	.practice-copy {
		min-width: 0;
	}

	.practice-copy h2 {
		margin-block: 10px;
	}

	.practice-copy h2 span {
		color: var(--math-gold);
	}

	.practice-action {
		display: flex;
		align-items: center;
		gap: 22px;
	}

	.practice-count {
		display: flex;
		flex-direction: column;
		align-items: center;
		min-width: 120px;
		padding-left: 25px;
		border-left: 1px solid var(--math-border);
	}

	.practice-count strong {
		color: var(--math-gold);
		font-family: var(--font-display, Georgia, serif);
		font-size: 48px;
		font-weight: 400;
	}

	.practice-count span {
		max-width: 140px;
		color: var(--math-muted);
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
		border: 1px solid var(--math-gold);
		background: var(--math-gold);
		color: #101820;
		font-size: 9px;
		font-weight: 700;
		cursor: pointer;
		transition:
			background 0.2s,
			border-color 0.2s,
			transform 0.2s;
	}

	.practice-button:hover {
		transform: translateY(-2px);
		border-color: var(--math-mint);
		background: var(--math-mint);
	}

	.page-end {
		display: flex;
		justify-content: space-between;
		gap: 15px;
		padding-block: 25px 5px;
		color: var(--math-muted);
		font-size: 8px;
		letter-spacing: 1.4px;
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
			grid-template-columns: 22px minmax(0, 1fr) auto;
			gap: 7px;
			min-height: 85px;
			padding: 12px;
		}

		.topic-arrow {
			display: none;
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
			align-items: flex-start;
			padding: 24px;
		}

		.practice-action {
			gap: 13px;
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

		.detail-topline {
			font-size: 7px;
		}

		.practice-section {
			flex-direction: column;
			gap: 22px;
		}

		.practice-action {
			flex-wrap: wrap;
			width: 100%;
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
		.math-page *,
		.math-page *::before,
		.math-page *::after {
			scroll-behavior: auto !important;
			transition-duration: 0.01ms !important;
		}
	}
</style>
