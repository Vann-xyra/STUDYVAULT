
<script lang="ts">
	import {
		bahasaJepangQuiz,
		type QuizOption
	} from '../data/bahasaJepangQuiz';

	type TopicKey =
		| 'hiragana'
		| 'chapter-1'
		| 'chapter-2'
		| 'chapter-3'
		| 'chapter-4'
		| 'chapter-5'
		| 'chapter-6';

	let started = $state(false);
	let currentIndex = $state(0);
	let answers = $state<Record<number, QuizOption['key']>>({});
	let finished = $state(false);

	const topicOrder: TopicKey[] = [
		'hiragana',
		'chapter-1',
		'chapter-2',
		'chapter-3',
		'chapter-4',
		'chapter-5',
		'chapter-6'
	];

	const topicLabels: Record<TopicKey, string> = {
		hiragana: 'Materi Dasar Hiragana',
		'chapter-1': 'Bab 1 — はじめまして',
		'chapter-2': 'Bab 2 — ありがとう',
		'chapter-3': 'Bab 3 — わたしのゆめはかしゅです',
		'chapter-4': 'Bab 4 — ちちはスポーツがすきです',
		'chapter-5': 'Bab 5 — りょうりができます',
		'chapter-6': 'Bab 6 — ここはとしょしつです'
	};

	const topicCounts = $derived(
		topicOrder.map((topic) => ({
			key: topic,
			label: topicLabels[topic],
			total: bahasaJepangQuiz.filter(
				(question) => question.topic === topic
			).length
		}))
	);

	const currentQuestion = $derived(bahasaJepangQuiz[currentIndex]);
	const currentAnswer = $derived(
		currentQuestion ? answers[currentQuestion.id] : undefined
	);

	const answeredCount = $derived(
		bahasaJepangQuiz.filter(
			(question) => answers[question.id] !== undefined
		).length
	);

	const correctCount = $derived(
		bahasaJepangQuiz.filter(
			(question) => answers[question.id] === question.correctAnswer
		).length
	);

	const wrongCount = $derived(answeredCount - correctCount);
	const blankCount = $derived(bahasaJepangQuiz.length - answeredCount);

	// Nilai dinormalisasi ke skala 100, berapa pun jumlah soal.
	const score = $derived(
		bahasaJepangQuiz.length > 0
			? Math.round((correctCount / bahasaJepangQuiz.length) * 100)
			: 0
	);

	const percentage = $derived(score);

	const incorrectQuestions = $derived(
		bahasaJepangQuiz.filter(
			(question) =>
				answers[question.id] !== undefined &&
				answers[question.id] !== question.correctAnswer
		)
	);

	const recommendedTopics = $derived(
		[
			...new Set(
				incorrectQuestions.map((question) => question.topic)
			)
		] as TopicKey[]
	);

	const progress = $derived(
		bahasaJepangQuiz.length > 0
			? (answeredCount / bahasaJepangQuiz.length) * 100
			: 0
	);

	function startQuiz() {
		started = true;
	}

	function selectAnswer(key: QuizOption['key']) {
		if (currentAnswer !== undefined || finished) return;
		answers[currentQuestion.id] = key;
	}

	function goToQuestion(index: number) {
		if (index < 0 || index >= bahasaJepangQuiz.length) return;
		currentIndex = index;
	}

	function finishQuiz() {
		if (answeredCount === 0) return;
		finished = true;
	}

	function reviewQuestion(id: number) {
	const index = bahasaJepangQuiz.findIndex(
		(question) => question.id === id
	);

	if (index === -1) return;

	currentIndex = index;
	started = true;
	finished = false;
}
	function resetQuiz() {
		answers = {};
		currentIndex = 0;
		finished = false;
		started = false;
	}

	function getTopicLabel(topic: string) {
		return topicLabels[topic as TopicKey] ?? topic;
	}
</script>

