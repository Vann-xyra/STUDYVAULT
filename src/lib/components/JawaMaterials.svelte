
<script lang="ts">
	import { bahasaJawaMaterials } from '../data/bahasa-jawa';

	type Props = {
		topicKey: string;
		language?: 'id' | 'en';
	};

	let { topicKey, language = 'id' }: Props = $props();

	const topic = $derived(
		bahasaJawaMaterials.find((item) => item.key === topicKey)
	);

	const lessons = $derived(topic?.lessons ?? []);

	const labels = $derived(
		language === 'id'
			? {
					eyebrow: 'MATERI PEMBELAJARAN',
					heading: 'Sinau lan mangerteni.',
					description:
						'Pelajari materi Bahasa Jawa melalui penjelasan, pokok-pokok penting, dan contoh pembahasan.',
					lesson: 'PEMBAHASAN',
					keyPoints: 'Pokok-pokok penting',
					example: 'Contoh pembahasan',
					analysis: 'Analisis dan pembahasan',
					subtopics: 'Yang akan dipelajari',
					empty: 'Materi belum tersedia untuk topik ini.',
					emptyIcon: 'ꦧ'
				}
			: {
					eyebrow: 'LEARNING MATERIALS',
					heading: 'Learn and understand.',
					description:
						'Explore Javanese language through explanations, key points, and worked examples.',
					lesson: 'LESSON',
					keyPoints: 'Key points',
					example: 'Worked example',
					analysis: 'Analysis and explanation',
					subtopics: 'Topics covered',
					empty: 'No learning materials are available for this topic yet.',
					emptyIcon: 'ꦧ'
				}
	);
</script>

