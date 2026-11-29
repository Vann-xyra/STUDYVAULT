
<script lang="ts">
	import { mathematicsMaterials } from '../data/matematika';
	import MathText from './MathText.svelte';

	type Props = {
		topicKey: string;
		language?: 'id' | 'en';
	};

	let { topicKey, language = 'id' }: Props = $props();

	const topic = $derived(
		mathematicsMaterials.find((item) => item.key === topicKey)
	);

	const lessons = $derived(topic?.lessons ?? []);

	const labels = $derived(
		language === 'id'
			? {
					eyebrow: 'MATERI PEMBELAJARAN',
					heading: 'Pelajari konsepnya.',
					description:
						'Pahami penjelasan, rumus penting, dan contoh soal berikut secara bertahap.',
					lesson: 'PEMBAHASAN',
					formula: 'Rumus penting',
					example: 'Contoh soal',
					steps: 'Langkah penyelesaian',
					answer: 'Jawaban akhir',
					empty: 'Materi belum tersedia untuk topik ini.'
				}
			: {
					eyebrow: 'LEARNING MATERIALS',
					heading: 'Understand the concepts.',
					description:
						'Explore the explanations, essential formulas, and worked examples step by step.',
					lesson: 'LESSON',
					formula: 'Important formulas',
					example: 'Worked example',
					steps: 'Solution steps',
					answer: 'Final answer',
					empty: 'No learning materials are available for this topic yet.'
				}
	);
</script>

