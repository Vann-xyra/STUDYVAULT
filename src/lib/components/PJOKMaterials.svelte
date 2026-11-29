<script lang="ts">
	import { pjokMaterials } from '../data/pjokMaterials';

	type Props = {
		topicKey: string;
		language?: 'id' | 'en';
	};

	let { topicKey, language = 'id' }: Props = $props();

	const topic = $derived(pjokMaterials.find((item) => item.key === topicKey));
	const lessons = $derived(topic?.lessons ?? []);

	const copy = {
		id: {
			eyebrow: 'MATERI PEMBELAJARAN',
			heading: 'Pelajari setiap bagian materi',
			description:
				'Pahami konsep, teknik, dan penerapan setiap materi secara bertahap sebelum mengerjakan latihan soal.',
			lesson: 'PEMBAHASAN MATERI',
			explanation: 'Penjelasan',
			formula: 'Poin penting',
			example: 'Contoh penerapan',
			question: 'Situasi',
			steps: 'Pembahasan',
			answer: 'Jawaban',
			empty: 'Materi belum tersedia',
			emptyDescription: 'Materi untuk topik ini sedang disiapkan.'
		},
		en: {
			eyebrow: 'LEARNING MATERIAL',
			heading: 'Explore each part of the material',
			description:
				'Understand the concepts, techniques, and applications step by step before attempting the practice questions.',
			lesson: 'LESSON DISCUSSION',
			explanation: 'Explanation',
			formula: 'Key points',
			example: 'Practical example',
			question: 'Situation',
			steps: 'Discussion',
			answer: 'Answer',
			empty: 'Material not available',
			emptyDescription: 'Material for this topic is being prepared.'
		}
	};

	const t = $derived(copy[language]);
</script>