<section class="materials">
	{#if topic}
		<div class="materials-heading">
			<span class="eyebrow">{labels.eyebrow}</span>
			<h2>{labels.heading}</h2>
			<p>{labels.description}</p>
		</div>

		<div class="topic-intro">
			<div class="topic-number">{topic.number}</div>

			<div class="topic-info">
				<span class="topic-label">
					{language === 'id' ? 'BAB PEMBELAJARAN' : 'LEARNING CHAPTER'}
				</span>

				<h3>{topic.title[language]}</h3>
				<p>{topic.description[language]}</p>
			</div>
		</div>

		{#if topic.subtopics[language].length > 0}
			<div class="subtopics">
				<div class="subtopics-heading">
					<span class="subtopics-icon">✳</span>
					<h4>{labels.subtopics}</h4>
				</div>

				<div class="subtopics-list">
					{#each topic.subtopics[language] as subtopic, index (`${topic.key}-subtopic-${index}`)}
						<div class="subtopic-item">
							<span class="subtopic-number">
								{String(index + 1).padStart(2, '0')}
							</span>
							<span>{subtopic}</span>
						</div>
					{/each}
				</div>
			</div>
		{/if}

		{#if lessons.length > 0}
			<div class="lesson-list">
				{#each lessons as lesson, index (`${topic.key}-lesson-${index}`)}
					<article class="lesson-card">
						<div class="lesson-topline">
							<span class="lesson-number">
								{String(index + 1).padStart(2, '0')}
							</span>

							<span class="lesson-label">{labels.lesson}</span>
						</div>

						<h3>{lesson.title[language]}</h3>

						<div class="explanation">
							{#each lesson.explanation[language] as paragraph, paragraphIndex (`${index}-paragraph-${paragraphIndex}`)}
								<p>{paragraph}</p>
							{/each}
						</div>

						{#if lesson.keyPoints && lesson.keyPoints[language].length > 0}
							<div class="key-points">
								<h4>
									<span class="section-icon">✳</span>
									{labels.keyPoints}
								</h4>

								<ul>
									{#each lesson.keyPoints[language] as point, pointIndex (`${index}-point-${pointIndex}`)}
										<li>
											<span class="point-marker">✓</span>
											<span>{point}</span>
										</li>
									{/each}
								</ul>
							</div>
						{/if}

						{#if lesson.example}
							<div class="example-section">
								<div class="example-heading">
									<span class="example-index">
										{language === 'id' ? 'CONTOH' : 'EXAMPLE'}
									</span>

									<h4>{lesson.example.title[language]}</h4>
								</div>

								<div class="example-content">
									<p>{lesson.example.content[language]}</p>
								</div>

								{#if lesson.example.analysis && lesson.example.analysis[language].length > 0}
									<div class="analysis">
										<h5>{labels.analysis}</h5>

										<ol>
											{#each lesson.example.analysis[language] as item, analysisIndex (`${index}-analysis-${analysisIndex}`)}
												<li>
													<span class="analysis-number">
														{String(analysisIndex + 1).padStart(2, '0')}
													</span>

													<span class="analysis-content">{item}</span>
												</li>
											{/each}
										</ol>
									</div>
								{/if}
							</div>
						{/if}
					</article>
				{/each}
			</div>
		{:else}
			<div class="empty-state">
				<span>{labels.emptyIcon}</span>
				<p>{labels.empty}</p>
			</div>
		{/if}
	{:else}
		<div class="empty-state">
			<span>{labels.emptyIcon}</span>
			<p>{labels.empty}</p>
		</div>
	{/if}
</section>

<style>
	.materials {
		width: 100%;
		min-width: 0;
		display: flex;
		flex-direction: column;
		gap: 28px;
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

	.topic-intro {
		display: grid;
		grid-template-columns: 58px minmax(0, 1fr);
		align-items: start;
		gap: 19px;
		padding: 24px;
		border: 1px solid rgba(168, 200, 183, 0.22);
		border-radius: 15px;
		background:
			linear-gradient(
				120deg,
				rgba(168, 200, 183, 0.09),
				rgba(214, 189, 138, 0.035)
			),
			var(--math-surface, #192a32);
	}

	.topic-number {
		display: grid;
		width: 58px;
		height: 58px;
		place-items: center;
		border: 1px solid rgba(214, 189, 138, 0.4);
		border-radius: 12px;
		color: var(--math-gold, #d6bd8a);
		font-family: 'Playfair Display', Georgia, serif;
		font-size: 1.35rem;
	}

	.topic-info {
		min-width: 0;
	}

	.topic-label {
		color: var(--math-mint, #a8c8b7);
		font-size: 0.59rem;
		font-weight: 750;
		letter-spacing: 0.14em;
	}

	.topic-info h3 {
		margin: 7px 0 8px;
		color: var(--math-text, #f5f1e8);
		font-family: 'Playfair Display', Georgia, serif;
		font-size: clamp(1.2rem, 3vw, 1.55rem);
		font-weight: 500;
		line-height: 1.35;
	}

	.topic-info p {
		margin: 0;
		color: var(--math-muted, #9ba6a7);
		font-size: 0.84rem;
		line-height: 1.8;
	}

	.subtopics {
		padding: 21px 22px;
		border: 1px solid var(--math-border, rgba(245, 241, 232, 0.13));
		border-radius: 13px;
		background: var(--math-surface, #192a32);
	}

	.subtopics-heading {
		display: flex;
		align-items: center;
		gap: 10px;
		margin-bottom: 16px;
	}

	.subtopics-icon {
		display: grid;
		width: 27px;
		height: 27px;
		place-items: center;
		border-radius: 8px;
		background: rgba(214, 189, 138, 0.1);
		color: var(--math-gold, #d6bd8a);
		font-size: 0.85rem;
	}

	.subtopics-heading h4 {
		margin: 0;
		color: var(--math-text, #f5f1e8);
		font-size: 0.87rem;
		font-weight: 650;
	}

	.subtopics-list {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 10px 20px;
	}

	.subtopic-item {
		display: grid;
		grid-template-columns: 25px minmax(0, 1fr);
		align-items: start;
		gap: 9px;
		color: var(--math-muted, #9ba6a7);
		font-size: 0.79rem;
		line-height: 1.7;
	}

	.subtopic-number {
		color: var(--math-gold, #d6bd8a);
		font-size: 0.65rem;
		font-weight: 750;
		font-variant-numeric: tabular-nums;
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
		transition: border-color 180ms ease;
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

	.lesson-card > h3 {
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

	.explanation p,
	.example-content p {
		margin: 0;
		color: var(--math-muted, #9ba6a7);
		font-size: 0.87rem;
		line-height: 1.9;
		overflow-wrap: anywhere;
	}

	.key-points {
		margin-top: 24px;
		padding: 19px 20px;
		border-radius: 11px;
		background: rgba(168, 200, 183, 0.055);
	}

	.key-points h4 {
		display: flex;
		align-items: center;
		gap: 9px;
		margin: 0 0 14px;
		color: var(--math-text, #f5f1e8);
		font-size: 0.86rem;
		font-weight: 650;
	}

	.section-icon {
		display: grid;
		width: 25px;
		height: 25px;
		place-items: center;
		border-radius: 7px;
		background: rgba(168, 200, 183, 0.12);
		color: var(--math-mint, #a8c8b7);
		font-size: 0.8rem;
	}

	.key-points ul {
		display: flex;
		flex-direction: column;
		gap: 10px;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.key-points li {
		display: grid;
		grid-template-columns: 19px minmax(0, 1fr);
		align-items: start;
		gap: 9px;
		color: var(--math-muted, #9ba6a7);
		font-size: 0.82rem;
		line-height: 1.8;
	}

	.point-marker {
		color: var(--math-mint, #a8c8b7);
		font-size: 0.75rem;
		font-weight: 800;
	}

	.example-section {
		margin-top: 25px;
		padding: 21px;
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

	.example-heading h4 {
		margin: 0;
		color: var(--math-text, #f5f1e8);
		font-size: 0.9rem;
		font-weight: 650;
		line-height: 1.5;
	}

	.example-content {
		padding: 14px 15px;
		border-left: 2px solid var(--math-gold, #d6bd8a);
		border-radius: 0 8px 8px 0;
		background: rgba(214, 189, 138, 0.065);
	}

	.example-content p {
		color: var(--math-text, #f5f1e8);
	}

	.analysis {
		margin-top: 20px;
	}

	.analysis h5 {
		margin: 0 0 13px;
		color: var(--math-muted, #9ba6a7);
		font-size: 0.67rem;
		font-weight: 750;
		letter-spacing: 0.11em;
		text-transform: uppercase;
	}

	.analysis ol {
		display: flex;
		flex-direction: column;
		gap: 12px;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.analysis li {
		display: grid;
		grid-template-columns: 27px minmax(0, 1fr);
		align-items: start;
		gap: 10px;
		color: var(--math-muted, #9ba6a7);
		font-size: 0.82rem;
		line-height: 1.85;
	}

	.analysis-number {
		display: grid;
		width: 25px;
		height: 25px;
		place-items: center;
		border: 1px solid var(--math-border, rgba(245, 241, 232, 0.13));
		border-radius: 50%;
		color: var(--math-gold, #d6bd8a);
		font-size: 0.62rem;
		font-weight: 700;
		font-variant-numeric: tabular-nums;
	}

	.analysis-content {
		min-width: 0;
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
		font-family: serif;
		font-size: 2rem;
	}

	.empty-state p {
		margin: 0;
		font-size: 0.85rem;
	}

	:global([data-theme='light']) .topic-intro,
	:global([data-theme='light']) .subtopics,
	:global([data-theme='light']) .lesson-card {
		background-color: var(--math-surface, #fffdf8);
	}

	:global([data-theme='light']) .example-section {
		background: rgba(168, 200, 183, 0.1);
	}

	@media (max-width: 620px) {
		.subtopics-list {
			grid-template-columns: minmax(0, 1fr);
		}
	}

	@media (max-width: 520px) {
		.materials {
			gap: 22px;
		}

		.topic-intro {
			grid-template-columns: 43px minmax(0, 1fr);
			gap: 13px;
			padding: 18px 15px;
		}

		.topic-number {
			width: 43px;
			height: 43px;
			border-radius: 10px;
			font-size: 1.1rem;
		}

		.lesson-card {
			padding: 19px 16px;
			border-radius: 12px;
		}

		.subtopics {
			padding: 18px 16px;
		}

		.example-section {
			padding: 16px 13px;
		}

		.key-points {
			padding: 16px 14px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.lesson-card {
			transition: none;
		}
	}
</style>
