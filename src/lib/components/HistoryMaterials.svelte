
<script lang="ts">
	import { sejarahMaterials } from '../data/sejarah';

	type Props = {
		topicKey: string;
		language?: 'id' | 'en';
	};

	let { topicKey, language = 'id' }: Props = $props();

	const topic = $derived(
		sejarahMaterials.find((item) => item.key === topicKey)
	);

	const labels = $derived(
		language === 'en'
			? {
					empty: 'No material available for this topic yet.',
					lesson: 'LESSON',
					keyPoints: 'Important points',
					example: 'Historical example',
					question: 'Context',
					steps: 'Explanation',
					answer: 'Conclusion'
				}
			: {
					empty: 'Belum ada materi untuk topik ini.',
					lesson: 'MATERI',
					keyPoints: 'Poin penting',
					example: 'Contoh sejarah',
					question: 'Konteks',
					steps: 'Penjelasan',
					answer: 'Kesimpulan'
				}
	);
</script>

<section class="materials" aria-label={language === 'en' ? 'History materials' : 'Materi Sejarah'}>
	{#if topic}
		<div class="materials-list">
			{#each topic.lessons as lesson, index}
				<article class="lesson-card">
					<div class="lesson-heading">
						<div class="lesson-number">
							{String(index + 1).padStart(2, '0')}
						</div>

						<div class="lesson-title-group">
							<span class="eyebrow">{labels.lesson} {String(index + 1).padStart(2, '0')}</span>
							<h3>{lesson.title}</h3>
						</div>
					</div>

					<div class="lesson-content">
						{#each lesson.explanation as paragraph}
							<p>{paragraph}</p>
						{/each}
					</div>

					{#if lesson.formulas?.length}
						<div class="key-points">
							<span class="section-label">{labels.keyPoints}</span>
							<ul>
								{#each lesson.formulas as formula}
									<li>{formula}</li>
								{/each}
							</ul>
						</div>
					{/if}

					{#if lesson.example}
						<div class="example-section">
							<span class="section-label">{labels.example}</span>

							<div class="example-card">
								<h4>{lesson.example.title}</h4>
								<p class="example-question">{lesson.example.question}</p>

								{#if lesson.example.steps.length}
									<div class="example-steps">
										<span class="section-label">{labels.steps}</span>
										<ol>
											{#each lesson.example.steps as step}
												<li>{step}</li>
											{/each}
										</ol>
									</div>
								{/if}

								<div class="example-answer">
									<span class="section-label">{labels.answer}</span>
									<p>{lesson.example.answer}</p>
								</div>
							</div>
						</div>
					{/if}
				</article>
			{/each}
		</div>
	{:else}
		<div class="empty-state">
			<p>{labels.empty}</p>
		</div>
	{/if}
</section>

<style>
	.materials {
		width: 100%;
		min-width: 0;
	}

	.materials-list {
		display: grid;
		gap: 1.25rem;
	}

	.lesson-card {
		position: relative;
		padding: clamp(1.15rem, 3vw, 1.75rem);
		border: 1px solid var(--math-border, rgba(214, 189, 138, 0.16));
		border-radius: 18px;
		background: var(--math-card, rgba(255, 255, 255, 0.025));
		transition:
			border-color 180ms ease,
			transform 180ms ease;
	}

	.lesson-card:hover {
		border-color: var(--math-accent, #d6bd8a);
	}

	.lesson-heading {
		display: flex;
		align-items: flex-start;
		gap: 1rem;
		margin-bottom: 1.35rem;
	}

	.lesson-number {
		display: grid;
		flex: 0 0 42px;
		width: 42px;
		height: 42px;
		place-items: center;
		border: 1px solid var(--math-border, rgba(214, 189, 138, 0.25));
		border-radius: 12px;
		color: var(--math-accent, #d6bd8a);
		font-family: 'DM Sans', sans-serif;
		font-size: 0.8rem;
		font-weight: 700;
		font-variant-numeric: tabular-nums;
	}

	.lesson-title-group {
		min-width: 0;
		padding-top: 0.1rem;
	}

	.eyebrow,
	.section-label {
		display: block;
		color: var(--math-accent, #d6bd8a);
		font-family: 'DM Sans', sans-serif;
		font-size: 0.66rem;
		font-weight: 700;
		letter-spacing: 0.12em;
		text-transform: uppercase;
	}

	.lesson-title-group h3 {
		margin: 0.35rem 0 0;
		color: var(--math-heading, inherit);
		font-family: 'Playfair Display', Georgia, serif;
		font-size: clamp(1.15rem, 2.5vw, 1.45rem);
		font-weight: 600;
		line-height: 1.4;
	}

	.lesson-content {
		display: grid;
		gap: 0.85rem;
	}

	.lesson-content p,
	.example-card p {
		margin: 0;
		color: var(--math-text, inherit);
		font-family: 'DM Sans', sans-serif;
		font-size: 0.9rem;
		line-height: 1.85;
		opacity: 0.88;
	}

	.key-points {
		margin-top: 1.4rem;
		padding: 1.1rem 1.2rem;
		border-left: 2px solid var(--math-accent, #d6bd8a);
		border-radius: 0 12px 12px 0;
		background: var(--math-soft, rgba(214, 189, 138, 0.06));
	}

	.key-points ul,
	.example-steps ol {
		display: grid;
		gap: 0.65rem;
		margin: 0.85rem 0 0;
		padding-left: 1.2rem;
	}

	.key-points li,
	.example-steps li {
		padding-left: 0.2rem;
		color: var(--math-text, inherit);
		font-family: 'DM Sans', sans-serif;
		font-size: 0.86rem;
		line-height: 1.7;
		opacity: 0.88;
	}

	.example-section {
		margin-top: 1.4rem;
	}

	.example-card {
		display: grid;
		gap: 1rem;
		margin-top: 0.8rem;
		padding: 1.15rem;
		border: 1px solid var(--math-border, rgba(214, 189, 138, 0.16));
		border-radius: 14px;
		background: var(--math-soft, rgba(255, 255, 255, 0.025));
	}

	.example-card h4 {
		margin: 0;
		color: var(--math-heading, inherit);
		font-family: 'Playfair Display', Georgia, serif;
		font-size: 1.05rem;
		font-weight: 600;
	}

	.example-question {
		padding-bottom: 0.85rem;
		border-bottom: 1px solid var(--math-border, rgba(214, 189, 138, 0.16));
	}

	.example-steps,
	.example-answer {
		display: grid;
		gap: 0.2rem;
	}

	.example-answer {
		padding: 0.9rem 1rem;
		border-radius: 10px;
		background: var(--math-soft, rgba(168, 200, 183, 0.08));
	}

	.empty-state {
		padding: 2rem 1.25rem;
		border: 1px dashed var(--math-border, rgba(214, 189, 138, 0.25));
		border-radius: 16px;
		text-align: center;
	}

	.empty-state p {
		margin: 0;
		color: var(--math-text, inherit);
		font-size: 0.9rem;
		opacity: 0.7;
	}

	@media (max-width: 480px) {
		.lesson-card {
			border-radius: 14px;
		}

		.lesson-heading {
			gap: 0.75rem;
		}

		.lesson-number {
			flex-basis: 36px;
			width: 36px;
			height: 36px;
		}

		.lesson-content p {
			font-size: 0.86rem;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.lesson-card {
			transition: none;
		}
	}
</style>
