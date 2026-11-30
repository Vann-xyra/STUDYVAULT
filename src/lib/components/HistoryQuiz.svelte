
<script lang="ts">
	import {
		sejarahQuiz,
		type SejarahQuizQuestion
	} from '#lib/data/sejarahQuiz.ts';

	type TopicKey =
		| 'colonialism'
		| 'national-movement'
		| 'japanese-occupation';

	type AnswerKey = SejarahQuizQuestion['options'][number]['key'];

	type Props = {
		language?: 'id' | 'en';
	};

	let { language = 'id' }: Props = $props();

	const isEnglish = $derived(language === 'en');

	let started = $state(false);
	let currentIndex = $state(0);
	let answers = $state<Record<number, AnswerKey>>({});
	let finished = $state(false);

	const topicOrder: TopicKey[] = [
		'colonialism',
		'national-movement',
		'japanese-occupation'
	];

	const topicLabels: Record<TopicKey, { id: string; en: string }> = {
		colonialism: {
			id: 'Kolonialisme & Imperialisme',
			en: 'Colonialism & Imperialism'
		},
		'national-movement': {
			id: 'Pergerakan Nasional',
			en: 'National Movement'
		},
		'japanese-occupation': {
			id: 'Pendudukan Jepang',
			en: 'Japanese Occupation'
		}
	};

	const totalQuestions = $derived(sejarahQuiz.length);
	const maximumScore = 100;
	const pointsPerQuestion = $derived(
		totalQuestions > 0 ? maximumScore / totalQuestions : 0
	);

	const topicCounts = $derived(
		topicOrder.map((topic) => ({
			key: topic,
			label: topicLabels[topic][isEnglish ? 'en' : 'id'],
			total: sejarahQuiz.filter((question) => question.topic === topic).length
		}))
	);

	const currentQuestion = $derived(sejarahQuiz[currentIndex]);
	const currentAnswer = $derived(
		currentQuestion ? answers[currentQuestion.id] : undefined
	);

	const answeredCount = $derived(
		sejarahQuiz.filter((question) => answers[question.id] !== undefined)
			.length
	);

	const correctCount = $derived(
		sejarahQuiz.filter(
			(question) => answers[question.id] === question.correctAnswer
		).length
	);

	const wrongCount = $derived(answeredCount - correctCount);
	const blankCount = $derived(totalQuestions - answeredCount);

	const score = $derived(
		Math.round(correctCount * pointsPerQuestion * 10) / 10
	);

	const percentage = $derived(
		totalQuestions > 0
			? Math.round((correctCount / totalQuestions) * 100)
			: 0
	);

	const incorrectQuestions = $derived(
		sejarahQuiz.filter(
			(question) =>
				answers[question.id] !== undefined &&
				answers[question.id] !== question.correctAnswer
		)
	);

	const unansweredQuestions = $derived(
		sejarahQuiz.filter((question) => answers[question.id] === undefined)
	);

	const reviewQuestions = $derived([
		...incorrectQuestions,
		...unansweredQuestions
	].sort(
		(a, b) =>
			sejarahQuiz.findIndex((question) => question.id === a.id) -
			sejarahQuiz.findIndex((question) => question.id === b.id)
	));

	const recommendedTopics = $derived(
		[
			...new Set(
				incorrectQuestions.map((question) => question.topic as TopicKey)
			)
		]
	);

	const progress = $derived(
		totalQuestions > 0 ? (answeredCount / totalQuestions) * 100 : 0
	);

	const topicResults = $derived(
		topicOrder.map((topic) => {
			const questions = sejarahQuiz.filter(
				(question) => question.topic === topic
			);

			const answered = questions.filter(
				(question) => answers[question.id] !== undefined
			).length;

			const correct = questions.filter(
				(question) => answers[question.id] === question.correctAnswer
			).length;

			return {
				key: topic,
				label: topicLabels[topic][isEnglish ? 'en' : 'id'],
				total: questions.length,
				answered,
				correct,
				wrong: answered - correct,
				unanswered: questions.length - answered
			};
		})
	);

	function startQuiz() {
		started = true;
	}

	function selectAnswer(key: AnswerKey) {
		if (!currentQuestion || currentAnswer !== undefined || finished) return;
		answers[currentQuestion.id] = key;
	}

	function goToQuestion(index: number) {
		if (index < 0 || index >= totalQuestions) return;
		currentIndex = index;
	}

	function finishQuiz() {
		if (answeredCount === 0) return;
		finished = true;
	}

	function reviewQuestion(id: number) {
		const index = sejarahQuiz.findIndex((question) => question.id === id);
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

	function topicLabel(topic: string) {
		return topicLabels[topic as TopicKey]?.[isEnglish ? 'en' : 'id'] ?? topic;
	}
</script>

<section class="quiz">
	{#if !started}
		<section class="intro-view">
			<header class="intro-header">
				<p class="eyebrow">STUDYVAULT / SEJARAH</p>
				<h2>
					{isEnglish ? 'Test your understanding' : 'Uji pemahaman'}
					<span>.</span>
				</h2>
				<p class="intro-description">
					{isEnglish
						? 'Measure your understanding through questions covering History. Work carefully and study each explanation to strengthen your knowledge.'
						: 'Ukur pemahamanmu melalui latihan soal yang mencakup materi Sejarah. Kerjakan dengan teliti dan pelajari setiap pembahasan untuk memperkuat pemahaman.'}
				</p>
			</header>

			<div class="intro-content">
				<div class="intro-main">
					<div class="intro-section-label">
						<span>{isEnglish ? 'BEFORE YOU BEGIN' : 'SEBELUM MEMULAI'}</span>
						<span>{isEnglish ? 'PRACTICE INFORMATION' : 'INFORMASI LATIHAN'}</span>
					</div>

					<h3>{isEnglish ? 'Prepare yourself.' : 'Persiapkan dirimu.'}</h3>
					<p class="intro-supporting">
						{isEnglish
							? 'Here is an overview of the practice session.'
							: 'Berikut gambaran latihan yang akan kamu kerjakan.'}
					</p>

					<div class="intro-stats">
						<div class="intro-stat">
							<span class="intro-stat-number">
								{totalQuestions.toString().padStart(2, '0')}
							</span>
							<div>
								<strong>{isEnglish ? 'Total questions' : 'Jumlah soal'}</strong>
								<small>
									{isEnglish
										? 'All practice questions'
										: 'Seluruh soal latihan'}
								</small>
							</div>
						</div>

						<div class="intro-stat">
							<span class="intro-stat-number">05</span>
							<div>
								<strong>{isEnglish ? 'Answer choices' : 'Pilihan jawaban'}</strong>
								<small>
									{isEnglish
										? 'Options A through E'
										: 'Pilihan A sampai E'}
								</small>
							</div>
						</div>

						<div class="intro-stat">
							<span class="intro-stat-number">
								{pointsPerQuestion.toLocaleString(isEnglish ? 'en-US' : 'id-ID', {
									maximumFractionDigits: 2
								})}
							</span>
							<div>
								<strong>
									{isEnglish ? 'Points per correct answer' : 'Poin per jawaban'}
								</strong>
								<small>
									{isEnglish
										? 'For each correct answer'
										: 'Untuk setiap jawaban benar'}
								</small>
							</div>
						</div>
					</div>

					<div class="intro-topics">
						<p class="intro-topic-label">
							{isEnglish ? 'TOPIC COVERAGE' : 'CAKUPAN MATERI'}
						</p>

						<div class="intro-topic-list">
							{#each topicCounts as topic, index (topic.key)}
								<div class="intro-topic-item">
									<span class="intro-topic-number">
										{String(index + 1).padStart(2, '0')}
									</span>

									<span class="intro-topic-name">
										{topic.label}
									</span>

									<strong>
										{topic.total} {isEnglish ? 'questions' : 'soal'}
									</strong>
								</div>
							{/each}
						</div>
					</div>
				</div>

				<aside class="intro-aside">
					<div class="intro-aside-top">
						<span class="aside-overline">HISTORY</span>
						<span class="aside-symbol">◷</span>
					</div>

					<div class="intro-aside-middle">
						<p>{isEnglish ? 'INDEPENDENT PRACTICE' : 'LATIHAN MANDIRI'}</p>
						<strong>{totalQuestions}<span>.</span></strong>
						<span>{isEnglish ? 'QUESTIONS' : 'PERTANYAAN'}</span>
					</div>

					<div class="intro-aside-bottom">
						<div>
							<span>{isEnglish ? 'MAXIMUM SCORE' : 'NILAI MAKSIMAL'}</span>
							<strong>100 {isEnglish ? 'POINTS' : 'POIN'}</strong>
						</div>
						<div>
							<span>{isEnglish ? 'SCORING SYSTEM' : 'SISTEM PENILAIAN'}</span>
							<strong>
								{pointsPerQuestion.toLocaleString(isEnglish ? 'en-US' : 'id-ID', {
									maximumFractionDigits: 2
								})}
								{isEnglish ? ' POINTS / ANSWER' : ' POIN / JAWABAN BENAR'}
							</strong>
						</div>
					</div>
				</aside>
			</div>

			<div class="intro-instructions">
				<div class="instruction-heading">
					<span class="instruction-icon">i</span>
					<strong>
						{isEnglish ? 'Things to keep in mind' : 'Hal yang perlu diperhatikan'}
					</strong>
				</div>

				<ul>
					<li>
						{isEnglish
							? 'Choose the most appropriate answer for each question.'
							: 'Pilih satu jawaban yang paling tepat untuk setiap soal.'}
					</li>
					<li>
						{isEnglish
							? 'Explanations for each answer choice will appear after you answer.'
							: 'Pembahasan setiap pilihan jawaban akan muncul setelah kamu memilih jawaban.'}
					</li>
					<li>
						{isEnglish
							? 'You can move between questions using the navigation provided.'
							: 'Kamu dapat berpindah antarsoal melalui navigasi yang disediakan.'}
					</li>
					<li>
						{isEnglish
							? 'Unanswered questions will not receive any points.'
							: 'Soal yang belum dijawab tidak akan mendapatkan poin.'}
					</li>
				</ul>
			</div>

			<div class="intro-footer">
				<div class="intro-footer-note">
					<span>STUDYVAULT / HISTORY</span>
					<small>
						{isEnglish
							? 'Make sure you are ready before starting.'
							: 'Pastikan kamu siap sebelum memulai latihan.'}
					</small>
				</div>

				<button class="start-button" onclick={startQuiz}>
					{isEnglish ? 'Start practice' : 'Mulai mengerjakan'}
					<span aria-hidden="true">↗</span>
				</button>
			</div>
		</section>
	{:else if !finished}
		<header class="quiz-header">
			<div>
				<p class="eyebrow">
					{isEnglish ? 'HISTORY / INDEPENDENT PRACTICE' : 'SEJARAH / LATIHAN MANDIRI'}
				</p>
				<h2>
					{isEnglish ? 'Test your understanding' : 'Uji pemahaman'}
					<span>.</span>
				</h2>
				<p class="intro">
					{isEnglish
						? 'Answer each question carefully. The explanation for every answer choice will appear after you respond.'
						: 'Selesaikan setiap soal dengan teliti. Pembahasan setiap pilihan jawaban akan muncul setelah kamu memilih jawaban.'}
				</p>
			</div>

			<div class="score-preview">
				<span class="score-caption">
					{isEnglish ? 'MAXIMUM SCORE' : 'NILAI MAKSIMAL'}
				</span>
				<strong>100</strong>
				<span class="score-detail">
					{totalQuestions} {isEnglish ? 'questions' : 'soal'} ·
					{pointsPerQuestion.toLocaleString(isEnglish ? 'en-US' : 'id-ID', {
						maximumFractionDigits: 2
					})}
					{isEnglish ? ' points per question' : ' poin per soal'}
				</span>
			</div>
		</header>

		<div class="progress-area">
			<div class="progress-labels">
				<span>{isEnglish ? 'ANSWERING PROGRESS' : 'PROGRES PENGERJAAN'}</span>
				<strong>
					{answeredCount} / {totalQuestions}
					{isEnglish ? ' answered' : ' terjawab'}
				</strong>
			</div>

			<div
				class="progress-track"
				role="progressbar"
				aria-label={isEnglish ? 'Answering progress' : 'Progres pengerjaan'}
				aria-valuemin={0}
				aria-valuemax={totalQuestions}
				aria-valuenow={answeredCount}
			>
				<div class="progress-fill" style={`width: ${progress}%`}></div>
			</div>
		</div>

		<div class="quiz-workspace">
			<aside class="question-sidebar">
				<div class="sidebar-heading">
					<span>{isEnglish ? 'QUESTION MAP' : 'NAVIGASI SOAL'}</span>
					<span>01—{String(totalQuestions).padStart(2, '0')}</span>
				</div>

				<div class="question-grid">
					{#each sejarahQuiz as question, index (question.id)}
						<button
							class:active={currentIndex === index}
							class:answered={answers[question.id] !== undefined}
							class:correct={answers[question.id] === question.correctAnswer}
							class:wrong={
								answers[question.id] !== undefined &&
								answers[question.id] !== question.correctAnswer
							}
							class="question-number"
							aria-label={`${isEnglish ? 'Question' : 'Soal'} ${index + 1}${answers[question.id] !== undefined ? isEnglish ? ', answered' : ', sudah dijawab' : isEnglish ? ', unanswered' : ', belum dijawab'}`}
							aria-current={currentIndex === index ? 'step' : undefined}
							onclick={() => goToQuestion(index)}
						>
							{String(index + 1).padStart(2, '0')}
						</button>
					{/each}
				</div>

				<div class="sidebar-legend">
					<span>
						<i class="legend-dot done"></i>
						{isEnglish ? 'Answered' : 'Terjawab'}
					</span>
					<span>
						<i class="legend-dot pending"></i>
						{isEnglish ? 'Unanswered' : 'Belum dijawab'}
					</span>
				</div>
			</aside>

			<div class="question-panel">
				<div class="question-topline">
					<span>{topicLabel(currentQuestion.topic).toUpperCase()}</span>
					<span>
						{isEnglish ? 'QUESTION' : 'SOAL'}
						{String(currentIndex + 1).padStart(2, '0')}
					</span>
				</div>

				<div class="question-content">
					<div class="question-heading">
						<span class="question-index">
							{String(currentIndex + 1).padStart(2, '0')}
						</span>
						<div>
							<p class="question-label">
								{isEnglish ? 'QUESTION' : 'PERTANYAAN'}
							</p>
							<h3>{currentQuestion.question}</h3>
						</div>
					</div>

					<div class="options-list" aria-label={isEnglish ? 'Answer choices' : 'Pilihan jawaban'}>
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
								<span class="option-text">{option.text}</span>

								{#if currentAnswer !== undefined && option.key === currentQuestion.correctAnswer}
									<span class="option-status">
										{isEnglish ? 'CORRECT' : 'BENAR'}
									</span>
								{:else if currentAnswer === option.key}
									<span class="option-status">
										{isEnglish ? 'YOUR ANSWER' : 'PILIHANMU'}
									</span>
								{:else}
									<span class="option-arrow" aria-hidden="true">↗</span>
								{/if}
							</button>
						{/each}
					</div>

					{#if currentAnswer !== undefined}
						<div
							class:feedback-correct={currentAnswer === currentQuestion.correctAnswer}
							class:feedback-wrong={currentAnswer !== currentQuestion.correctAnswer}
							class="answer-feedback"
							aria-live="polite"
						>
							<div class="feedback-heading">
								<span class="feedback-symbol">
									{currentAnswer === currentQuestion.correctAnswer ? '✓' : '×'}
								</span>

								<div>
									<strong>
										{currentAnswer === currentQuestion.correctAnswer
											? isEnglish
												? 'Correct answer.'
												: 'Jawabanmu tepat.'
											: isEnglish
												? 'Not quite right.'
												: 'Belum tepat.'}
									</strong>
									<p>
										{currentAnswer === currentQuestion.correctAnswer
											? isEnglish
												? 'Well done. You answered this question correctly.'
												: 'Bagus, kamu berhasil menjawab soal ini.'
											: isEnglish
												? `The correct answer is ${currentQuestion.correctAnswer}. Review the explanations below.`
												: `Jawaban yang benar adalah ${currentQuestion.correctAnswer}. Pelajari kembali pembahasannya.`}
									</p>
								</div>
							</div>

							<div class="explanation-block">
								<p class="explanation-label">
									{isEnglish ? 'EXPLANATION FOR EACH CHOICE' : 'PEMBAHASAN SETIAP PILIHAN'}
								</p>

								{#each currentQuestion.options as option (option.key)}
									<div class="option-explanation">
										<strong
											class:explanation-right={option.key === currentQuestion.correctAnswer}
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
						{isEnglish ? 'Previous' : 'Sebelumnya'}
					</button>

					<span class="footer-progress">
						{currentIndex + 1} / {totalQuestions}
					</span>

					{#if currentIndex < totalQuestions - 1}
						<button
							class="navigation-button next"
							onclick={() => goToQuestion(currentIndex + 1)}
						>
							{isEnglish ? 'Next' : 'Selanjutnya'}
							<span aria-hidden="true">→</span>
						</button>
					{:else}
						<button
							class="finish-button"
							disabled={answeredCount === 0}
							onclick={finishQuiz}
						>
							{isEnglish ? 'View results' : 'Lihat hasil'}
							<span aria-hidden="true">↗</span>
						</button>
					{/if}
				</footer>
			</div>
		</div>

		<div class="quiz-bottom-note">
			<span>STUDYVAULT / HISTORY</span>
			<span>{isEnglish ? 'WORK CAREFULLY' : 'KERJAKAN DENGAN TELITI'}</span>
		</div>
	{:else}
		<section class="result-view">
			<header class="result-header">
				<p class="eyebrow">STUDYVAULT / {isEnglish ? 'PRACTICE RESULTS' : 'HASIL LATIHAN'}</p>
				<h2>
					{isEnglish ? 'Your learning results' : 'Hasil belajarmu'}
					<span>.</span>
				</h2>
				<p>
					{isEnglish
						? 'Every answer is an opportunity to understand the past more deeply.'
						: 'Setiap jawaban adalah kesempatan untuk memahami sejarah lebih mendalam.'}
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
					<span class="result-overline">
						{isEnglish ? 'FINAL SCORE' : 'NILAI AKHIR'}
					</span>
					<h3>
						{#if score >= 90}
							{isEnglish ? 'Excellent.' : 'Sangat baik.'}
						{:else if score >= 80}
							{isEnglish ? 'Very good.' : 'Bagus sekali.'}
						{:else if score >= 70}
							{isEnglish ? 'Keep improving.' : 'Terus berkembang.'}
						{:else if score >= 60}
							{isEnglish ? 'Keep going.' : 'Tetap semangat.'}
						{:else}
							{isEnglish ? 'Time to review.' : 'Saatnya mengulang materi.'}
						{/if}
					</h3>
					<p>
						{isEnglish
							? `You answered ${correctCount} out of ${totalQuestions} questions correctly.`
							: `Kamu menjawab benar ${correctCount} dari ${totalQuestions} soal.`}
					</p>
				</div>
			</div>

			<div class="result-statistics">
				<div class="stat-card">
					<span>{isEnglish ? 'CORRECT ANSWERS' : 'JAWABAN BENAR'}</span>
					<strong class="stat-correct">{correctCount}</strong>
					<small>
						× {pointsPerQuestion.toLocaleString(isEnglish ? 'en-US' : 'id-ID', {
							maximumFractionDigits: 2
						})} {isEnglish ? 'points' : 'poin'}
					</small>
				</div>

				<div class="stat-card">
					<span>{isEnglish ? 'WRONG ANSWERS' : 'JAWABAN SALAH'}</span>
					<strong class="stat-wrong">{wrongCount}</strong>
					<small>{isEnglish ? 'Needs review' : 'Perlu dipelajari'}</small>
				</div>

				<div class="stat-card">
					<span>{isEnglish ? 'UNANSWERED' : 'TIDAK DIJAWAB'}</span>
					<strong>{blankCount}</strong>
					<small>{isEnglish ? 'No points awarded' : 'Tidak mendapat poin'}</small>
				</div>

				<div class="stat-card">
					<span>{isEnglish ? 'ACCURACY' : 'PERSENTASE'}</span>
					<strong>{percentage}%</strong>
					<small>{isEnglish ? 'Correct answer rate' : 'Akurasi jawaban'}</small>
				</div>
			</div>

			<section class="review-section">
				<div class="result-section-heading">
					<div>
						<p class="eyebrow">
							{isEnglish ? 'ANSWER REVIEW' : 'EVALUASI JAWABAN'}
						</p>
						<h3>
							{isEnglish ? 'Questions to review' : 'Soal yang perlu ditinjau'}
						</h3>
					</div>
					<span>
						{reviewQuestions.length}
						{isEnglish ? ' questions' : ' soal'}
					</span>
				</div>

				{#if reviewQuestions.length > 0}
					<div class="review-list">
						{#each reviewQuestions as question, index (question.id)}
							<button
								class="review-item"
								onclick={() => reviewQuestion(question.id)}
							>
								<span class="review-number">
									{String(index + 1).padStart(2, '0')}
								</span>
								<span class="review-copy">
									<strong>
										{isEnglish ? 'Question' : 'Soal'} {question.id}
									</strong>
									<small>{topicLabel(question.topic)}</small>
								</span>
								<span class="review-arrow">
									{answers[question.id] === undefined
										? isEnglish
											? 'Unanswered ↗'
											: 'Belum dijawab ↗'
										: isEnglish
											? 'Review ↗'
											: 'Tinjau ↗'}
								</span>
							</button>
						{/each}
					</div>
				{:else}
					<div class="all-correct">
						<span>✦</span>
						<div>
							<strong>
								{isEnglish ? 'Every answer is correct.' : 'Semua jawaban benar.'}
							</strong>
							<p>
								{isEnglish
									? 'You completed every question accurately.'
									: 'Kamu berhasil menyelesaikan seluruh soal dengan tepat.'}
							</p>
						</div>
					</div>
				{/if}
			</section>

			<section class="recommendation-section">
				<p class="eyebrow">
					{isEnglish ? 'NEXT STEPS' : 'LANGKAH BERIKUTNYA'}
				</p>
				<h3>{isEnglish ? 'Study recommendations' : 'Rekomendasi belajar'}</h3>

				{#if recommendedTopics.length > 0}
					<p>
						{isEnglish
							? 'Review these topics to strengthen your understanding and avoid similar mistakes.'
							: 'Ulangi materi berikut untuk memperkuat pemahaman dan mengurangi kesalahan serupa.'}
					</p>

					<div class="recommendation-list">
						{#each recommendedTopics as topic (topic)}
							<div class="recommendation-item">
								<span class="recommendation-mark">↗</span>
								<strong>{topicLabels[topic][isEnglish ? 'en' : 'id']}</strong>
							</div>
						{/each}
					</div>
				{:else if blankCount > 0}
					<p>
						{isEnglish
							? 'Review unanswered questions and study the related topics before trying again.'
							: 'Tinjau kembali soal yang belum dijawab, lalu pelajari materi yang berkaitan sebelum mencoba lagi.'}
					</p>
				{:else}
					<p>
						{isEnglish
							? 'Maintain your understanding by reviewing the topics and trying the next practice session.'
							: 'Pertahankan pemahamanmu dengan mengulang materi dan mencoba latihan berikutnya.'}
					</p>
				{/if}

				<div class="topic-result-list">
					{#each topicResults as topic (topic.key)}
						<div class="topic-result-item">
							<div class="topic-result-heading">
								<strong>{topic.label}</strong>
								<span>{topic.correct}/{topic.total}</span>
							</div>
							<div class="topic-result-track">
								<div
									class="topic-result-fill"
									style={`width: ${topic.total > 0 ? (topic.correct / topic.total) * 100 : 0}%`}
								></div>
							</div>
							<small>
								{topic.correct} {isEnglish ? 'correct' : 'benar'} ·
								{topic.wrong} {isEnglish ? 'wrong' : 'salah'} ·
								{topic.unanswered} {isEnglish ? 'unanswered' : 'belum dijawab'}
							</small>
						</div>
					{/each}
				</div>
			</section>

			<div class="result-actions">
				<button class="retry-button" onclick={resetQuiz}>
					{isEnglish ? 'Retry practice' : 'Ulangi latihan'}
					<span aria-hidden="true">↻</span>
				</button>
				<span class="result-footnote">
					{totalQuestions} {isEnglish ? 'QUESTIONS' : 'SOAL'} ·
					100 {isEnglish ? 'POINTS MAXIMUM' : 'POIN MAKSIMAL'}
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

	/* INTRO / PENGANTAR LATIHAN */

	.intro-view {
		width: 100%;
	}

	.intro-header {
		padding-bottom: 25px;
		border-bottom: 1px solid var(--quiz-border);
	}

	.intro-header h2 {
		margin: 12px 0 8px;
		font-family: var(--font-display, Georgia, serif);
		font-size: clamp(30px, 4vw, 42px);
		font-weight: 400;
		letter-spacing: -1px;
		line-height: 1.2;
	}

	.intro-header h2 span {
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

	/* HALAMAN PENGERJAAN */

	.quiz-header {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		gap: 25px;
		padding-bottom: 25px;
		border-bottom: 1px solid var(--quiz-border);
	}

	.quiz-header h2,
	.result-header h2 {
		margin: 12px 0 8px;
		font-family: var(--font-display, Georgia, serif);
		font-size: clamp(30px, 4vw, 42px);
		font-weight: 400;
		letter-spacing: -1px;
		line-height: 1.2;
	}

	.quiz-header h2 span,
	.result-header h2 span {
		color: var(--quiz-gold);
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
		line-height: 1.55;
		overflow-wrap: anywhere;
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

	.explanation-block {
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
	}

	.option-explanation strong.explanation-right {
		color: var(--quiz-mint);
	}

	.option-explanation strong.explanation-selected {
		color: var(--quiz-red);
	}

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

	.topic-result-list {
		display: flex;
		flex-direction: column;
		gap: 16px;
		margin-top: 18px;
		padding-top: 16px;
		border-top: 1px solid var(--quiz-border);
	}

	.topic-result-item {
		display: flex;
		flex-direction: column;
		gap: 7px;
	}

	.topic-result-heading {
		display: flex;
		justify-content: space-between;
		gap: 12px;
	}

	.topic-result-heading strong {
		color: var(--quiz-text);
		font-size: 10px;
		font-weight: 500;
	}

	.topic-result-heading span,
	.topic-result-item small {
		color: var(--quiz-muted);
		font-size: 8px;
	}

	.topic-result-track {
		height: 3px;
		overflow: hidden;
		background: rgba(168, 200, 183, 0.13);
	}

	.topic-result-fill {
		height: 100%;
		background: var(--quiz-mint);
		transition: width 0.3s ease;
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
