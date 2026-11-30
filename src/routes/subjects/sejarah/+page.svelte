
<script lang="ts">
	import { getContext } from 'svelte';
	import {
		PREFERENCES_KEY,
		type PreferencesContext
	} from '#lib/stores/preferences.svelte.ts';

	import HistoryMaterials from '#lib/components/HistoryMaterials.svelte';
	import HistoryQuiz from '#lib/components/HistoryQuiz.svelte';
	import { sejarahMaterials } from '#lib/data/sejarah.ts';
	import { sejarahQuiz } from '#lib/data/sejarahQuiz.ts';

	const { preferences } = getContext<PreferencesContext>(PREFERENCES_KEY);

	type View = 'overview' | 'materials' | 'quiz';

	let activeView = $state<View>('overview');
	let selectedTopic = $state(sejarahMaterials[0]?.key ?? 'colonialism');

	let language = $derived<'id' | 'en'>(
		preferences.language === 'en' ? 'en' : 'id'
	);

	let isEnglish = $derived(language === 'en');

	const topics = $derived([
		{
			key: 'colonialism',
			number: '01',
			title: isEnglish ? 'Colonialism & Imperialism' : 'Kolonialisme & Imperialisme',
			description: isEnglish
				? 'Explore the arrival of Western powers, colonial policies, and regional resistance across the Indonesian archipelago.'
				: 'Pelajari kedatangan bangsa Barat, kebijakan kolonial, dan berbagai perlawanan daerah di Nusantara.',
			period: '15th – 20th Century'
		},
		{
			key: 'national-movement',
			number: '02',
			title: isEnglish ? 'National Movement' : 'Pergerakan Nasional',
			description: isEnglish
				? 'Understand the growth of national awareness, the emergence of organizations, and the struggle for independence.'
				: 'Pahami tumbuhnya kesadaran nasional, lahirnya berbagai organisasi, dan perjuangan menuju kemerdekaan.',
			period: '1908 – 1942'
		},
		{
			key: 'japanese-occupation',
			number: '03',
			title: isEnglish ? 'Japanese Occupation' : 'Pendudukan Jepang',
			description: isEnglish
				? 'Examine Japanese rule, its impact on Indonesian society, and the events leading to independence.'
				: 'Pelajari masa pemerintahan Jepang, dampaknya bagi masyarakat Indonesia, dan peristiwa menuju kemerdekaan.',
			period: '1942 – 1945'
		}
	]);

	const currentTopic = $derived(
		topics.find((topic) => topic.key === selectedTopic) ?? topics[0]
	);

	const currentMaterial = $derived(
		sejarahMaterials.find((topic) => topic.key === selectedTopic)
	);

	const currentLessons = $derived(currentMaterial?.lessons ?? []);

	const totalLessons = $derived(
		sejarahMaterials.reduce((total, topic) => total + topic.lessons.length, 0)
	);

	const copy = $derived({
		breadcrumb: isEnglish ? 'SUBJECTS' : 'MATA PELAJARAN',
		learningPath: isEnglish ? 'LEARNING PATH' : 'JALUR PEMBELAJARAN',
		sectionTitle: isEnglish ? 'Explore the topics' : 'Jelajahi materi',
		sectionDescription: isEnglish
			? 'Choose a topic group to explore the historical periods and learning materials.'
			: 'Pilih salah satu kelompok materi untuk melihat periode sejarah dan pokok bahasan yang akan dipelajari.',
		topicLabel: isEnglish ? 'TOPIC GROUP' : 'KELOMPOK MATERI',
		periodLabel: isEnglish ? 'HISTORICAL PERIOD' : 'PERIODE SEJARAH',
		lessonLabel: isEnglish ? 'LEARNING MATERIALS' : 'POKOK BAHASAN',
		overview: isEnglish ? 'Overview' : 'Ringkasan',
		materials: isEnglish ? 'Learning materials' : 'Materi belajar',
		back: isEnglish ? 'Back to overview' : 'Kembali ke ringkasan',
		learn: isEnglish ? 'Study materials' : 'Pelajari materi',
		practiceTitle: isEnglish ? 'Test your understanding' : 'Uji pemahamanmu',
		practiceDescription: isEnglish
			? 'Measure your understanding through practice questions and review each explanation.'
			: 'Ukur pemahamanmu melalui latihan soal dan pelajari pembahasannya untuk memperkuat pemahaman sejarah.',
		practiceEyebrow: isEnglish ? 'PRACTICE SESSION' : 'LATIHAN MATA PELAJARAN',
		startQuiz: isEnglish ? 'Start practice' : 'Mulai latihan',
		footerNote: isEnglish ? 'LEARN ONE STEP AT A TIME' : 'BELAJAR SELANGKAH DEMI SELANGKAH'
	});

	function selectTopic(key: string) {
		selectedTopic = key;
		activeView = 'overview';
	}

	function openTopic(key: string) {
		selectedTopic = key;
		activeView = 'materials';
	}

	function openQuiz() {
		activeView = 'quiz';
	}

	function backToOverview() {
		activeView = 'overview';
	}