<section class="materials">
	<div class="materials-heading">
		<span class="eyebrow">{labels.eyebrow}</span>
		<h2>{labels.heading}</h2>
		<p>{labels.description}</p>
	</div>

	{#if lessons.length > 0}
		<div class="lesson-list">
			{#each lessons as lesson, index (lesson.title)}
				<article class="lesson-card">
					<div class="lesson-topline">
						<span class="lesson-number">
							{String(index + 1).padStart(2, '0')}
						</span>
						<span class="lesson-label">{labels.lesson}</span>
					</div>

					<h3>{lesson.title}</h3>

					<div class="explanation">
						{#each lesson.explanation as paragraph, paragraphIndex (`${index}-${paragraphIndex}`)}
							<p>
								<MathText text={paragraph} />
							</p>
						{/each}
					</div>

					{#if lesson.formulas && lesson.formulas.length > 0}
						<div class="formula-section">
							<h4>
								<span class="section-icon">ƒ</span>
								{labels.formula}
							</h4>

							<div class="formula-list">
								{#each lesson.formulas as formula, formulaIndex (`${index}-formula-${formulaIndex}`)}
									<div class="formula-item">
										<MathText text={formula} />
									</div>
								{/each}
							</div>
						</div>
					{/if}

					{#if lesson.example}
						<div class="example-section">
							<div class="example-heading">
								<span class="example-index">
									{language === 'id' ? 'CONTOH' : 'EXAMPLE'}
								</span>
								<h4>{labels.example}</h4>
							</div>

							<div class="question">
								<MathText text={lesson.example.question} />
							</div>

							<div class="solution">
								<h5>{labels.steps}</h5>

								<ol>
									{#each lesson.example.steps as step, stepIndex (`${index}-step-${stepIndex}`)}
										<li>
											<span class="step-number">
												{stepIndex + 1}
											</span>
											<span class="step-content">
												<MathText text={step} />
											</span>
										</li>
									{/each}
								</ol>
							</div>

							<div class="answer">
								<span class="answer-label">{labels.answer}</span>
								<div class="answer-content">
									<MathText text={lesson.example.answer} />
								</div>
							</div>
						</div>
					{/if}
				</article>
			{/each}
		</div>
	{:else}
		<div class="empty-state">
			<span>∑</span>
			<p>{labels.empty}</p>
		</div>
	{/if}
</section>

<style>
	.materials {
		width: 100%;
		display: flex;
		flex-direction: column;
		gap: 30px;
	}

	.materials-heading {
		max-width: 620px;
	}

	.eyebrow {
		display: inline-block;
		margin-bottom: 12px;
		color: var(--math-mint, #a8c8b7);
		font-size: 0.66rem;
		font-weight: 700;
		letter-spacing: 0.16em;
	}

	.materials-heading h2 {
		margin: 0;
		color: var(--math-text, #f5f1e8);
		font-family: 'Playfair Display', Georgia, serif;
		font-size: clamp(1.7rem, 4vw, 2.35rem);
		font-weight: 500;
		line-height: 1.2;
	}

	.materials-heading p {
		margin: 12px 0 0;
		color: var(--math-muted, #9ba6a7);
		font-size: 0.9rem;
		line-height: 1.8;
	}

	.lesson-list {
		display: flex;
		flex-direction: column;
		gap: 18px;
	}

	.lesson-card {
		min-width: 0;
		padding: clamp(20px, 3.5vw, 30px);
		border: 1px solid var(--math-border, rgba(245, 241, 232, 0.13));
		border-radius: 16px;
		background: var(--math-surface, #192a32);
		transition:
			border-color 180ms ease,
			background 180ms ease;
	}

	.lesson-card:hover {
		border-color: rgba(214, 189, 138, 0.35);
	}

	.lesson-topline {
		display: flex;
		align-items: center;
		gap: 11px;
		margin-bottom: 17px;
	}

	.lesson-number {
		display: grid;
		width: 34px;
		height: 34px;
		place-items: center;
		border: 1px solid rgba(168, 200, 183, 0.3);
		border-radius: 50%;
		color: var(--math-mint, #a8c8b7);
		font-size: 0.72rem;
		font-weight: 700;
		font-variant-numeric: tabular-nums;
	}

	.lesson-label {
		color: var(--math-muted, #9ba6a7);
		font-size: 0.62rem;
		font-weight: 700;
		letter-spacing: 0.15em;
	}

	.lesson-card h3 {
		margin: 0;
		color: var(--math-text, #f5f1e8);
		font-family: 'Playfair Display', Georgia, serif;
		font-size: clamp(1.2rem, 3vw, 1.55rem);
		font-weight: 500;
		line-height: 1.4;
	}

	.explanation {
		display: flex;
		flex-direction: column;
		gap: 12px;
		margin-top: 18px;
	}

	.explanation p {
		margin: 0;
		color: var(--math-muted, #9ba6a7);
		font-size: 0.88rem;
		line-height: 1.85;
	}

	.formula-section {
		margin-top: 25px;
		padding-top: 21px;
		border-top: 1px solid var(--math-border, rgba(245, 241, 232, 0.13));
	}

	.formula-section h4,
	.example-heading h4 {
		margin: 0;
		color: var(--math-text, #f5f1e8);
		font-size: 0.88rem;
		font-weight: 650;
	}

	.formula-section h4 {
		display: flex;
		align-items: center;
		gap: 9px;
		margin-bottom: 13px;
	}

	.section-icon {
		display: grid;
		width: 25px;
		height: 25px;
		place-items: center;
		border-radius: 7px;
		background: rgba(168, 200, 183, 0.12);
		color: var(--math-mint, #a8c8b7);
		font-family: Georgia, serif;
		font-size: 1rem;
		font-style: italic;
	}

	.formula-list {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}

	.formula-item {
		min-width: 0;
		overflow-x: auto;
		padding: 11px 14px;
		border-left: 2px solid var(--math-gold, #d6bd8a);
		border-radius: 0 7px 7px 0;
		background: rgba(214, 189, 138, 0.07);
		color: var(--math-text, #f5f1e8);
		font-family: 'DM Sans', sans-serif;
		font-size: 0.85rem;
		line-height: 1.7;
	}

	.example-section {
		margin-top: 25px;
		padding: 20px;
		border: 1px solid rgba(168, 200, 183, 0.17);
		border-radius: 12px;
		background: rgba(168, 200, 183, 0.045);
	}

	.example-heading {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 10px;
		margin-bottom: 15px;
	}

	.example-index {
		padding: 5px 8px;
		border-radius: 5px;
		background: rgba(168, 200, 183, 0.13);
		color: var(--math-mint, #a8c8b7);
		font-size: 0.58rem;
		font-weight: 750;
		letter-spacing: 0.1em;
	}

	.question {
		color: var(--math-text, #f5f1e8);
		font-size: 0.88rem;
		font-weight: 550;
		line-height: 1.8;
		overflow-wrap: anywhere;
	}

	.solution {
		margin-top: 20px;
	}

	.solution h5 {
		margin: 0 0 13px;
		color: var(--math-muted, #9ba6a7);
		font-size: 0.68rem;
		font-weight: 700;
		letter-spacing: 0.1em;
		text-transform: uppercase;
	}

	.solution ol {
		display: flex;
		flex-direction: column;
		gap: 12px;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.solution li {
		display: grid;
		grid-template-columns: 25px minmax(0, 1fr);
		align-items: start;
		gap: 10px;
		color: var(--math-muted, #9ba6a7);
		font-size: 0.83rem;
		line-height: 1.8;
	}

	.step-number {
		display: grid;
		width: 23px;
		height: 23px;
		place-items: center;
		border: 1px solid var(--math-border, rgba(245, 241, 232, 0.13));
		border-radius: 50%;
		color: var(--math-gold, #d6bd8a);
		font-size: 0.65rem;
		font-weight: 700;
		font-variant-numeric: tabular-nums;
	}

	.step-content {
		min-width: 0;
		overflow-wrap: anywhere;
	}

	.answer {
		margin-top: 20px;
		padding: 15px 16px;
		border-radius: 9px;
		background: rgba(168, 200, 183, 0.1);
	}

	.answer-label {
		display: block;
		margin-bottom: 6px;
		color: var(--math-mint, #a8c8b7);
		font-size: 0.62rem;
		font-weight: 750;
		letter-spacing: 0.12em;
		text-transform: uppercase;
	}

	.answer-content {
		color: var(--math-text, #f5f1e8);
		font-size: 0.87rem;
		font-weight: 600;
		line-height: 1.7;
		overflow-wrap: anywhere;
	}

	.empty-state {
		display: flex;
		min-height: 180px;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 12px;
		border: 1px dashed var(--math-border, rgba(245, 241, 232, 0.13));
		border-radius: 14px;
		color: var(--math-muted, #9ba6a7);
		text-align: center;
	}

	.empty-state span {
		color: var(--math-gold, #d6bd8a);
		font-family: Georgia, serif;
		font-size: 2rem;
	}

	.empty-state p {
		margin: 0;
		font-size: 0.85rem;
	}

	:global([data-theme='light']) .lesson-card {
		background: var(--math-surface, #fffdf8);
	}

	:global([data-theme='light']) .example-section {
		background: rgba(168, 200, 183, 0.1);
	}

	@media (max-width: 520px) {
		.materials {
			gap: 22px;
		}

		.lesson-card {
			padding: 19px 16px;
			border-radius: 12px;
		}

		.example-section {
			padding: 16px 13px;
		}

		.formula-item {
			font-size: 0.8rem;
		}

		.solution li {
			font-size: 0.8rem;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.lesson-card {
			transition: none;
		}
	}
</style>
