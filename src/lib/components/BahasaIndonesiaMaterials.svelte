
<script lang="ts">
	import {
		bahasaIndonesiaMaterials,
		type BahasaIndonesiaLesson
	} from '../data/bahasaIndonesia';

	type Props = {
		topicKey: string;
		language?: 'id' | 'en';
	};

	let { topicKey, language = 'id' }: Props = $props();

	const topic = $derived(
		bahasaIndonesiaMaterials.find((item) => item.key === topicKey)
	);

	const labels = $derived(
		language === 'en'
			? {
					section: 'LEARNING MATERIAL',
					lesson: 'LESSON',
					concept: 'KEY CONCEPTS',
					example: 'PRACTICE EXAMPLE',
					question: 'Question',
					solution: 'Discussion',
					answer: 'Final answer',
					unavailable: 'Material is not available.',
					unavailableDescription:
						'The selected topic does not have learning material yet.'
				}
			: {
					section: 'MATERI PEMBELAJARAN',
					lesson: 'PELAJARAN',
					concept: 'KONSEP PENTING',
					example: 'CONTOH LATIHAN',
					question: 'Pertanyaan',
					solution: 'Pembahasan',
					answer: 'Jawaban akhir',
					unavailable: 'Materi belum tersedia.',
					unavailableDescription:
						'Topik yang dipilih belum memiliki materi pembelajaran.'
				}
	);

	function lessonNumber(index: number) {
		return String(index + 1).padStart(2, '0');
	}
</script>