<section class="quiz">
	{#if !started}
		<section class="intro-view">
			<header class="intro-header">
				<p class="eyebrow">STUDYVAULT / BAHASA JEPANG</p>
				<h2>日本語を学ぼう<span>.</span></h2>
				<p class="intro-description">
					Ukur pemahamanmu melalui latihan soal Bahasa Jepang yang
					mencakup materi Hiragana dan Bab 1 sampai Bab 6.
					Kerjakan dengan teliti dan pelajari setiap pembahasan
					untuk memperkuat pemahamanmu.
				</p>
			</header>

			<div class="intro-content">
				<div class="intro-main">
					<div class="intro-section-label">
						<span>SEBELUM MEMULAI</span>
						<span>INFORMASI LATIHAN</span>
					</div>

					<h3>Persiapkan dirimu.</h3>
					<p class="intro-supporting">
						Berikut gambaran latihan Bahasa Jepang yang akan kamu kerjakan.
					</p>

					<div class="intro-stats">
						<div class="intro-stat">
							<span class="intro-stat-number">
								{bahasaJepangQuiz.length.toString().padStart(2, '0')}
							</span>
							<div>
								<strong>Jumlah soal</strong>
								<small>Seluruh pertanyaan latihan</small>
							</div>
						</div>

						<div class="intro-stat">
							<span class="intro-stat-number">05</span>
							<div>
								<strong>Pilihan jawaban</strong>
								<small>Lima opsi, dari A sampai E</small>
							</div>
						</div>

						<div class="intro-stat">
							<span class="intro-stat-number">100</span>
							<div>
								<strong>Nilai maksimal</strong>
								<small>Nilai akhir menggunakan skala 100</small>
							</div>
						</div>
					</div>

					<div class="intro-topics">
						<p class="intro-topic-label">CAKUPAN MATERI</p>

						<div class="intro-topic-list">
							{#each topicCounts as topic, index (topic.key)}
								<div class="intro-topic-item">
									<span class="intro-topic-number">
										{String(index + 1).padStart(2, '0')}
									</span>

									<span class="intro-topic-name">
										{topic.label}
									</span>

									<strong>{topic.total} soal</strong>
								</div>
							{/each}
						</div>
					</div>
				</div>

				<aside class="intro-aside">
					<div class="intro-aside-top">
						<span class="aside-overline">JAPANESE LANGUAGE</span>
						<span class="aside-symbol">あ</span>
					</div>

					<div class="intro-aside-middle">
						<p>LATIHAN MANDIRI</p>
						<strong>{bahasaJepangQuiz.length}<span>.</span></strong>
						<span>PERTANYAAN</span>
					</div>

					<div class="intro-aside-bottom">
						<div>
							<span>NILAI MAKSIMAL</span>
							<strong>100 POIN</strong>
						</div>
						<div>
							<span>SISTEM PENILAIAN</span>
							<strong>SKALA 0–100</strong>
						</div>
					</div>
				</aside>
			</div>

			<div class="intro-instructions">
				<div class="instruction-heading">
					<span class="instruction-icon">i</span>
					<strong>Hal yang perlu diperhatikan</strong>
				</div>

				<ul>
					<li>Pilih satu jawaban yang paling tepat untuk setiap soal.</li>
					<li>
						Pembahasan dan langkah penyelesaian akan muncul setelah
						kamu memilih jawaban.
					</li>
					<li>
						Kamu dapat berpindah antarsoal melalui navigasi yang
						disediakan.
					</li>
					<li>
						Soal yang belum dijawab tidak akan mendapatkan poin.
					</li>
				</ul>
			</div>

			<div class="intro-footer">
				<div class="intro-footer-note">
					<span>STUDYVAULT / JAPANESE LANGUAGE</span>
					<small>Pastikan kamu siap sebelum memulai latihan.</small>
				</div>

				<button class="start-button" onclick={startQuiz}>
					Mulai mengerjakan
					<span aria-hidden="true">↗</span>
				</button>
			</div>
		</section>
	{:else if !finished}
		<header class="quiz-header">
			<div>
				<p class="eyebrow">BAHASA JEPANG / LATIHAN MANDIRI</p>
				<h2>日本語を学ぼう<span>.</span></h2>
				<p class="intro">
					Selesaikan setiap soal dengan teliti. Pembahasan akan muncul
					setelah kamu memilih jawaban.
				</p>
			</div>

			<div class="score-preview">
				<span class="score-caption">NILAI MAKSIMAL</span>
				<strong>100</strong>
				<span class="score-detail">
					{bahasaJepangQuiz.length} soal · skala nilai 100
				</span>
			</div>
		</header>

		<div class="progress-area">
			<div class="progress-labels">
				<span>PROGRES PENGERJAAN</span>
				<strong>
					{answeredCount} / {bahasaJepangQuiz.length} terjawab
				</strong>
			</div>

			<div
				class="progress-track"
				role="progressbar"
				aria-label="Progres pengerjaan"
				aria-valuemin={0}
				aria-valuemax={bahasaJepangQuiz.length}
				aria-valuenow={answeredCount}
			>
				<div class="progress-fill" style={`width: ${progress}%`}></div>
			</div>
		</div>

		<div class="quiz-workspace">
			<aside class="question-sidebar">
				<div class="sidebar-heading">
					<span>NAVIGASI SOAL</span>
					<span>01—{String(bahasaJepangQuiz.length).padStart(2, '0')}</span>
				</div>

				<div class="question-grid">
					{#each bahasaJepangQuiz as question, index (question.id)}
						<button
							class:active={currentIndex === index}
							class:answered={answers[question.id] !== undefined}
							class:correct={
								answers[question.id] === question.correctAnswer
							}
							class:wrong={
								answers[question.id] !== undefined &&
								answers[question.id] !== question.correctAnswer
							}
							class="question-number"
							aria-label={`Soal ${index + 1}${answers[question.id] !== undefined ? ', sudah dijawab' : ', belum dijawab'}`}
							aria-current={currentIndex === index ? 'step' : undefined}
							onclick={() => goToQuestion(index)}
						>
							{String(index + 1).padStart(2, '0')}
						</button>
					{/each}
				</div>

				<div class="sidebar-legend">
					<span><i class="legend-dot done"></i> Terjawab</span>
					<span><i class="legend-dot pending"></i> Belum dijawab</span>
				</div>
			</aside>

			<div class="question-panel">
				<div class="question-topline">
					<span>{currentQuestion.topicLabel.toUpperCase()}</span>
					<span>SOAL {String(currentIndex + 1).padStart(2, '0')}</span>
				</div>

				<div class="question-content">
					<div class="question-heading">
						<span class="question-index">
							{String(currentIndex + 1).padStart(2, '0')}
						</span>
						<div>
							<p class="question-label">PERTANYAAN</p>
							<h3 lang="ja">{currentQuestion.question}</h3>
						</div>
					</div>

					<div class="options-list" aria-label="Pilihan jawaban">
						{#each currentQuestion.options as option (option.key)}
							<button
								class:selected={currentAnswer === option.key}
								class:correct-option={
									currentAnswer !== undefined &&
									option.key === currentQuestion.correctAnswer
								}
								class:wrong-option={
									currentAnswer === option.key &&
									currentAnswer !== currentQuestion.correctAnswer
								}
								class="option"
								disabled={currentAnswer !== undefined}
								aria-pressed={currentAnswer === option.key}
								onclick={() => selectAnswer(option.key)}
							>
								<span class="option-key">{option.key}</span>
								<span class="option-text" lang="ja">{option.text}</span>

								{#if currentAnswer !== undefined && option.key === currentQuestion.correctAnswer}
									<span class="option-status">BENAR</span>
								{:else if currentAnswer === option.key}
									<span class="option-status">PILIHANMU</span>
								{:else}
									<span class="option-arrow" aria-hidden="true">↗</span>
								{/if}
							</button>
						{/each}
					</div>

					{#if currentAnswer !== undefined}
						<div
							class:feedback-correct={
								currentAnswer === currentQuestion.correctAnswer
							}
							class:feedback-wrong={
								currentAnswer !== currentQuestion.correctAnswer
							}
							class="answer-feedback"
							aria-live="polite"
						>
							<div class="feedback-heading">
								<span class="feedback-symbol">
									{currentAnswer === currentQuestion.correctAnswer
										? '✓'
										: '×'}
								</span>

								<div>
									<strong>
										{currentAnswer === currentQuestion.correctAnswer
											? 'Jawabanmu tepat.'
											: 'Belum tepat.'}
									</strong>
									<p>
										{currentAnswer === currentQuestion.correctAnswer
											? 'Bagus, kamu berhasil menjawab soal ini.'
											: `Jawaban yang benar adalah ${currentQuestion.correctAnswer}. Pelajari kembali pembahasannya.`}
									</p>
								</div>
							</div>

							<div class="explanation-block">
								<p class="explanation-label">PEMBAHASAN SETIAP PILIHAN</p>

								{#each currentQuestion.options as option (option.key)}
									<div class="option-explanation">
										<strong
											class:explanation-right={
												option.key === currentQuestion.correctAnswer
											}
											class:explanation-selected={
												option.key === currentAnswer &&
												currentAnswer !== currentQuestion.correctAnswer
											}
										>
											{option.key}. {option.text}
										</strong>
										<p>{option.explanation}</p>
									</div>
								{/each}
							</div>

							<div class="solution-block">
								<p class="explanation-label">LANGKAH PENYELESAIAN</p>

								<ol>
									{#each currentQuestion.solution as step, index}
										<li>
											<span>{String(index + 1).padStart(2, '0')}</span>
											<p>{step}</p>
										</li>
									{/each}
								</ol>

								<div class="solution-conclusion">
									<span>KESIMPULAN</span>
									<strong>{currentQuestion.conclusion}</strong>
								</div>
							</div>
						</div>
					{/if}
				</div>

				<footer class="question-footer">
					<button
						class="navigation-button previous"
						disabled={currentIndex === 0}
						onclick={() => goToQuestion(currentIndex - 1)}
					>
						<span aria-hidden="true">←</span>
						Sebelumnya
					</button>

					<span class="footer-progress">
						{currentIndex + 1} / {bahasaJepangQuiz.length}
					</span>

					{#if currentIndex < bahasaJepangQuiz.length - 1}
						<button
							class="navigation-button next"
							onclick={() => goToQuestion(currentIndex + 1)}
						>
							Selanjutnya
							<span aria-hidden="true">→</span>
						</button>
					{:else}
						<button
							class="finish-button"
							disabled={answeredCount === 0}
							onclick={finishQuiz}
						>
							Lihat hasil
							<span aria-hidden="true">↗</span>
						</button>
					{/if}
				</footer>
			</div>
		</div>

		<div class="quiz-bottom-note">
			<span>STUDYVAULT / JAPANESE LANGUAGE</span>
			<span>がんばって — TETAP SEMANGAT</span>
		</div>
	{:else}
		<section class="result-view">
			<header class="result-header">
				<p class="eyebrow">STUDYVAULT / HASIL LATIHAN</p>
				<h2>学習の結果<span>.</span></h2>
				<p>
					Setiap jawaban adalah kesempatan untuk memahami Bahasa Jepang
					lebih mendalam.
				</p>
			</header>

			<div class="result-score-card">
				<div
					class="score-ring"
					style={`--score-angle: ${score * 3.6}deg`}
				>
					<div class="score-ring-inner">
						<strong>{score}</strong>
						<span>/ 100</span>
					</div>
				</div>

				<div class="result-score-copy">
					<span class="result-overline">NILAI AKHIR</span>
					<h3>
						{#if score >= 90}
							Sangat baik.
						{:else if score >= 80}
							Bagus sekali.
						{:else if score >= 70}
							Terus berkembang.
						{:else if score >= 60}
							Tetap semangat.
						{:else}
							Saatnya mengulang materi.
						{/if}
					</h3>
					<p>
						Kamu menjawab benar {correctCount} dari
						{bahasaJepangQuiz.length} soal.
					</p>
				</div>
			</div>

			<div class="result-statistics">
				<div class="stat-card">
					<span>JAWABAN BENAR</span>
					<strong class="stat-correct">{correctCount}</strong>
					<small>Jawaban tepat</small>
				</div>

				<div class="stat-card">
					<span>JAWABAN SALAH</span>
					<strong class="stat-wrong">{wrongCount}</strong>
					<small>Perlu dipelajari</small>
				</div>

				<div class="stat-card">
					<span>TIDAK DIJAWAB</span>
					<strong>{blankCount}</strong>
					<small>Tidak mendapat poin</small>
				</div>

				<div class="stat-card">
					<span>PERSENTASE</span>
					<strong>{percentage}%</strong>
					<small>Akurasi jawaban</small>
				</div>
			</div>

			{#if incorrectQuestions.length > 0}
				<section class="review-section">
					<div class="result-section-heading">
						<div>
							<p class="eyebrow">EVALUASI JAWABAN</p>
							<h3>Bagian yang perlu ditinjau</h3>
						</div>
						<span>{incorrectQuestions.length} soal</span>
					</div>

					<div class="review-list">
						{#each incorrectQuestions as question (question.id)}
							<button
								class="review-item"
								onclick={() => reviewQuestion(question.id)}
							>
								<span class="review-number">
									{String(question.id).padStart(2, '0')}
								</span>
								<span class="review-copy">
									<strong>Soal {question.id}</strong>
									<small>{question.topicLabel}</small>
								</span>
								<span class="review-arrow">Tinjau ↗</span>
							</button>
						{/each}
					</div>
				</section>
			{:else if blankCount === 0}
				<div class="all-correct">
					<span>✦</span>
					<div>
						<strong>Semua jawaban benar.</strong>
						<p>Kamu berhasil menyelesaikan seluruh soal dengan tepat.</p>
					</div>
				</div>
			{/if}

			<section class="recommendation-section">
				<p class="eyebrow">LANGKAH BERIKUTNYA</p>
				<h3>Rekomendasi belajar</h3>

				{#if recommendedTopics.length > 0}
					<p>
						Ulangi materi berikut untuk memperkuat pemahaman dan
						mengurangi kesalahan serupa.
					</p>

					<div class="recommendation-list">
						{#each recommendedTopics as topic (topic)}
							<div class="recommendation-item">
								<span class="recommendation-mark">↗</span>
								<strong>{getTopicLabel(topic)}</strong>
							</div>
						{/each}
					</div>
				{:else if blankCount > 0}
					<p>
						Tinjau kembali soal yang belum dijawab, lalu pelajari
						materi yang berkaitan sebelum mencoba lagi.
					</p>
				{:else}
					<p>
						Pertahankan pemahamanmu dengan mengulang materi dan mencoba
						latihan berikutnya.
					</p>
				{/if}
			</section>

			<div class="result-actions">
				<button class="retry-button" onclick={resetQuiz}>
					Ulangi latihan
					<span aria-hidden="true">↻</span>
				</button>
				<span class="result-footnote">
					{bahasaJepangQuiz.length} SOAL · NILAI MAKSIMAL 100
				</span>
			</div>
		</section>
	{/if}
</section>

<style>
	.quiz {
		--quiz-bg: #101820;
		--quiz-panel: #192a32;
		--quiz-panel-soft: #20343c;
		--quiz-text: #f5f1e8;
		--quiz-muted: #9ba6a7;
		--quiz-border: rgba(245, 241, 232, 0.13);
		--quiz-gold: #d6bd8a;
		--quiz-mint: #a8c8b7;
		--quiz-green: #a8c8b7;
		--quiz-red: #d99a8e;

		width: 100%;
		color: var(--quiz-text);
	}

	.eyebrow {
		margin: 0;
		color: var(--quiz-mint);
		font-size: 9px;
		font-weight: 600;
		letter-spacing: 1.8px;
	}

	/* INTRO */

	.intro-view {
		width: 100%;
	}

	.intro-header {
		padding-bottom: 25px;
		border-bottom: 1px solid var(--quiz-border);
	}

	.intro-header h2,
	.quiz-header h2,
	.result-header h2 {
		margin: 12px 0 8px;
		font-family: var(--font-display, Georgia, serif);
		font-size: clamp(30px, 4vw, 42px);
		font-weight: 400;
		letter-spacing: -1px;
		line-height: 1.2;
	}

	.intro-header h2 span,
	.quiz-header h2 span,
	.result-header h2 span {
		color: var(--quiz-gold);
	}

	.intro-description {
		max-width: 570px;
		margin: 0;
		color: var(--quiz-muted);
		font-size: 11px;
		line-height: 1.9;
	}

	.intro-content {
		display: grid;
		grid-template-columns: minmax(0, 1fr) 210px;
		gap: 16px;
		margin-top: 22px;
	}

	.intro-main {
		min-width: 0;
		padding: 22px;
		border: 1px solid var(--quiz-border);
		background: var(--quiz-panel);
	}

	.intro-section-label {
		display: flex;
		justify-content: space-between;
		gap: 12px;
		color: var(--quiz-muted);
		font-size: 8px;
		letter-spacing: 1px;
	}

	.intro-main h3 {
		margin: 17px 0 5px;
		font-family: var(--font-display, Georgia, serif);
		font-size: 25px;
		font-weight: 400;
	}

	.intro-supporting {
		margin: 0;
		color: var(--quiz-muted);
		font-size: 10px;
		line-height: 1.8;
	}

	.intro-stats {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 8px;
		margin-top: 22px;
	}

	.intro-stat {
		display: flex;
		flex-direction: column;
		gap: 10px;
		min-width: 0;
		padding: 13px;
		border: 1px solid var(--quiz-border);
		background: rgba(16, 24, 32, 0.35);
	}

	.intro-stat-number {
		color: var(--quiz-gold);
		font-family: var(--font-display, Georgia, serif);
		font-size: 29px;
		line-height: 1;
	}

	.intro-stat > div {
		display: flex;
		flex-direction: column;
		gap: 5px;
	}

	.intro-stat strong {
		font-size: 9px;
		font-weight: 600;
		line-height: 1.5;
	}

	.intro-stat small {
		color: var(--quiz-muted);
		font-size: 8px;
		line-height: 1.6;
	}

	.intro-topics {
		margin-top: 22px;
		padding-top: 16px;
		border-top: 1px solid var(--quiz-border);
	}

	.intro-topic-label {
		margin: 0 0 12px;
		color: var(--quiz-mint);
		font-size: 8px;
		font-weight: 600;
		letter-spacing: 1.1px;
	}

	.intro-topic-list {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0 16px;
	}

	.intro-topic-item {
		display: grid;
		grid-template-columns: 22px minmax(0, 1fr) auto;
		align-items: center;
		gap: 8px;
		min-width: 0;
		padding: 12px 0;
		border-bottom: 1px solid var(--quiz-border);
	}

	.intro-topic-number {
		color: var(--quiz-gold);
		font-family: var(--font-display, Georgia, serif);
		font-size: 12px;
	}

	.intro-topic-name {
		min-width: 0;
		color: var(--quiz-muted);
		font-size: 9px;
		line-height: 1.7;
	}

	.intro-topic-item strong {
		color: var(--quiz-gold);
		font-size: 9px;
		font-weight: 600;
		white-space: nowrap;
	}

	.intro-aside {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		min-width: 0;
		padding: 19px;
		border: 1px solid rgba(214, 189, 138, 0.3);
		background:
			radial-gradient(circle at 80% 25%, rgba(214, 189, 138, 0.13), transparent 45%),
			#192a32;
	}

	.intro-aside-top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 8px;
	}

	.aside-overline {
		color: var(--quiz-muted);
		font-size: 8px;
		letter-spacing: 1.2px;
	}

	.aside-symbol {
		color: var(--quiz-gold);
		font-family: var(--font-display, Georgia, serif);
		font-size: 25px;
	}

	.intro-aside-middle {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		padding-block: 20px;
	}

	.intro-aside-middle p {
		margin: 0 0 5px;
		color: var(--quiz-muted);
		font-size: 8px;
		letter-spacing: 1.2px;
	}

	.intro-aside-middle strong {
		color: var(--quiz-gold);
		font-family: var(--font-display, Georgia, serif);
		font-size: 72px;
		font-weight: 400;
		line-height: 1.1;
	}

	.intro-aside-middle strong span {
		color: var(--quiz-mint);
	}

	.intro-aside-middle > span {
		margin-top: 4px;
		color: var(--quiz-muted);
		font-size: 8px;
		letter-spacing: 1.5px;
	}

	.intro-aside-bottom {
		display: flex;
		flex-direction: column;
		gap: 13px;
		padding-top: 16px;
		border-top: 1px solid var(--quiz-border);
	}

	.intro-aside-bottom > div {
		display: flex;
		flex-direction: column;
		gap: 5px;
	}

	.intro-aside-bottom span {
		color: var(--quiz-muted);
		font-size: 7px;
		letter-spacing: 1px;
	}

	.intro-aside-bottom strong {
		color: var(--quiz-text);
		font-size: 10px;
		font-weight: 600;
	}

	.intro-instructions {
		margin-top: 14px;
		padding: 17px 20px;
		border: 1px solid var(--quiz-border);
		background: rgba(25, 42, 50, 0.55);
	}

	.instruction-heading {
		display: flex;
		align-items: center;
		gap: 9px;
		margin-bottom: 11px;
	}

	.instruction-icon {
		display: grid;
		place-items: center;
		width: 19px;
		height: 19px;
		border: 1px solid var(--quiz-gold);
		border-radius: 50%;
		color: var(--quiz-gold);
		font-family: Georgia, serif;
		font-size: 11px;
		font-style: italic;
	}

	.instruction-heading strong {
		font-size: 10px;
		font-weight: 600;
	}

	.intro-instructions ul {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 8px 20px;
		margin: 0;
		padding-left: 16px;
		color: var(--quiz-muted);
		font-size: 9px;
		line-height: 1.8;
	}

	.intro-instructions li::marker {
		color: var(--quiz-gold);
	}

	.intro-footer {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 15px;
		margin-top: 20px;
		padding-top: 17px;
		border-top: 1px solid var(--quiz-border);
	}

	.intro-footer-note {
		display: flex;
		flex-direction: column;
		gap: 6px;
	}

	.intro-footer-note span {
		color: var(--quiz-mint);
		font-size: 8px;
		letter-spacing: 1.1px;
	}

	.intro-footer-note small {
		color: var(--quiz-muted);
		font-size: 9px;
	}

	.start-button {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 15px;
		min-height: 43px;
		padding: 11px 17px;
		border: 1px solid var(--quiz-gold);
		background: var(--quiz-gold);
		color: #101820;
		font-size: 10px;
		font-weight: 700;
		cursor: pointer;
		transition:
			background 0.2s,
			border-color 0.2s,
			transform 0.2s;
	}

	.start-button:hover {
		transform: translateY(-2px);
		border-color: var(--quiz-mint);
		background: var(--quiz-mint);
	}

	/* ACCESSIBILITY */

	.start-button:focus-visible,
	.navigation-button:focus-visible,
	.finish-button:focus-visible,
	.retry-button:focus-visible,
	.option:focus-visible,
	.question-number:focus-visible,
	.review-item:focus-visible {
		outline: 2px solid var(--quiz-mint);
		outline-offset: 3px;
	}

	/* QUIZ WORKSPACE */

	.quiz-header {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		gap: 25px;
		padding-bottom: 25px;
		border-bottom: 1px solid var(--quiz-border);
	}

	.intro,
	.result-header > p:last-child {
		max-width: 500px;
		margin: 0;
		color: var(--quiz-muted);
		font-size: 11px;
		line-height: 1.8;
	}

	.score-preview {
		display: flex;
		flex-direction: column;
		align-items: flex-end;
		flex-shrink: 0;
	}

	.score-caption,
	.score-detail {
		color: var(--quiz-muted);
		font-size: 8px;
		letter-spacing: 1.1px;
	}

	.score-preview strong {
		color: var(--quiz-gold);
		font-family: var(--font-display, Georgia, serif);
		font-size: 39px;
		font-weight: 400;
		line-height: 1.2;
	}

	.progress-area {
		padding-block: 20px;
	}

	.progress-labels {
		display: flex;
		justify-content: space-between;
		gap: 15px;
		margin-bottom: 9px;
		color: var(--quiz-muted);
		font-size: 8px;
		letter-spacing: 1px;
	}

	.progress-labels strong {
		color: var(--quiz-text);
		font-weight: 500;
		letter-spacing: 0;
	}

	.progress-track {
		height: 3px;
		overflow: hidden;
		background: rgba(168, 200, 183, 0.13);
	}

	.progress-fill {
		height: 100%;
		background: var(--quiz-gold);
		transition: width 0.3s ease;
	}

	.quiz-workspace {
		display: grid;
		grid-template-columns: 175px minmax(0, 1fr);
		gap: 14px;
		align-items: start;
	}

	.question-sidebar,
	.question-panel {
		min-width: 0;
		border: 1px solid var(--quiz-border);
		background: var(--quiz-panel);
	}

	.question-sidebar {
		padding: 15px;
	}

	.sidebar-heading {
		display: flex;
		justify-content: space-between;
		gap: 8px;
		margin-bottom: 15px;
		color: var(--quiz-muted);
		font-size: 8px;
		letter-spacing: 0.9px;
	}

	.question-grid {
		display: grid;
		grid-template-columns: repeat(5, minmax(0, 1fr));
		gap: 6px;
	}

	.question-number {
		display: grid;
		place-items: center;
		aspect-ratio: 1;
		min-width: 0;
		padding: 0;
		border: 1px solid var(--quiz-border);
		background: transparent;
		color: var(--quiz-muted);
		font-size: 9px;
		cursor: pointer;
		transition:
			background 0.18s,
			border-color 0.18s,
			color 0.18s;
	}

	.question-number:hover {
		border-color: var(--quiz-mint);
		color: var(--quiz-text);
	}

	.question-number.active {
		border-color: var(--quiz-gold);
		background: rgba(214, 189, 138, 0.13);
		color: var(--quiz-gold);
	}

	.question-number.correct {
		border-color: rgba(168, 200, 183, 0.45);
		background: rgba(168, 200, 183, 0.13);
		color: var(--quiz-green);
	}

	.question-number.wrong {
		border-color: rgba(217, 154, 142, 0.45);
		background: rgba(217, 154, 142, 0.12);
		color: var(--quiz-red);
	}

	.question-number.active.correct,
	.question-number.active.wrong {
		outline: 1px solid var(--quiz-gold);
		outline-offset: 2px;
	}

	.sidebar-legend {
		display: flex;
		flex-direction: column;
		gap: 9px;
		margin-top: 17px;
		padding-top: 13px;
		border-top: 1px solid var(--quiz-border);
		color: var(--quiz-muted);
		font-size: 8px;
	}

	.sidebar-legend span {
		display: flex;
		align-items: center;
		gap: 7px;
	}

	.legend-dot {
		width: 6px;
		height: 6px;
		border-radius: 50%;
		background: var(--quiz-muted);
	}

	.legend-dot.done {
		background: var(--quiz-mint);
	}

	.legend-dot.pending {
		background: transparent;
		border: 1px solid var(--quiz-muted);
	}

	.question-topline {
		display: flex;
		justify-content: space-between;
		gap: 12px;
		padding: 15px 19px;
		border-bottom: 1px solid var(--quiz-border);
		color: var(--quiz-muted);
		font-size: 8px;
		letter-spacing: 1px;
	}

	.question-content {
		padding: 23px;
	}

	.question-heading {
		display: grid;
		grid-template-columns: 38px minmax(0, 1fr);
		gap: 13px;
		align-items: start;
		margin-bottom: 23px;
	}

	.question-index {
		color: var(--quiz-gold);
		font-family: var(--font-display, Georgia, serif);
		font-size: 27px;
		line-height: 1;
	}

	.question-label {
		margin: 0 0 9px;
		color: var(--quiz-muted);
		font-size: 8px;
		letter-spacing: 1.2px;
	}

	.question-heading h3 {
		margin: 0;
		color: var(--quiz-text);
		font-family: var(--font-display, Georgia, serif);
		font-size: clamp(17px, 2.2vw, 22px);
		font-weight: 400;
		line-height: 1.65;
		overflow-wrap: anywhere;
	}

	.question-heading h3:lang(ja),
	.option-text:lang(ja) {
		line-height: 1.9;
	}

	.options-list {
		display: flex;
		flex-direction: column;
		gap: 7px;
	}

	.option {
		display: grid;
		grid-template-columns: 28px minmax(0, 1fr) auto;
		align-items: center;
		gap: 11px;
		width: 100%;
		min-height: 46px;
		padding: 9px 12px;
		border: 1px solid var(--quiz-border);
		background: transparent;
		color: var(--quiz-text);
		text-align: left;
		cursor: pointer;
		transition:
			background 0.18s,
			border-color 0.18s;
	}

	.option:not(:disabled):hover {
		border-color: var(--quiz-mint);
		background: rgba(168, 200, 183, 0.07);
	}

	.option:disabled {
		cursor: default;
	}

	.option-key {
		display: grid;
		place-items: center;
		width: 26px;
		height: 26px;
		border: 1px solid var(--quiz-border);
		color: var(--quiz-muted);
		font-size: 9px;
	}

	.option-text {
		min-width: 0;
		font-size: 11px;
		line-height: 1.6;
		overflow-wrap: anywhere;
	}

	.option-arrow {
		color: var(--quiz-muted);
		font-size: 12px;
	}

	.option.selected {
		border-color: var(--quiz-gold);
		background: rgba(214, 189, 138, 0.08);
	}

	.option.selected .option-key {
		border-color: var(--quiz-gold);
		color: var(--quiz-gold);
	}

	.option.correct-option {
		border-color: rgba(168, 200, 183, 0.6);
		background: rgba(168, 200, 183, 0.08);
	}

	.option.correct-option .option-key {
		border-color: var(--quiz-mint);
		color: var(--quiz-mint);
	}

	.option.wrong-option {
		border-color: rgba(217, 154, 142, 0.65);
		background: rgba(217, 154, 142, 0.08);
	}

	.option.wrong-option .option-key {
		border-color: var(--quiz-red);
		color: var(--quiz-red);
	}

	.option-status {
		color: var(--quiz-mint);
		font-size: 7px;
		font-weight: 700;
		letter-spacing: 0.8px;
	}

	.option.wrong-option .option-status {
		color: var(--quiz-red);
	}

	/* PEMBAHASAN */

	.answer-feedback {
		margin-top: 22px;
		padding: 17px;
		border: 1px solid var(--quiz-border);
		background: rgba(16, 24, 32, 0.32);
	}

	.feedback-heading {
		display: flex;
		align-items: flex-start;
		gap: 12px;
		padding-bottom: 16px;
		border-bottom: 1px solid var(--quiz-border);
	}

	.feedback-symbol {
		display: grid;
		place-items: center;
		flex: 0 0 25px;
		width: 25px;
		height: 25px;
		border: 1px solid currentColor;
		color: var(--quiz-mint);
		font-size: 13px;
	}

	.feedback-wrong .feedback-symbol {
		color: var(--quiz-red);
	}

	.feedback-heading strong {
		display: block;
		margin-bottom: 5px;
		font-family: var(--font-display, Georgia, serif);
		font-size: 17px;
		font-weight: 400;
	}

	.feedback-heading p,
	.option-explanation p {
		margin: 0;
		color: var(--quiz-muted);
		font-size: 10px;
		line-height: 1.8;
	}

	.explanation-block,
	.solution-block {
		padding-top: 17px;
	}

	.explanation-label {
		margin: 0 0 12px;
		color: var(--quiz-mint);
		font-size: 8px;
		font-weight: 600;
		letter-spacing: 1.2px;
	}

	.option-explanation {
		padding: 10px 0;
		border-bottom: 1px solid var(--quiz-border);
	}

	.option-explanation:last-child {
		border-bottom: 0;
	}

	.option-explanation strong {
		display: block;
		margin-bottom: 4px;
		color: var(--quiz-text);
		font-size: 10px;
		font-weight: 600;
		line-height: 1.8;
		overflow-wrap: anywhere;
	}

	.option-explanation strong.explanation-right {
		color: var(--quiz-mint);
	}

	.option-explanation strong.explanation-selected {
		color: var(--quiz-red);
	}

	.solution-block {
		margin-top: 6px;
		border-top: 1px solid var(--quiz-border);
	}

	.solution-block ol {
		display: flex;
		flex-direction: column;
		gap: 0;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.solution-block li {
		display: grid;
		grid-template-columns: 26px minmax(0, 1fr);
		gap: 10px;
		padding: 9px 0;
		border-bottom: 1px solid var(--quiz-border);
	}

	.solution-block li > span {
		color: var(--quiz-gold);
		font-size: 9px;
	}

	.solution-block li p {
		margin: 0;
		color: var(--quiz-text);
		font-size: 10px;
		line-height: 1.8;
		overflow-wrap: anywhere;
	}

	.solution-conclusion {
		display: flex;
		flex-direction: column;
		gap: 7px;
		margin-top: 14px;
		padding: 14px;
		border-left: 2px solid var(--quiz-gold);
		background: rgba(214, 189, 138, 0.07);
	}

	.solution-conclusion span {
		color: var(--quiz-gold);
		font-size: 8px;
		letter-spacing: 1px;
	}

	.solution-conclusion strong {
		font-size: 11px;
		font-weight: 500;
		line-height: 1.7;
	}

	/* NAVIGASI */

	.question-footer {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 10px;
		padding: 14px 19px;
		border-top: 1px solid var(--quiz-border);
	}

	.navigation-button,
	.finish-button,
	.retry-button {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 10px;
		min-height: 37px;
		padding: 9px 13px;
		border: 1px solid var(--quiz-border);
		background: transparent;
		color: var(--quiz-text);
		font-size: 9px;
		cursor: pointer;
		transition:
			background 0.2s,
			border-color 0.2s;
	}

	.navigation-button:hover:not(:disabled) {
		border-color: var(--quiz-mint);
	}

	.navigation-button:disabled {
		opacity: 0.35;
		cursor: not-allowed;
	}

	.navigation-button.next,
	.finish-button,
	.retry-button {
		border-color: var(--quiz-gold);
		background: var(--quiz-gold);
		color: #101820;
		font-weight: 700;
	}

	.navigation-button.next:hover,
	.finish-button:hover:not(:disabled),
	.retry-button:hover {
		border-color: var(--quiz-mint);
		background: var(--quiz-mint);
	}

	.finish-button:disabled {
		opacity: 0.4;
		cursor: not-allowed;
	}

	.footer-progress {
		color: var(--quiz-muted);
		font-size: 9px;
		font-variant-numeric: tabular-nums;
	}

	.quiz-bottom-note {
		display: flex;
		justify-content: space-between;
		gap: 12px;
		margin-top: 16px;
		color: var(--quiz-muted);
		font-size: 7px;
		letter-spacing: 1px;
	}

	/* HASIL LATIHAN */

	.result-header {
		padding-bottom: 25px;
		border-bottom: 1px solid var(--quiz-border);
	}

	.result-header > p:last-child {
		margin-top: 5px;
	}

	.result-score-card {
		display: flex;
		align-items: center;
		gap: 25px;
		margin-top: 22px;
		padding: 25px;
		border: 1px solid var(--quiz-border);
		background:
			radial-gradient(circle at 18% 50%, rgba(214, 189, 138, 0.1), transparent 32%),
			var(--quiz-panel);
	}

	.score-ring {
		display: grid;
		place-items: center;
		flex: 0 0 112px;
		width: 112px;
		aspect-ratio: 1;
		border: 1px solid var(--quiz-gold);
		border-radius: 50%;
		background: conic-gradient(
			var(--quiz-gold) var(--score-angle),
			rgba(214, 189, 138, 0.12) var(--score-angle)
		);
	}

	.score-ring-inner {
		display: flex;
		align-items: baseline;
		justify-content: center;
		gap: 2px;
		width: 88px;
		aspect-ratio: 1;
		border-radius: 50%;
		background: var(--quiz-panel);
	}

	.score-ring-inner strong {
		align-self: center;
		color: var(--quiz-gold);
		font-family: var(--font-display, Georgia, serif);
		font-size: 33px;
		font-weight: 400;
	}

	.score-ring-inner span {
		align-self: center;
		color: var(--quiz-muted);
		font-size: 8px;
	}

	.result-score-copy {
		min-width: 0;
	}

	.result-overline {
		color: var(--quiz-mint);
		font-size: 8px;
		letter-spacing: 1.3px;
	}

	.result-score-copy h3 {
		margin: 7px 0;
		font-family: var(--font-display, Georgia, serif);
		font-size: 26px;
		font-weight: 400;
	}

	.result-score-copy p {
		margin: 0;
		color: var(--quiz-muted);
		font-size: 10px;
		line-height: 1.7;
	}

	.result-statistics {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 8px;
		margin-top: 12px;
	}

	.stat-card {
		display: flex;
		flex-direction: column;
		gap: 7px;
		min-width: 0;
		padding: 15px;
		border: 1px solid var(--quiz-border);
		background: var(--quiz-panel);
	}

	.stat-card > span {
		color: var(--quiz-muted);
		font-size: 7px;
		letter-spacing: 0.8px;
		line-height: 1.5;
	}

	.stat-card strong {
		color: var(--quiz-text);
		font-family: var(--font-display, Georgia, serif);
		font-size: 29px;
		font-weight: 400;
	}

	.stat-card strong.stat-correct {
		color: var(--quiz-mint);
	}

	.stat-card strong.stat-wrong {
		color: var(--quiz-red);
	}

	.stat-card small {
		color: var(--quiz-muted);
		font-size: 8px;
	}

	/* EVALUASI DAN REKOMENDASI */

	.review-section,
	.recommendation-section {
		margin-top: 35px;
	}

	.result-section-heading {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		gap: 12px;
		margin-bottom: 14px;
	}

	.result-section-heading h3,
	.recommendation-section h3 {
		margin: 8px 0 0;
		font-family: var(--font-display, Georgia, serif);
		font-size: 23px;
		font-weight: 400;
	}

	.result-section-heading > span {
		color: var(--quiz-muted);
		font-size: 9px;
	}

	.review-list {
		display: flex;
		flex-direction: column;
		border-top: 1px solid var(--quiz-border);
	}

	.review-item {
		display: grid;
		grid-template-columns: 35px minmax(0, 1fr) auto;
		align-items: center;
		gap: 12px;
		padding: 13px 10px;
		border: 0;
		border-bottom: 1px solid var(--quiz-border);
		background: transparent;
		color: var(--quiz-text);
		text-align: left;
		cursor: pointer;
		transition: background 0.18s;
	}

	.review-item:hover {
		background: var(--quiz-panel);
	}

	.review-number {
		color: var(--quiz-red);
		font-family: var(--font-display, Georgia, serif);
		font-size: 18px;
	}

	.review-copy {
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.review-copy strong {
		font-size: 10px;
		font-weight: 500;
	}

	.review-copy small {
		color: var(--quiz-muted);
		font-size: 8px;
	}

	.review-arrow {
		color: var(--quiz-gold);
		font-size: 9px;
	}

	.all-correct {
		display: flex;
		align-items: center;
		gap: 14px;
		margin-top: 25px;
		padding: 18px;
		border: 1px solid rgba(168, 200, 183, 0.35);
		background: rgba(168, 200, 183, 0.07);
	}

	.all-correct > span {
		color: var(--quiz-mint);
		font-size: 24px;
	}

	.all-correct strong {
		font-family: var(--font-display, Georgia, serif);
		font-size: 17px;
		font-weight: 400;
	}

	.all-correct p {
		margin: 4px 0 0;
		color: var(--quiz-muted);
		font-size: 9px;
		line-height: 1.7;
	}

	.recommendation-section {
		padding: 20px;
		border: 1px solid var(--quiz-border);
		background: var(--quiz-panel);
	}

	.recommendation-section > p:not(.eyebrow) {
		margin: 9px 0 0;
		color: var(--quiz-muted);
		font-size: 10px;
		line-height: 1.8;
	}

	.recommendation-list {
		display: flex;
		flex-direction: column;
		gap: 0;
		margin-top: 15px;
		border-top: 1px solid var(--quiz-border);
	}

	.recommendation-item {
		display: flex;
		align-items: center;
		gap: 11px;
		padding: 12px 0;
		border-bottom: 1px solid var(--quiz-border);
	}

	.recommendation-mark {
		color: var(--quiz-gold);
	}

	.recommendation-item strong {
		font-size: 10px;
		font-weight: 500;
	}

	.result-actions {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 15px;
		margin-top: 22px;
	}

	.result-footnote {
		color: var(--quiz-muted);
		font-size: 7px;
		letter-spacing: 0.8px;
		text-align: right;
	}

	/* RESPONSIVE */

	@media (max-width: 700px) {
		.intro-content {
			grid-template-columns: minmax(0, 1fr);
		}

		.intro-aside {
			min-height: 220px;
		}

		.intro-aside-middle {
			padding-block: 12px;
		}

		.intro-aside-middle strong {
			font-size: 55px;
		}

		.quiz-workspace {
			grid-template-columns: minmax(0, 1fr);
		}

		.question-sidebar {
			padding: 12px;
		}

		.question-grid {
			grid-template-columns: repeat(10, minmax(0, 1fr));
		}

		.sidebar-legend {
			flex-direction: row;
			flex-wrap: wrap;
		}

		.quiz-header {
			align-items: flex-start;
		}

		.score-preview {
			padding-top: 5px;
		}
	}

	@media (max-width: 480px) {
		.intro-main {
			padding: 16px;
		}

		.intro-section-label {
			font-size: 7px;
		}

		.intro-stats {
			grid-template-columns: minmax(0, 1fr);
		}

		.intro-stat {
			display: grid;
			grid-template-columns: 45px minmax(0, 1fr);
			align-items: center;
			gap: 10px;
		}

		.intro-stat-number {
			font-size: 25px;
		}

		.intro-topic-list {
			grid-template-columns: minmax(0, 1fr);
		}

		.intro-instructions {
			padding: 15px;
		}

		.intro-instructions ul {
			grid-template-columns: minmax(0, 1fr);
		}

		.intro-footer {
			align-items: stretch;
			flex-direction: column;
		}

		.start-button {
			width: 100%;
		}

		.quiz-header {
			flex-direction: column;
			gap: 16px;
		}

		.score-preview {
			display: grid;
			grid-template-columns: auto auto;
			align-items: baseline;
			gap: 4px 10px;
		}

		.score-preview strong {
			grid-row: span 2;
			grid-column: 2;
			font-size: 28px;
		}

		.score-detail {
			grid-column: 1;
		}

		.question-grid {
			grid-template-columns: repeat(5, minmax(0, 1fr));
		}

		.question-content {
			padding: 17px 13px;
		}

		.question-topline {
			padding-inline: 13px;
			font-size: 7px;
		}

		.option {
			grid-template-columns: 25px minmax(0, 1fr) auto;
			gap: 8px;
			padding-inline: 8px;
		}

		.option-text {
			font-size: 10px;
		}

		.option-status {
			font-size: 6px;
		}

		.answer-feedback {
			padding: 12px;
		}

		.question-footer {
			flex-wrap: wrap;
			padding-inline: 12px;
		}

		.navigation-button,
		.finish-button {
			padding-inline: 9px;
			font-size: 8px;
		}

		.result-score-card {
			gap: 15px;
			padding: 17px;
		}

		.score-ring {
			flex-basis: 85px;
			width: 85px;
		}

		.score-ring-inner {
			width: 67px;
		}

		.score-ring-inner strong {
			font-size: 25px;
		}

		.result-score-copy h3 {
			font-size: 20px;
		}

		.result-statistics {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		.stat-card {
			padding: 12px;
		}

		.result-actions {
			align-items: flex-start;
			flex-direction: column;
		}

		.result-footnote {
			text-align: left;
		}

		.quiz-bottom-note {
			font-size: 6px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.quiz *,
		.quiz *::before,
		.quiz *::after {
			scroll-behavior: auto !important;
			transition-duration: 0.01ms !important;
		}
	}
</style>