</script>

<svelte:head>
	<title>{isEnglish ? 'History' : 'Sejarah'} — STUDYVAULT</title>
	<meta
		name="description"
		content="Materi pembelajaran dan latihan soal Sejarah kelas XI untuk PSAS Gasal 2026."
	/>
</svelte:head>

<main class="history-page">
	<div class="page-shell">
		<nav class="breadcrumb" aria-label="Breadcrumb">
			<a href="/">STUDYVAULT</a>
			<span>/</span>
			<a href="/subjects">{copy.breadcrumb}</a>
			<span>/</span>
			<span class="current-crumb">SEJARAH</span>
		</nav>

		{#if activeView === 'quiz'}
			<section class="quiz-section">
	<div class="quiz-panel">
		<button class="back-button" onclick={backToOverview}>
			<span aria-hidden="true">←</span>
			{copy.back}
		</button>

		<div class="quiz-content">
			<HistoryQuiz language={language} />
		</div>
	</div>
</section>
		{:else}
			<section class="topics-section" id="topics">
				<div class="section-heading">
					<div>
						<p class="eyebrow">{copy.learningPath}</p>
						<h1>{copy.sectionTitle}</h1>
						<p class="section-description">{copy.sectionDescription}</p>
					</div>

					<span class="section-index">01 — 03</span>
				</div>

				<div class="topic-layout">
					<div class="topic-list" aria-label={copy.sectionTitle}>
						{#each topics as topic (topic.key)}
							<button
								class="topic-item"
								class:active={selectedTopic === topic.key}
								aria-pressed={selectedTopic === topic.key}
								onclick={() => selectTopic(topic.key)}
							>
								<span class="topic-number">{topic.number}</span>
								<span class="topic-name">{topic.title}</span>
								<span class="topic-arrow" aria-hidden="true">↗</span>
							</button>
						{/each}
					</div>

					<div class="topic-detail">
						<div class="detail-topline">
							<span>{copy.topicLabel} {currentTopic.number}</span>
							<span>STUDYVAULT / HISTORY</span>
						</div>

						<div class="detail-content">
							{#if activeView === 'overview'}
								<p class="detail-period">
									{copy.periodLabel} / {currentTopic.period}
								</p>

								<h2>{currentTopic.title}</h2>

								<p class="detail-description">
									{currentTopic.description}
								</p>

								<div class="lesson-heading">
									<span>{copy.lessonLabel}</span>
									<span>{String(currentLessons.length).padStart(2, '0')}</span>
								</div>

								<div class="lesson-list">
									{#each currentLessons as lesson, index}
										<div class="lesson-row">
											<span class="lesson-number">
												{String(index + 1).padStart(2, '0')}
											</span>
											<span class="lesson-title">{lesson.title}</span>
										</div>
									{/each}
								</div>

								<button
									class="text-button"
									onclick={() => openTopic(currentTopic.key)}
								>
									{copy.learn}
									<span aria-hidden="true">→</span>
								</button>
							{:else}
								<button class="back-button" onclick={backToOverview}>
									← {copy.back}
								</button>

								<p class="detail-period">
									{copy.periodLabel} / {currentTopic.period}
								</p>

								<h2>{currentTopic.title}</h2>

								<p class="detail-description">
									{currentTopic.description}
								</p>

								{#if currentMaterial}
									<HistoryMaterials
										topicKey={currentTopic.key}
										language={language}
									/>
								{:else}
									<div class="empty-material">
										{isEnglish
											? 'Material is not available yet.'
											: 'Materi belum tersedia.'}
									</div>
								{/if}

								<div class="material-bottom-nav">
									{#if topics.findIndex((topic) => topic.key === selectedTopic) > 0}
										<button
											class="previous-topic"
											onclick={() => {
												const index = topics.findIndex(
													(topic) => topic.key === selectedTopic
												);
												selectedTopic = topics[index - 1].key;
											}}
										>
											<span>← {isEnglish ? 'Previous topic' : 'Topik sebelumnya'}</span>
											<strong>
												{topics[
													topics.findIndex((topic) => topic.key === selectedTopic) - 1
												].title}
											</strong>
										</button>
									{:else}
										<span></span>
									{/if}

									{#if topics.findIndex((topic) => topic.key === selectedTopic) < topics.length - 1}
										<button
											class="next-topic"
											onclick={() => {
												const index = topics.findIndex(
													(topic) => topic.key === selectedTopic
												);
												selectedTopic = topics[index + 1].key;
											}}
										>
											<span>{isEnglish ? 'Next topic' : 'Topik berikutnya'} →</span>
											<strong>
												{topics[
													topics.findIndex((topic) => topic.key === selectedTopic) + 1
												].title}
											</strong>
										</button>
									{:else}
										<button class="next-topic" onclick={openQuiz}>
											<span>{isEnglish ? 'Continue to practice' : 'Lanjut ke latihan'} →</span>
											<strong>{isEnglish ? 'Practice questions' : 'Latihan soal'}</strong>
										</button>
									{/if}
								</div>
							{/if}
						</div>
					</div>
				</div>
			</section>

			<section class="practice-section">
				<div class="practice-heading">
					<p class="eyebrow">{copy.practiceEyebrow}</p>
					<h2>{copy.practiceTitle}<span>.</span></h2>
					<p>{copy.practiceDescription}</p>
				</div>

				<div class="practice-action">
					<div class="practice-count">
						<strong>{sejarahQuiz.length}</strong>
						<span>{isEnglish ? 'Total questions' : 'Jumlah soal'}</span>
					</div>

					<button class="practice-button" onclick={openQuiz}>
						{copy.startQuiz}
						<span aria-hidden="true">↗</span>
					</button>
				</div>
			</section>

			<div class="page-end">
				<span>{copy.footerNote}</span>
				<span>STUDYVAULT © 2026</span>
			</div>
		{/if}
	</div>
</main>

<style>
	.history-page {
		--bg: #101820;
		--surface: #192a32;
		--surface-hover: #20343c;
		--text: #f5f1e8;
		--muted: #9ba6a7;
		--border: rgba(245, 241, 232, 0.13);
		--gold: #d6bd8a;
		--mint: #a8c8b7;

		min-height: 100vh;
		overflow: clip;
		background: var(--bg);
		color: var(--text);
		font-family: var(--font-sans, 'DM Sans', sans-serif);
	}

	:global([data-theme='light']) .history-page {
		--bg: #f5f1e8;
		--surface: #ebe6da;
		--surface-hover: #e2ddcf;
		--text: #192a32;
		--muted: #687678;
		--border: rgba(25, 42, 50, 0.16);
		--gold: #987a43;
		--mint: #527e6a;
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
		color: var(--muted);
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
		color: var(--gold);
	}

	.topics-section {
		padding-block: 68px 76px;
	}

	.section-heading {
		display: flex;
		align-items: end;
		justify-content: space-between;
		gap: 20px;
		margin-bottom: 34px;
	}

	.eyebrow {
		margin: 0;
		color: var(--mint);
		font-size: 9px;
		font-weight: 600;
		letter-spacing: 2px;
		line-height: 1.7;
	}

	.section-heading h1 {
		margin: 20px 0 10px;
		font-family: var(--font-display, Georgia, serif);
		font-size: clamp(38px, 5vw, 49px);
		font-weight: 400;
		letter-spacing: -1.8px;
		line-height: 1.15;
	}

	.section-description {
		max-width: 700px;
		margin: 0;
		color: var(--muted);
		font-size: 12px;
		line-height: 1.8;
	}

	.section-index {
		padding-bottom: 5px;
		color: var(--muted);
		font-size: 9px;
		letter-spacing: 1.5px;
		white-space: nowrap;
	}

	.topic-layout {
		display: grid;
		grid-template-columns: minmax(260px, 0.8fr) minmax(0, 1.4fr);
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
		grid-template-columns: 32px minmax(0, 1fr) 18px;
		align-items: center;
		gap: 10px;
		min-height: 82px;
		padding: 16px;
		border: 1px solid var(--border);
		background: transparent;
		color: var(--text);
		text-align: left;
		cursor: pointer;
		transition: background 0.2s, border-color 0.2s;
	}

	.topic-item:hover,
	.topic-item.active {
		border-color: var(--mint);
		background: var(--surface);
	}

	.topic-number {
		color: var(--gold);
		font-family: var(--font-display, Georgia, serif);
		font-size: 17px;
	}

	.topic-name {
		font-size: 11px;
		line-height: 1.6;
	}

	.topic-arrow {
		color: var(--muted);
		font-size: 15px;
		text-align: right;
	}

	.topic-item.active .topic-arrow {
		color: var(--mint);
	}

	.topic-detail {
		min-width: 0;
		border: 1px solid var(--border);
		background: var(--surface);
	}

	.detail-topline {
		display: flex;
		justify-content: space-between;
		gap: 12px;
		padding: 18px 24px;
		border-bottom: 1px solid var(--border);
		color: var(--muted);
		font-size: 8px;
		letter-spacing: 1.2px;
	}

	.detail-content {
		padding: 32px 30px;
	}

	.detail-period {
		margin: 0 0 14px;
		color: var(--mint);
		font-size: 9px;
		letter-spacing: 1.2px;
		line-height: 1.7;
	}

	.detail-content h2 {
		margin: 0;
		font-family: var(--font-display, Georgia, serif);
		font-size: clamp(27px, 3vw, 36px);
		font-weight: 400;
		line-height: 1.3;
		overflow-wrap: anywhere;
	}

	.detail-description {
		margin: 13px 0 29px;
		color: var(--muted);
		font-size: 12px;
		line-height: 1.8;
	}

	.lesson-heading {
		display: flex;
		justify-content: space-between;
		gap: 15px;
		padding-bottom: 13px;
		border-bottom: 1px solid var(--border);
		color: var(--mint);
		font-size: 8px;
		letter-spacing: 1.3px;
	}

	.lesson-list {
		display: flex;
		flex-direction: column;
	}

	.lesson-row {
		display: grid;
		grid-template-columns: 28px minmax(0, 1fr);
		align-items: start;
		gap: 15px;
		padding: 13px 0;
		border-bottom: 1px solid var(--border);
	}

	.lesson-number {
		color: var(--muted);
		font-size: 9px;
		line-height: 1.7;
	}

	.lesson-title {
		color: var(--text);
		font-size: 11px;
		line-height: 1.7;
	}

	.text-button,
	.back-button {
		display: inline-flex;
		align-items: center;
		gap: 12px;
		padding: 0;
		border: 0;
		background: transparent;
		color: var(--gold);
		font-size: 10px;
		cursor: pointer;
		transition: color 0.2s;
	}

	.text-button {
		margin-top: 25px;
	}

	.back-button {
		margin: 0 0 22px;
		color: var(--muted);
	}

	.text-button:hover,
	.back-button:hover {
		color: var(--mint);
	}

	.empty-material {
		padding: 25px;
		border: 1px solid var(--border);
		color: var(--muted);
		font-size: 12px;
		line-height: 1.7;
	}

	.material-bottom-nav {
		display: flex;
		justify-content: space-between;
		gap: 15px;
		margin-top: 28px;
		padding-top: 20px;
		border-top: 1px solid var(--border);
	}

	.previous-topic,
	.next-topic {
		display: flex;
		flex-direction: column;
		gap: 7px;
		max-width: 48%;
		padding: 10px 0;
		border: 0;
		background: transparent;
		color: var(--text);
		cursor: pointer;
	}

	.previous-topic {
		text-align: left;
	}

	.next-topic {
		margin-left: auto;
		text-align: right;
	}

	.previous-topic span,
	.next-topic span {
		color: var(--mint);
		font-size: 9px;
	}

	.previous-topic strong,
	.next-topic strong {
		font-family: var(--font-display, Georgia, serif);
		font-size: 14px;
		font-weight: 400;
	}

	.practice-section {
		display: flex;
		align-items: stretch;
		justify-content: space-between;
		gap: 30px;
		padding: 32px;
		border: 1px solid var(--border);
		background: var(--surface);
	}

	.practice-heading {
		max-width: 590px;
	}

	.practice-heading h2 {
		margin: 13px 0 9px;
		font-family: var(--font-display, Georgia, serif);
		font-size: clamp(28px, 4vw, 39px);
		font-weight: 400;
		letter-spacing: -1px;
	}

	.practice-heading h2 span {
		color: var(--gold);
	}

	.practice-heading > p:last-child {
		margin: 0;
		color: var(--muted);
		font-size: 12px;
		line-height: 1.8;
	}

	.practice-action {
		display: flex;
		align-items: center;
		gap: 24px;
	}

	.practice-count {
		display: flex;
		flex-direction: column;
		gap: 5px;
		min-width: 95px;
		padding-left: 22px;
		border-left: 1px solid var(--border);
	}

	.practice-count strong {
		color: var(--gold);
		font-family: var(--font-display, Georgia, serif);
		font-size: 37px;
		font-weight: 400;
	}

	.practice-count span {
		color: var(--muted);
		font-size: 9px;
	}

	.practice-button {
		display: inline-flex;
		align-items: center;
		justify-content: space-between;
		gap: 20px;
		min-height: 44px;
		padding: 13px 17px;
		border: 1px solid var(--gold);
		background: var(--gold);
		color: #101820;
		font-size: 10px;
		font-weight: 700;
		cursor: pointer;
		transition: background 0.2s, border-color 0.2s, transform 0.2s;
	}

	.practice-button:hover {
		transform: translateY(-2px);
		border-color: var(--mint);
		background: var(--mint);
	}

.quiz-section {
	padding: 48px 0 30px;
}

.quiz-panel {
	width: 100%;
	min-width: 0;
	padding: 30px;
	border: 1px solid var(--border);
	background: var(--surface);
}

.quiz-content {
	width: 100%;
	min-width: 0;
	max-width: 100%;
	margin-inline: auto;
}

@media (max-width: 760px) {
	.quiz-section {
		padding: 35px 0 24px;
	}

	.quiz-panel {
		padding: 22px;
	}
}

@media (max-width: 480px) {
	.quiz-panel {
		padding: 16px;
	}
}
	.page-end {
		display: flex;
		justify-content: space-between;
		gap: 15px;
		padding-block: 26px 5px;
		color: var(--muted);
		font-size: 8px;
		letter-spacing: 1.4px;
	}

	:global(.history-page button:focus-visible) {
		outline: 2px solid var(--gold);
		outline-offset: 4px;
	}

	@media (max-width: 760px) {
		.page-shell {
			width: min(100% - 36px, 560px);
			padding-top: 22px;
		}

		.topics-section {
			padding-top: 48px;
		}

		.quiz-section {
			padding: 35px 0 24px;
		}

		.topic-layout {
			grid-template-columns: minmax(0, 1fr);
		}

		.topic-list {
			display: grid;
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		.topic-item {
			grid-template-columns: 25px minmax(0, 1fr) 14px;
			min-height: 76px;
			padding: 12px;
		}

		.topic-name {
			font-size: 10px;
		}

		.detail-content {
			padding: 25px 22px;
		}

		.practice-section {
			flex-direction: column;
			gap: 25px;
			padding: 25px;
		}

		.practice-action {
			justify-content: space-between;
		}
	}

	@media (max-width: 480px) {
		.page-shell {
			width: calc(100% - 28px);
		}

		.section-heading {
			align-items: flex-start;
		}

		.section-heading h1 {
			font-size: 37px;
		}

		.section-index {
			font-size: 8px;
		}

		.topic-list {
			grid-template-columns: 1fr;
		}

		.topic-item {
			min-height: 64px;
		}

		.detail-topline {
			padding: 15px;
			font-size: 7px;
		}

		.detail-content {
			padding: 21px 17px;
		}

		.practice-action {
			flex-wrap: wrap;
			width: 100%;
		}

		.practice-count {
			flex-direction: row;
			align-items: center;
			gap: 12px;
			padding: 0;
			border: 0;
		}

		.practice-count strong {
			font-size: 32px;
		}

		.practice-button {
			width: 100%;
		}

		.page-end {
			font-size: 7px;
			letter-spacing: 0.8px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.history-page *,
		.history-page *::before,
		.history-page *::after {
			scroll-behavior: auto !important;
			transition-duration: 0.01ms !important;
		}
	}
</style>