{#if topic}
	<section class="materials" aria-label={labels.section}>
		<header class="materials-header">
			<div class="header-copy">
				<span class="eyebrow">
					<span class="eyebrow-dot"></span>
					{labels.section}
				</span>

				<h2>Pelajari <span>Konsepnya.</span></h2>

				<p>
					Pahami materi secara bertahap melalui penjelasan, konsep
					penting, dan contoh penerapan.
				</p>
			</div>

			<div class="lesson-count" aria-label={`${topic.lessons.length} pelajaran`}>
				<strong>{String(topic.lessons.length).padStart(2, '0')}</strong>
				<span>LESSONS</span>
			</div>
		</header>

		<div class="lesson-list">
			{#each topic.lessons as lesson: BahasaIndonesiaLesson, index}
				<article class="lesson-card" id={`lesson-${topicKey}-${index + 1}`}>
					<div class="lesson-heading">
						<div class="lesson-index">
							<span>{lessonNumber(index)}</span>
						</div>

						<div class="lesson-title-group">
							<span class="lesson-label">
								{labels.lesson} {lessonNumber(index)}
							</span>
							<h3>{lesson.title}</h3>
						</div>
					</div>

					<div class="lesson-content">
						<div class="explanation">
							{#each lesson.explanation as paragraph}
								<p>{paragraph}</p>
							{/each}
						</div>

						{#if lesson.formulas && lesson.formulas.length > 0}
							<div class="concept-panel">
								<div class="panel-heading">
									<span class="panel-symbol">✳</span>
									<span>{labels.concept}</span>
								</div>

								<ul>
									{#each lesson.formulas as formula}
										<li>
											<span class="concept-marker"></span>
											<span>{formula}</span>
										</li>
									{/each}
								</ul>
							</div>
						{/if}

						{#if lesson.example}
							<div class="example-panel">
								<div class="example-heading">
									<div class="example-icon">?</div>
									<div>
										<span class="example-label">{labels.example}</span>
										<h4>{labels.question}</h4>
									</div>
								</div>

								<p class="question-text">
									{lesson.example.question}
								</p>

								<div class="solution">
									<span class="solution-label">{labels.solution}</span>

									<ol>
										{#each lesson.example.steps as step}
											<li>{step}</li>
										{/each}
									</ol>
								</div>

								<div class="answer">
									<span>{labels.answer}</span>
									<p>{lesson.example.answer}</p>
								</div>
							</div>
						{/if}
					</div>
				</article>
			{/each}
		</div>
	</section>
{:else}
	<div class="empty-state">
		<div class="empty-symbol">∅</div>
		<h3>{labels.unavailable}</h3>
		<p>{labels.unavailableDescription}</p>
	</div>
{/if}

<style>
	.materials {
		--ink: var(--color-text, #e9e5dc);
		--muted: var(--color-muted, #a6a49e);
		--gold: #d6bd8a;
		--mint: #a8c8b7;
		--surface: var(--color-surface, rgba(255, 255, 255, 0.035));
		--line: var(--color-border, rgba(214, 189, 138, 0.15));

		width: 100%;
		color: var(--ink);
		animation: reveal 0.5s ease both;
	}

	.materials-header {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		gap: 24px;
		padding: 8px 0 34px;
		border-bottom: 1px solid var(--line);
	}

	.header-copy {
		max-width: 620px;
	}

	.eyebrow,
	.lesson-label,
	.panel-heading,
	.example-label,
	.solution-label,
	.answer > span {
		font-family: 'DM Sans', sans-serif;
		font-size: 0.68rem;
		font-weight: 700;
		letter-spacing: 0.13em;
	}

	.eyebrow {
		display: inline-flex;
		align-items: center;
		gap: 9px;
		color: var(--gold);
	}

	.eyebrow-dot {
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background: var(--gold);
		box-shadow: 0 0 12px rgba(214, 189, 138, 0.45);
	}

	.materials-header h2 {
		margin: 15px 0 9px;
		font-family: 'Playfair Display', Georgia, serif;
		font-size: clamp(2rem, 4vw, 3rem);
		font-weight: 500;
		letter-spacing: -0.045em;
		line-height: 1.15;
	}

	.materials-header h2 span {
		color: var(--gold);
		font-style: italic;
	}

	.materials-header p {
		max-width: 490px;
		margin: 0;
		color: var(--muted);
		font-size: 0.91rem;
		line-height: 1.8;
	}

	.lesson-count {
		display: flex;
		flex: 0 0 auto;
		flex-direction: column;
		align-items: flex-end;
		gap: 4px;
		padding-bottom: 5px;
	}

	.lesson-count strong {
		color: var(--gold);
		font-family: 'Playfair Display', Georgia, serif;
		font-size: 2.5rem;
		font-weight: 500;
		line-height: 1;
	}

	.lesson-count span {
		color: var(--muted);
		font-size: 0.58rem;
		font-weight: 700;
		letter-spacing: 0.16em;
	}

	.lesson-list {
		display: flex;
		flex-direction: column;
		gap: 18px;
		padding-top: 24px;
	}

	.lesson-card {
		overflow: hidden;
		border: 1px solid var(--line);
		border-radius: 15px;
		background: var(--surface);
		transition:
			border-color 0.25s ease,
			transform 0.25s ease;
	}

	.lesson-card:hover {
		border-color: rgba(214, 189, 138, 0.34);
		transform: translateY(-2px);
	}

	.lesson-heading {
		display: flex;
		align-items: center;
		gap: 17px;
		padding: 22px 25px;
		border-bottom: 1px solid var(--line);
		background: rgba(214, 189, 138, 0.025);
	}

	.lesson-index {
		display: grid;
		width: 43px;
		height: 43px;
		flex: 0 0 auto;
		place-items: center;
		border: 1px solid rgba(214, 189, 138, 0.3);
		border-radius: 11px;
		background: rgba(214, 189, 138, 0.07);
	}

	.lesson-index span {
		color: var(--gold);
		font-family: 'Playfair Display', Georgia, serif;
		font-size: 1.15rem;
	}

	.lesson-title-group {
		min-width: 0;
	}

	.lesson-label {
		display: block;
		margin-bottom: 5px;
		color: var(--mint);
		font-size: 0.58rem;
	}

	.lesson-title-group h3 {
		margin: 0;
		font-family: 'Playfair Display', Georgia, serif;
		font-size: clamp(1.1rem, 2vw, 1.38rem);
		font-weight: 500;
		line-height: 1.35;
	}

	.lesson-content {
		padding: 24px 25px 26px;
	}

	.explanation {
		display: flex;
		flex-direction: column;
		gap: 13px;
	}

	.explanation p,
	.question-text,
	.answer p {
		margin: 0;
		color: var(--muted);
		font-size: 0.9rem;
		line-height: 1.9;
		overflow-wrap: anywhere;
	}

	.concept-panel {
		margin-top: 23px;
		padding: 19px 20px;
		border: 1px solid rgba(168, 200, 183, 0.2);
		border-radius: 12px;
		background: rgba(168, 200, 183, 0.045);
	}

	.panel-heading {
		display: flex;
		align-items: center;
		gap: 9px;
		margin-bottom: 15px;
		color: var(--mint);
		font-size: 0.62rem;
	}

	.panel-symbol {
		font-size: 1rem;
	}

	.concept-panel ul {
		display: flex;
		flex-direction: column;
		gap: 10px;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.concept-panel li {
		display: flex;
		align-items: flex-start;
		gap: 11px;
		color: var(--ink);
		font-size: 0.85rem;
		line-height: 1.7;
		overflow-wrap: anywhere;
	}

	.concept-marker {
		width: 6px;
		height: 6px;
		flex: 0 0 auto;
		margin-top: 8px;
		border-radius: 50%;
		background: var(--mint);
	}

	.example-panel {
		margin-top: 23px;
		overflow: hidden;
		border: 1px solid rgba(214, 189, 138, 0.22);
		border-radius: 12px;
		background: rgba(214, 189, 138, 0.035);
	}

	.example-heading {
		display: flex;
		align-items: center;
		gap: 12px;
		padding: 17px 19px;
		border-bottom: 1px solid rgba(214, 189, 138, 0.15);
	}

	.example-icon {
		display: grid;
		width: 34px;
		height: 34px;
		flex: 0 0 auto;
		place-items: center;
		border-radius: 50%;
		background: rgba(214, 189, 138, 0.13);
		color: var(--gold);
		font-family: 'Playfair Display', Georgia, serif;
		font-size: 1.2rem;
	}

	.example-label {
		display: block;
		margin-bottom: 3px;
		color: var(--gold);
		font-size: 0.56rem;
	}

	.example-heading h4 {
		margin: 0;
		color: var(--ink);
		font-size: 0.88rem;
		font-weight: 600;
	}

	.question-text {
		padding: 18px 20px;
		color: var(--ink);
	}

	.solution {
		padding: 0 20px 19px;
	}

	.solution-label {
		display: block;
		margin-bottom: 11px;
		color: var(--mint);
		font-size: 0.6rem;
	}

	.solution ol {
		display: flex;
		flex-direction: column;
		gap: 9px;
		margin: 0;
		padding-left: 21px;
		color: var(--muted);
		font-size: 0.85rem;
		line-height: 1.75;
	}

	.solution li {
		padding-left: 4px;
		overflow-wrap: anywhere;
	}

	.solution li::marker {
		color: var(--gold);
		font-weight: 700;
	}

	.answer {
		padding: 17px 20px 19px;
		border-top: 1px solid rgba(168, 200, 183, 0.2);
		background: rgba(168, 200, 183, 0.055);
	}

	.answer > span {
		display: block;
		margin-bottom: 7px;
		color: var(--mint);
		font-size: 0.6rem;
	}

	.answer p {
		color: var(--ink);
		font-weight: 500;
	}

	.empty-state {
		padding: 55px 24px;
		border: 1px dashed rgba(214, 189, 138, 0.25);
		border-radius: 15px;
		text-align: center;
	}

	.empty-symbol {
		margin-bottom: 14px;
		color: var(--gold);
		font-family: 'Playfair Display', Georgia, serif;
		font-size: 2.5rem;
	}

	.empty-state h3 {
		margin: 0 0 8px;
		font-family: 'Playfair Display', Georgia, serif;
		font-size: 1.4rem;
		font-weight: 500;
	}

	.empty-state p {
		margin: 0;
		color: var(--muted);
		font-size: 0.87rem;
		line-height: 1.7;
	}

	@keyframes reveal {
		from {
			opacity: 0;
			transform: translateY(8px);
		}

		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	@media (max-width: 600px) {
		.materials-header {
			align-items: flex-start;
			gap: 12px;
		}

		.materials-header h2 {
			font-size: 2rem;
		}

		.materials-header p {
			font-size: 0.83rem;
		}

		.lesson-count strong {
			font-size: 1.9rem;
		}

		.lesson-count span {
			font-size: 0.5rem;
		}

		.lesson-heading {
			gap: 13px;
			padding: 18px 16px;
		}

		.lesson-index {
			width: 37px;
			height: 37px;
		}

		.lesson-content {
			padding: 19px 16px 20px;
		}

		.concept-panel {
			padding: 16px;
		}

		.example-heading,
		.question-text {
			padding-right: 15px;
			padding-left: 15px;
		}

		.solution {
			padding-right: 15px;
			padding-left: 15px;
		}

		.answer {
			padding-right: 15px;
			padding-left: 15px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.materials,
		.lesson-card {
			animation: none;
			transition: none;
		}

		.lesson-card:hover {
			transform: none;
		}
	}
</style>
