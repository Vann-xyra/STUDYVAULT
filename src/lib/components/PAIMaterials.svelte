
<script lang="ts">
	import {
		paiMaterials,
		type PAIMaterialLesson,
		type PAIMaterialTopic
	} from '#lib/data/pai.ts';

	type Language = 'id' | 'en';

	let {
		language = 'id'
	}: {
		language?: Language;
	} = $props();

	let activeChapterId = $state(paiMaterials[0]?.id ?? '');
	let activeTopicId = $state(paiMaterials[0]?.topics[0]?.id ?? '');

	const isEnglish = $derived(language === 'en');

	const activeChapter = $derived(
		paiMaterials.find((chapter) => chapter.id === activeChapterId) ??
			paiMaterials[0]
	);

	const activeTopic = $derived(
		activeChapter?.topics.find((topic) => topic.id === activeTopicId) ??
			activeChapter?.topics[0]
	);

	function selectChapter(chapter: PAIMaterialLesson) {
		activeChapterId = chapter.id;
		activeTopicId = chapter.topics[0]?.id ?? '';
	}

	function selectTopic(topic: PAIMaterialTopic) {
		activeTopicId = topic.id;
	}
</script>

<section class="materials">
	<div class="materials-heading">
		<div>
			<p class="eyebrow">
				<span class="eyebrow-line"></span>
				{isEnglish ? 'LEARNING MATERIALS' : 'MATERI PEMBELAJARAN'}
			</p>

			<h2>
				{isEnglish ? 'Explore the lessons' : 'Jelajahi Materi'}
				<span class="heading-period">.</span>
			</h2>

			<p class="heading-description">
				{isEnglish
					? 'Explore five chapters of Islamic Education materials, organized by topic.'
					: 'Pelajari lima bab Pendidikan Agama Islam melalui pembahasan yang disusun berdasarkan submateri.'}
			</p>
		</div>

		<div class="chapter-count">
			<span class="count-number">{String(paiMaterials.length).padStart(2, '0')}</span>
			<span class="count-label">
				{isEnglish ? 'CHAPTERS' : 'BAB PEMBELAJARAN'}
			</span>
		</div>
	</div>

	{#if activeChapter}
		<div class="chapter-layout">
			<aside class="chapter-sidebar">
				<div class="sidebar-heading">
					<span>{isEnglish ? 'CONTENTS' : 'DAFTAR ISI'}</span>
					<span class="sidebar-count">
						{String(paiMaterials.length).padStart(2, '0')}
					</span>
				</div>

				<nav
					class="chapter-navigation"
					aria-label={isEnglish ? 'Chapter navigation' : 'Navigasi bab'}
				>
					{#each paiMaterials as chapter, index (chapter.id)}
						<button
							type="button"
							class:active={activeChapterId === chapter.id}
							class="chapter-button"
							onclick={() => selectChapter(chapter)}
							aria-current={activeChapterId === chapter.id ? 'page' : undefined}
						>
							<span class="chapter-number">
								{String(index + 1).padStart(2, '0')}
							</span>

							<span class="chapter-button-content">
								<span class="chapter-button-title">{chapter.title}</span>
								<span class="chapter-button-subtitle">
									{chapter.topics.length}
									{isEnglish ? ' topics' : ' submateri'}
								</span>
							</span>

							<span class="chapter-arrow" aria-hidden="true">↗</span>
						</button>
					{/each}
				</nav>

				<div class="sidebar-note">
					<span class="note-symbol">۞</span>
					<p>
						{isEnglish
							? 'Knowledge becomes meaningful when it is understood and practiced.'
							: 'Ilmu menjadi bermakna ketika dipahami dan diamalkan.'}
					</p>
				</div>
			</aside>

			<div class="lesson-content">
				<div class="lesson-header">
					<div class="lesson-meta">
						<span class="lesson-label">
							{isEnglish ? 'SELECTED CHAPTER' : 'BAB YANG DIPILIH'}
						</span>
						<span class="lesson-divider"></span>
						<span class="lesson-index">
							{String(
								paiMaterials.findIndex((item) => item.id === activeChapter.id) + 1
							).padStart(2, '0')}
						</span>
					</div>

					<h3>{activeChapter.title}</h3>

					{#if activeChapter.subtitle}
						<p class="lesson-subtitle">{activeChapter.subtitle}</p>
					{/if}

					{#if activeChapter.summary}
						<div class="chapter-summary">
							<span class="summary-mark">“</span>
							<p>{activeChapter.summary}</p>
						</div>
					{/if}
				</div>

				{#if activeChapter.topics.length > 0}
					<div class="topic-section">
						<div class="topic-section-heading">
							<div>
								<p class="eyebrow">
									{isEnglish ? 'CHAPTER CONTENTS' : 'ISI PEMBELAJARAN'}
								</p>
								<h4>{isEnglish ? 'Topics' : 'Submateri'}</h4>
							</div>

							<span class="topic-total">
								{String(activeChapter.topics.length).padStart(2, '0')}
								<span>{isEnglish ? 'TOPICS' : 'TOPIK'}</span>
							</span>
						</div>

						<div
							class="topic-tabs"
							aria-label={isEnglish ? 'Topic selection' : 'Pilihan submateri'}
						>
							{#each activeChapter.topics as topic, index (topic.id)}
								<button
									type="button"
									class="topic-tab"
									class:active={activeTopic?.id === topic.id}
									onclick={() => selectTopic(topic)}
									aria-pressed={activeTopic?.id === topic.id}
								>
									<span class="topic-tab-number">
										{String(index + 1).padStart(2, '0')}
									</span>
									<span>{topic.title}</span>
								</button>
							{/each}
						</div>
					</div>
				{/if}

				{#if activeTopic}
					<article class="topic-detail">
						<div class="topic-detail-heading">
							<div>
								<p class="eyebrow">
									{isEnglish ? 'LESSON' : 'PEMBAHASAN'}
								</p>
								<h4>{activeTopic.title}</h4>
							</div>

							<span class="detail-decoration">۞</span>
						</div>

						<div class="topic-body">
							{#each activeTopic.content as paragraph}
								<p class="content-paragraph">{paragraph}</p>
							{/each}
						</div>

						{#if activeTopic.examples && activeTopic.examples.length > 0}
							<div class="examples-section">
								<div class="section-label">
									<span class="section-icon">✳</span>
									<h5>
										{isEnglish ? 'Examples and Application' : 'Contoh dan Penerapan'}
									</h5>
								</div>

								<div class="example-list">
									{#each activeTopic.examples as example, index}
										<div class="example-card">
											<span class="example-number">
												{String(index + 1).padStart(2, '0')}
											</span>
											<div>
												<h6>{example.title}</h6>
												<p>{example.description}</p>
											</div>
										</div>
									{/each}
								</div>
							</div>
						{/if}

						{#if activeTopic.dalil && activeTopic.dalil.length > 0}
							<div class="dalil-list">
								{#each activeTopic.dalil as dalil, index}
									<div class="dalil-card">
										<div class="dalil-heading">
											<span class="dalil-symbol">۞</span>
											<div>
												<p class="eyebrow">
													{isEnglish ? 'QURAN & HADITH' : 'LANDASAN DALIL'}
													{#if activeTopic.dalil.length > 1}
														<span class="dalil-index">
															{String(index + 1).padStart(2, '0')}
														</span>
													{/if}
												</p>
												<h5>{dalil.title}</h5>
											</div>
										</div>

										{#if dalil.reference}
											<p class="dalil-reference">{dalil.reference}</p>
										{/if}

										{#if dalil.arabic}
											<p class="dalil-arabic" lang="ar" dir="rtl">
												{dalil.arabic}
											</p>
										{/if}

										{#if dalil.transliteration}
											<p class="dalil-transliteration">
												{dalil.transliteration}
											</p>
										{/if}

										{#if dalil.translation}
											<div class="dalil-translation">
												<span>
													{isEnglish ? 'TRANSLATION' : 'TERJEMAHAN'}
												</span>
												<p>{dalil.translation}</p>
											</div>
										{/if}

										{#if dalil.note}
											<p class="dalil-note">{dalil.note}</p>
										{/if}
									</div>
								{/each}
							</div>
						{/if}
					</article>
				{/if}

				<div class="lesson-footer">
					<div class="footer-progress">
						<span>
							{isEnglish ? 'YOUR LEARNING JOURNEY' : 'PERJALANAN BELAJAR'}
						</span>
						<strong>
							{String(
								paiMaterials.findIndex((item) => item.id === activeChapter.id) + 1
							).padStart(2, '0')}
							<span>/ {String(paiMaterials.length).padStart(2, '0')}</span>
						</strong>
					</div>

					<div class="footer-progress-track">
						<div
							class="footer-progress-fill"
							style={`width: ${((paiMaterials.findIndex((item) => item.id === activeChapter.id) + 1) / paiMaterials.length) * 100}%`}
						></div>
					</div>

					<div class="chapter-controls">
						<button
							type="button"
							class="chapter-control"
							disabled={
								paiMaterials.findIndex((item) => item.id === activeChapter.id) === 0
							}
							onclick={() => {
								const index = paiMaterials.findIndex(
									(item) => item.id === activeChapter.id
								);
								if (index > 0) selectChapter(paiMaterials[index - 1]);
							}}
						>
							<span aria-hidden="true">←</span>
							{isEnglish ? 'Previous chapter' : 'Bab sebelumnya'}
						</button>

						<button
							type="button"
							class="chapter-control next"
							disabled={
								paiMaterials.findIndex((item) => item.id === activeChapter.id) ===
								paiMaterials.length - 1
							}
							onclick={() => {
								const index = paiMaterials.findIndex(
									(item) => item.id === activeChapter.id
								);
								if (index < paiMaterials.length - 1) {
									selectChapter(paiMaterials[index + 1]);
								}
							}}
						>
							{isEnglish ? 'Next chapter' : 'Bab berikutnya'}
							<span aria-hidden="true">→</span>
						</button>
					</div>
				</div>
			</div>
		</div>
	{:else}
		<div class="empty-state">
			<p>
				{isEnglish
					? 'No learning materials available yet.'
					: 'Materi pembelajaran belum tersedia.'}
			</p>
		</div>
	{/if}
</section>

<style>
	.materials {
		--materials-gold: var(--color-gold, #d6bd8a);
		--materials-navy: var(--color-navy, #101820);
		--materials-mint: var(--color-mint, #a8c8b7);
		--materials-text: var(--text-primary, #e9e5dc);
		--materials-muted: var(--text-secondary, #a5a49e);
		--materials-border: var(--border-subtle, rgba(214, 189, 138, 0.18));
		width: 100%;
		color: var(--materials-text);
	}

	.materials-heading {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		gap: 24px;
		margin-bottom: 34px;
	}

	.eyebrow {
		display: flex;
		align-items: center;
		gap: 10px;
		margin: 0 0 13px;
		color: var(--materials-gold);
		font-size: 0.65rem;
		font-weight: 700;
		letter-spacing: 0.17em;
	}

	.eyebrow-line {
		width: 25px;
		height: 1px;
		background: var(--materials-gold);
	}

	.materials-heading h2 {
		margin: 0;
		font-family: 'Playfair Display', Georgia, serif;
		font-size: clamp(2rem, 4vw, 3rem);
		font-weight: 500;
		letter-spacing: -0.045em;
		line-height: 1.15;
	}

	.heading-period {
		color: var(--materials-gold);
	}

	.heading-description {
		max-width: 550px;
		margin: 13px 0 0;
		color: var(--materials-muted);
		font-size: 0.9rem;
		line-height: 1.8;
	}

	.chapter-count {
		display: flex;
		flex-direction: column;
		align-items: flex-end;
		flex-shrink: 0;
		padding-bottom: 5px;
	}

	.count-number {
		color: var(--materials-gold);
		font-family: 'Playfair Display', Georgia, serif;
		font-size: 2.5rem;
		line-height: 1;
	}

	.count-label {
		margin-top: 7px;
		color: var(--materials-muted);
		font-size: 0.58rem;
		letter-spacing: 0.14em;
	}

	.chapter-layout {
		display: grid;
		grid-template-columns: minmax(220px, 0.32fr) minmax(0, 1fr);
		gap: 25px;
		align-items: start;
	}

	.chapter-sidebar {
		position: sticky;
		top: 24px;
		padding: 19px 15px;
		border: 1px solid var(--materials-border);
		border-radius: 5px;
		background: rgba(128, 128, 128, 0.035);
	}

	.sidebar-heading {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 0 5px 15px;
		border-bottom: 1px solid var(--materials-border);
		color: var(--materials-muted);
		font-size: 0.62rem;
		font-weight: 700;
		letter-spacing: 0.14em;
	}

	.sidebar-count {
		color: var(--materials-gold);
		font-variant-numeric: tabular-nums;
	}

	.chapter-navigation {
		display: flex;
		flex-direction: column;
		gap: 5px;
		padding-top: 10px;
	}

	.chapter-button {
		display: grid;
		grid-template-columns: 27px minmax(0, 1fr) 14px;
		gap: 10px;
		align-items: start;
		width: 100%;
		padding: 13px 9px;
		border: 1px solid transparent;
		border-radius: 3px;
		background: transparent;
		color: var(--materials-text);
		text-align: left;
		cursor: pointer;
		transition: background 180ms ease, border-color 180ms ease;
	}

	.chapter-button:hover,
	.chapter-button.active {
		border-color: var(--materials-border);
		background: rgba(214, 189, 138, 0.07);
	}

	.chapter-number {
		padding-top: 2px;
		color: var(--materials-gold);
		font-family: 'Playfair Display', Georgia, serif;
		font-size: 0.95rem;
	}

	.chapter-button-content {
		display: flex;
		flex-direction: column;
		gap: 6px;
		min-width: 0;
	}

	.chapter-button-title {
		font-size: 0.78rem;
		font-weight: 600;
		line-height: 1.5;
	}

	.chapter-button-subtitle {
		color: var(--materials-muted);
		font-size: 0.65rem;
	}

	.chapter-arrow {
		color: var(--materials-gold);
		font-size: 0.85rem;
		opacity: 0;
		transition: opacity 180ms ease;
	}

	.chapter-button:hover .chapter-arrow,
	.chapter-button.active .chapter-arrow {
		opacity: 1;
	}

	.sidebar-note {
		display: flex;
		gap: 11px;
		margin-top: 22px;
		padding: 14px 10px 3px;
		border-top: 1px solid var(--materials-border);
	}

	.note-symbol {
		color: var(--materials-gold);
		font-size: 1.15rem;
	}

	.sidebar-note p {
		margin: 0;
		color: var(--materials-muted);
		font-family: 'Playfair Display', Georgia, serif;
		font-size: 0.78rem;
		font-style: italic;
		line-height: 1.65;
	}

	.lesson-content {
		min-width: 0;
	}

	.lesson-header {
		padding: 25px 27px 24px;
		border: 1px solid var(--materials-border);
		border-radius: 5px;
		background: rgba(128, 128, 128, 0.035);
	}

	.lesson-meta {
		display: flex;
		align-items: center;
		gap: 11px;
		margin-bottom: 16px;
	}

	.lesson-label {
		color: var(--materials-gold);
		font-size: 0.62rem;
		font-weight: 700;
		letter-spacing: 0.15em;
	}

	.lesson-divider {
		width: 25px;
		height: 1px;
		background: var(--materials-border);
	}

	.lesson-index {
		color: var(--materials-muted);
		font-size: 0.7rem;
		font-variant-numeric: tabular-nums;
	}

	.lesson-header h3 {
		margin: 0;
		font-family: 'Playfair Display', Georgia, serif;
		font-size: clamp(1.45rem, 3vw, 2.15rem);
		font-weight: 500;
		letter-spacing: -0.025em;
		line-height: 1.35;
	}

	.lesson-subtitle {
		margin: 10px 0 0;
		color: var(--materials-muted);
		font-size: 0.82rem;
		line-height: 1.7;
	}

	.chapter-summary {
		position: relative;
		margin-top: 23px;
		padding: 16px 18px 16px 43px;
		border-left: 2px solid var(--materials-gold);
		background: rgba(214, 189, 138, 0.055);
	}

	.summary-mark {
		position: absolute;
		top: 8px;
		left: 13px;
		color: var(--materials-gold);
		font-family: 'Playfair Display', Georgia, serif;
		font-size: 2rem;
		line-height: 1;
	}

	.chapter-summary p {
		margin: 0;
		color: var(--materials-text);
		font-size: 0.84rem;
		line-height: 1.8;
	}

	.topic-section {
		margin-top: 29px;
	}

	.topic-section-heading {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		gap: 15px;
		margin-bottom: 15px;
	}

	.topic-section-heading .eyebrow {
		margin-bottom: 6px;
	}

	.topic-section-heading h4,
	.topic-detail-heading h4 {
		margin: 0;
		font-family: 'Playfair Display', Georgia, serif;
		font-size: 1.5rem;
		font-weight: 500;
	}

	.topic-total {
		color: var(--materials-gold);
		font-family: 'Playfair Display', Georgia, serif;
		font-size: 1.2rem;
	}

	.topic-total span {
		margin-left: 4px;
		color: var(--materials-muted);
		font-family: inherit;
		font-size: 0.55rem;
		letter-spacing: 0.1em;
	}

	.topic-tabs {
		display: flex;
		gap: 8px;
		overflow-x: auto;
		padding: 2px 1px 10px;
		scrollbar-width: thin;
		scrollbar-color: var(--materials-border) transparent;
	}

	.topic-tab {
		display: flex;
		align-items: center;
		gap: 9px;
		flex: 0 0 auto;
		max-width: 260px;
		padding: 10px 13px;
		border: 1px solid var(--materials-border);
		border-radius: 3px;
		background: transparent;
		color: var(--materials-muted);
		font: inherit;
		font-size: 0.72rem;
		text-align: left;
		cursor: pointer;
		transition: color 180ms ease, background 180ms ease, border-color 180ms ease;
	}

	.topic-tab:hover,
	.topic-tab.active {
		border-color: var(--materials-gold);
		background: rgba(214, 189, 138, 0.08);
		color: var(--materials-text);
	}

	.topic-tab-number {
		color: var(--materials-gold);
		font-family: 'Playfair Display', Georgia, serif;
		font-size: 0.9rem;
	}

	.topic-detail {
		margin-top: 20px;
		padding: 26px 27px;
		border: 1px solid var(--materials-border);
		border-radius: 5px;
		background: rgba(128, 128, 128, 0.025);
	}

	.topic-detail-heading {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 15px;
		padding-bottom: 19px;
		border-bottom: 1px solid var(--materials-border);
	}

	.topic-detail-heading .eyebrow {
		margin-bottom: 7px;
	}

	.topic-detail-heading h4 {
		font-size: clamp(1.3rem, 2.5vw, 1.8rem);
		line-height: 1.35;
	}

	.detail-decoration {
		flex-shrink: 0;
		color: var(--materials-gold);
		font-size: 1.8rem;
		opacity: 0.8;
	}

	.topic-body {
		padding-top: 18px;
	}

	.content-paragraph {
		margin: 0 0 14px;
		color: var(--materials-text);
		font-size: 0.88rem;
		line-height: 1.95;
		white-space: pre-line;
	}

	.content-paragraph:last-child {
		margin-bottom: 0;
	}

	.examples-section {
		margin-top: 28px;
		padding-top: 22px;
		border-top: 1px solid var(--materials-border);
	}

	.section-label {
		display: flex;
		align-items: center;
		gap: 10px;
		margin-bottom: 14px;
	}

	.section-icon {
		color: var(--materials-gold);
	}

	.section-label h5 {
		margin: 0;
		font-size: 0.85rem;
		font-weight: 650;
	}

	.example-list {
		display: grid;
		gap: 9px;
	}

	.example-card {
		display: grid;
		grid-template-columns: 30px minmax(0, 1fr);
		gap: 12px;
		padding: 15px;
		border: 1px solid var(--materials-border);
		border-radius: 3px;
		background: rgba(128, 128, 128, 0.035);
	}

	.example-number {
		color: var(--materials-gold);
		font-family: 'Playfair Display', Georgia, serif;
		font-size: 1.1rem;
	}

	.example-card h6 {
		margin: 0 0 6px;
		font-size: 0.8rem;
		font-weight: 650;
	}

	.example-card p {
		margin: 0;
		color: var(--materials-muted);
		font-size: 0.78rem;
		line-height: 1.8;
		white-space: pre-line;
	}

	.dalil-list {
		display: grid;
		gap: 13px;
		margin-top: 27px;
	}

	.dalil-card {
		padding: 20px;
		border: 1px solid rgba(214, 189, 138, 0.3);
		border-radius: 4px;
		background: rgba(214, 189, 138, 0.045);
	}

	.dalil-heading {
		display: flex;
		align-items: center;
		gap: 12px;
	}

	.dalil-symbol {
		color: var(--materials-gold);
		font-size: 1.6rem;
	}

	.dalil-heading .eyebrow {
		margin-bottom: 5px;
	}

	.dalil-heading h5 {
		margin: 0;
		font-family: 'Playfair Display', Georgia, serif;
		font-size: 1.05rem;
		font-weight: 500;
		line-height: 1.5;
	}

	.dalil-index {
		margin-left: 5px;
		opacity: 0.7;
	}

	.dalil-reference {
		margin: 16px 0 0;
		color: var(--materials-gold);
		font-size: 0.75rem;
		font-weight: 650;
	}

	.dalil-arabic {
		margin: 22px 0;
		color: var(--materials-text);
		font-family: 'Traditional Arabic', 'Noto Naskh Arabic', serif;
		font-size: clamp(1.5rem, 4vw, 2.1rem);
		line-height: 2;
		text-align: right;
	}

	.dalil-transliteration {
		margin: 15px 0;
		color: var(--materials-muted);
		font-size: 0.82rem;
		font-style: italic;
		line-height: 1.8;
	}

	.dalil-translation {
		padding: 15px 17px;
		border-left: 2px solid var(--materials-gold);
		background: rgba(128, 128, 128, 0.055);
	}

	.dalil-translation span {
		color: var(--materials-gold);
		font-size: 0.58rem;
		font-weight: 700;
		letter-spacing: 0.14em;
	}

	.dalil-translation p {
		margin: 8px 0 0;
		color: var(--materials-text);
		font-size: 0.83rem;
		line-height: 1.85;
	}

	.dalil-note {
		margin: 13px 0 0;
		color: var(--materials-muted);
		font-size: 0.72rem;
		line-height: 1.75;
	}

	.lesson-footer {
		margin-top: 24px;
		padding: 20px 2px 0;
		border-top: 1px solid var(--materials-border);
	}

	.footer-progress {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
	}

	.footer-progress > span {
		color: var(--materials-muted);
		font-size: 0.6rem;
		font-weight: 700;
		letter-spacing: 0.13em;
	}

	.footer-progress strong {
		color: var(--materials-gold);
		font-family: 'Playfair Display', Georgia, serif;
		font-size: 1rem;
		font-weight: 500;
	}

	.footer-progress strong span {
		color: var(--materials-muted);
		font-size: 0.78rem;
	}

	.footer-progress-track {
		height: 2px;
		margin-top: 12px;
		overflow: hidden;
		background: var(--materials-border);
	}

	.footer-progress-fill {
		height: 100%;
		background: var(--materials-gold);
		transition: width 220ms ease;
	}

	.chapter-controls {
		display: flex;
		justify-content: space-between;
		gap: 12px;
		margin-top: 18px;
	}

	.chapter-control {
		display: inline-flex;
		align-items: center;
		gap: 9px;
		padding: 9px 0;
		border: 0;
		background: transparent;
		color: var(--materials-text);
		font: inherit;
		font-size: 0.75rem;
		cursor: pointer;
		transition: color 180ms ease;
	}

	.chapter-control:hover:not(:disabled) {
		color: var(--materials-gold);
	}

	.chapter-control:disabled {
		color: var(--materials-muted);
		opacity: 0.35;
		cursor: not-allowed;
	}

	.empty-state {
		padding: 45px 20px;
		border: 1px solid var(--materials-border);
		color: var(--materials-muted);
		text-align: center;
	}

	:global(.materials button:focus-visible) {
		outline: 2px solid var(--materials-gold);
		outline-offset: 3px;
	}

	@media (max-width: 760px) {
		.materials-heading {
			align-items: flex-start;
		}

		.chapter-layout {
			grid-template-columns: 1fr;
		}

		.chapter-sidebar {
			position: static;
			padding: 14px;
		}

		.chapter-navigation {
			display: grid;
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		.sidebar-note {
			margin-top: 14px;
		}

		.lesson-header,
		.topic-detail {
			padding: 21px 19px;
		}
	}

	@media (max-width: 480px) {
		.materials-heading {
			gap: 12px;
		}

		.count-number {
			font-size: 2rem;
		}

		.count-label {
			font-size: 0.5rem;
		}

		.heading-description {
			font-size: 0.8rem;
		}

		.chapter-navigation {
			grid-template-columns: 1fr;
		}

		.chapter-button {
			padding: 11px 8px;
		}

		.lesson-header,
		.topic-detail {
			padding: 18px 15px;
		}

		.chapter-controls {
			align-items: flex-start;
		}

		.chapter-control {
			font-size: 0.68rem;
		}

		.dalil-card {
			padding: 15px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.materials *,
		.materials *::before,
		.materials *::after {
			scroll-behavior: auto !important;
			transition-duration: 0.01ms !important;
		}
	}
</style>
