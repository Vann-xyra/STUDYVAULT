
<script lang="ts">
	import { getContext } from 'svelte';

	import {
		PREFERENCES_KEY,
		type PreferencesContext
	} from '#lib/stores/preferences.svelte.ts';

	const { preferences } = getContext<PreferencesContext>(PREFERENCES_KEY);

	const translations = {
		id: {
			quote: 'Belajar hari ini, persiapkan masa depan.',
			caption: 'RUANG UNTUK BELAJAR DAN BERKEMBANG',
			rights: '© 2026 STUDYVAULT. SELURUH HAK CIPTA DILINDUNGI.'
		},
		en: {
			quote: 'Learn today, prepare for tomorrow.',
			caption: 'A SPACE TO LEARN AND GROW',
			rights: '© 2026 STUDYVAULT. ALL RIGHTS RESERVED.'
		}
	};

	const t = $derived(translations[preferences.language]);
</script>

<footer class="footer" data-theme={preferences.theme}>
	<a href="/" class="brand" aria-label="STUDYVAULT Home">
		<span class="brand-mark">S.</span>
		<span>STUDY<span class="brand-light">VAULT</span></span>
	</a>

	<p>{t.quote}</p>

	<span class="footer-copy">{t.rights}</span>
</footer>

<style>
	.footer {
		--footer-text: #f5f1e8;
		--footer-muted: #9ba6a7;
		--footer-border: rgba(245, 241, 232, 0.07);
		--footer-gold: #d6bd8a;

		width: 100%;
		padding: 35px 7%;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 20px;
		flex-wrap: wrap;
		border-top: 1px solid var(--footer-border);
		background: #101820;
		color: var(--footer-text);
	}

	.footer[data-theme='light'] {
		--footer-text: #172630;
		--footer-muted: #788184;
		--footer-border: rgba(16, 24, 32, 0.08);
		--footer-gold: #987b4b;

		background: #f5f1e8;
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 11px;
		font-size: 15px;
		font-weight: 700;
		letter-spacing: 2px;
		white-space: nowrap;
	}

	.brand-mark {
		width: 36px;
		height: 36px;
		display: grid;
		place-items: center;
		border: 1px solid #a8c8b7;
		color: #a8c8b7;
		font-family: var(--font-display);
		font-size: 21px;
	}

	.brand-light {
		color: var(--footer-gold);
		font-weight: 400;
	}

	.footer p,
	.footer-copy {
		color: var(--footer-muted);
		font-size: 10px;
	}

	.footer-copy {
		letter-spacing: 1px;
	}

	@media (max-width: 650px) {
		.footer {
			padding: 30px 7%;
			flex-direction: column;
			align-items: flex-start;
		}
	}
</style>