<section class="materials">
	<header class="materials-header">
		<div class="header-copy">
			<span class="eyebrow">
				<span class="eyebrow-line"></span>
				{t.eyebrow}
			</span>

			<h2>{t.heading}</h2>
			<p>{t.description}</p>
		</div>

		<div class="material-count">
			<span class="count-number">{String(lessons.length).padStart(2, '0')}</span>
			<span class="count-label">LESSONS</span>
		</div>
	</header>

	{#if lessons.length > 0}
		<div class="lesson-list">
			{#each lessons as lesson, index}
				<article class="lesson-card">
					<div class="lesson-topline">
						<div class="lesson-number">
							<span>{String(index + 1).padStart(2, '0')}</span>
						</div>

						<span class="lesson-label">{t.lesson}</span>
					</div>

					<h3>{lesson.title}</h3>

					<div class="lesson-content">
						<span class="content-label">{t.explanation}</span>

						<div class="explanation-list">
							{#each lesson.explanation as paragraph, paragraphIndex}
								<p>{paragraph}</p>
							{/each}
						</div>
					</div>

					{#if lesson.formulas && lesson.formulas.length > 0}
						<div class="key-points">
							<span class="content-label">{t.formula}</span>

							<div class="point-list">
								{#each lesson.formulas as formula}
									<div class="point-item">
										<span class="point-marker"></span>
										<p>{formula}</p>
									</div>
								{/each}
							</div>
						</div>
					{/if}

					{#if lesson.example}
						<div class="example-box">
							<div class="example-heading">
								<span class="example-icon">✳</span>
								<span>{t.example}</span>
							</div>

							<div class="example-content">
								<span class="content-label">{t.question}</span>
								<p class="example-question">{lesson.example.question}</p>

								<span class="content-label steps-label">{t.steps}</span>

								<ol class="steps-list">
									{#each lesson.example.steps as step}
										<li>{step}</li>
									{/each}
								</ol>

								<div class="example-answer">
									<span>{t.answer}</span>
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
			<span class="empty-symbol">✳</span>
			<h3>{t.empty}</h3>
			<p>{t.emptyDescription}</p>
		</div>
	{/if}
</section>

<style>
	.materials {
		--material-ink: var(--text-primary, #101820);
		--material-muted: var(--text-secondary, #7d8589);
		--material-border: var(--border-color, rgba(16, 24, 32, 0.1));
		--material-surface: var(--surface-secondary, rgba(16, 24, 32, 0.025));
		--material-gold: #d6bd8a;
		width: 100%;
		display: flex;
		flex-direction: column;
		gap: 30px;
	}

	.materials-header {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		gap: 24px;
		padding-bottom: 25px;
		border-bottom: 1px solid var(--material-border);
	}

	.header-copy {
		max-width: 600px;
	}

	.eyebrow {
		display: inline-flex;
		align-items: center;
		gap: 9px;
		color: var(--material-muted);
		font-family: 'DM Sans', sans-serif;
		font-size: 9px;
		font-weight: 700;
		letter-spacing: 0.17em;
	}

	.eyebrow-line {
		width: 19px;
		height: 1px;
		background: var(--material-gold);
	}

	.materials-header h2 {
		margin: 13px 0 9px;
		color: var(--material-ink);
		font-family: 'Playfair Display', serif;
		font-size: clamp(25px, 3vw, 34px);
		font-weight: 500;
		letter-spacing: -0.035em;
		line-height: 1.2;
	}

	.materials-header p {
		max-width: 510px;
		margin: 0;
		color: var(--material-muted);
		font-family: 'DM Sans', sans-serif;
		font-size: 13px;
		line-height: 1.8;
	}

	.material-count {
		display: flex;
		flex-direction: column;
		align-items: flex-end;
		flex-shrink: 0;
		padding-bottom: 3px;
	}

	.count-number {
		color: var(--material-ink);
		font-family: 'Playfair Display', serif;
		font-size: 38px;
		line-height: 1;
	}

	.count-label {
		margin-top: 7px;
		color: var(--material-muted);
		font-family: 'DM Sans', sans-serif;
		font-size: 8px;
		font-weight: 700;
		letter-spacing: 0.16em;
	}

	.lesson-list {
		display: flex;
		flex-direction: column;
		gap: 17px;
	}

	.lesson-card {
		position: relative;
		padding: 25px 27px;
		overflow: hidden;
		border: 1px solid var(--material-border);
		border-radius: 4px;
		background: var(--surface-primary, transparent);
		transition:
			border-color 180ms ease,
			transform 180ms ease;
	}

	.lesson-card:hover {
		border-color: rgba(214, 189, 138, 0.65);
		transform: translateY(-2px);
	}

	.lesson-topline {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		margin-bottom: 19px;
	}

	.lesson-number {
		display: grid;
		width: 35px;
		height: 35px;
		place-items: center;
		border: 1px solid rgba(214, 189, 138, 0.5);
		border-radius: 50%;
		color: var(--material-ink);
		font-family: 'Playfair Display', serif;
		font-size: 13px;
	}

	.lesson-label {
		color: var(--material-muted);
		font-family: 'DM Sans', sans-serif;
		font-size: 8px;
		font-weight: 700;
		letter-spacing: 0.15em;
	}

	.lesson-card h3 {
		margin: 0 0 23px;
		color: var(--material-ink);
		font-family: 'Playfair Display', serif;
		font-size: 22px;
		font-weight: 500;
		line-height: 1.4;
		letter-spacing: -0.02em;
	}

	.lesson-content,
	.key-points {
		display: flex;
		flex-direction: column;
		gap: 11px;
	}

	.content-label {
		color: var(--material-muted);
		font-family: 'DM Sans', sans-serif;
		font-size: 9px;
		font-weight: 700;
		letter-spacing: 0.13em;
		text-transform: uppercase;
	}

	.explanation-list {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.explanation-list p,
	.point-item p {
		margin: 0;
		color: var(--material-muted);
		font-family: 'DM Sans', sans-serif;
		font-size: 13px;
		line-height: 1.85;
	}

	.key-points {
		margin-top: 22px;
		padding: 18px 19px;
		border-left: 2px solid var(--material-gold);
		background: var(--material-surface);
	}

	.point-list {
		display: flex;
		flex-direction: column;
		gap: 9px;
	}

	.point-item {
		display: flex;
		align-items: flex-start;
		gap: 10px;
	}

	.point-marker {
		width: 5px;
		height: 5px;
		margin-top: 8px;
		flex-shrink: 0;
		border-radius: 50%;
		background: var(--material-gold);
	}

	.example-box {
		margin-top: 22px;
		overflow: hidden;
		border: 1px solid var(--material-border);
		border-radius: 3px;
	}

	.example-heading {
		display: flex;
		align-items: center;
		gap: 10px;
		padding: 13px 17px;
		border-bottom: 1px solid var(--material-border);
		color: var(--material-ink);
		font-family: 'DM Sans', sans-serif;
		font-size: 10px;
		font-weight: 700;
		letter-spacing: 0.08em;
	}

	.example-icon {
		color: var(--material-gold);
		font-size: 15px;
	}

	.example-content {
		padding: 18px;
	}

	.example-question {
		margin: 9px 0 17px;
		color: var(--material-ink);
		font-family: 'DM Sans', sans-serif;
		font-size: 13px;
		line-height: 1.8;
	}

	.steps-label {
		display: block;
		margin-bottom: 10px;
	}

	.steps-list {
		display: flex;
		flex-direction: column;
		gap: 9px;
		margin: 0;
		padding-left: 20px;
		color: var(--material-muted);
		font-family: 'DM Sans', sans-serif;
		font-size: 12px;
		line-height: 1.8;
	}

	.steps-list li {
		padding-left: 4px;
	}

	.example-answer {
		margin-top: 18px;
		padding: 14px 16px;
		background: var(--material-surface);
	}

	.example-answer span {
		color: var(--material-muted);
		font-family: 'DM Sans', sans-serif;
		font-size: 8px;
		font-weight: 700;
		letter-spacing: 0.14em;
		text-transform: uppercase;
	}

	.example-answer p {
		margin: 7px 0 0;
		color: var(--material-ink);
		font-family: 'DM Sans', sans-serif;
		font-size: 12px;
		font-weight: 600;
		line-height: 1.7;
	}

	.empty-state {
		display: flex;
		min-height: 220px;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding: 30px;
		border: 1px dashed var(--material-border);
		text-align: center;
	}

	.empty-symbol {
		color: var(--material-gold);
		font-size: 25px;
	}

	.empty-state h3 {
		margin: 14px 0 6px;
		color: var(--material-ink);
		font-family: 'Playfair Display', serif;
		font-size: 21px;
		font-weight: 500;
	}

	.empty-state p {
		margin: 0;
		color: var(--material-muted);
		font-family: 'DM Sans', sans-serif;
		font-size: 12px;
		line-height: 1.7;
	}

	:global([data-theme='dark']) .materials {
		--material-surface: rgba(255, 255, 255, 0.035);
		--material-border: rgba(255, 255, 255, 0.1);
	}

	@media (max-width: 600px) {
		.materials {
			gap: 22px;
		}

		.materials-header {
			align-items: flex-start;
		}

		.materials-header h2 {
			font-size: 27px;
		}

		.materials-header p {
			font-size: 12px;
		}

		.material-count {
			padding-top: 17px;
		}

		.count-number {
			font-size: 30px;
		}

		.lesson-card {
			padding: 20px 17px;
		}

		.lesson-card h3 {
			font-size: 20px;
		}

		.explanation-list p,
		.point-item p {
			font-size: 12px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.lesson-card {
			transition: none;
		}

		.lesson-card:hover {
			transform: none;
		}
	}
</style>