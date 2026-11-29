
<script lang="ts">
	import { getContext } from 'svelte';
	import { page } from '$app/state';

	import {
		PREFERENCES_KEY,
		type PreferencesContext
	} from '#lib/stores/preferences.svelte.ts';

	const { preferences } = getContext<PreferencesContext>(PREFERENCES_KEY);

	const isHome = $derived(page.url.pathname === '/');
	const isSubjects = $derived(page.url.pathname.startsWith('/subjects'));

	const translations = {
		id: {
			home: 'Beranda',
			subjects: 'Mata Pelajaran',
			start: 'Mulai Belajar'
		},
		en: {
			home: 'Home',
			subjects: 'Subjects',
			start: 'Start Learning'
		}
	};

	const t = $derived(translations[preferences.language]);
</script>

<header class="navbar" data-theme={preferences.theme}>
	<a href="/" class="brand" aria-label="STUDYVAULT Home">
		<span class="brand-mark">S.</span>
		<span>STUDY<span class="brand-light">VAULT</span></span>
	</a>

	<nav class="desktop-nav" aria-label="Main navigation">
		<a
			href={isHome ? '#home' : '/'}
			class:active={isHome}
			aria-current={isHome ? 'page' : undefined}
			class="nav-link"
		>
			{t.home}
		</a>

		<a
			href={isHome ? '#subjects' : '/subjects'}
			class:active={isSubjects}
			aria-current={isSubjects ? 'page' : undefined}
			class="nav-link"
		>
			{t.subjects}
		</a>
	</nav>

	<a href={isHome ? '#subjects' : '/subjects'} class="nav-action">
		{t.start}
		<span>↗</span>
	</a>
</header>

<style>
	.navbar {
		--nav-text: #f5f1e8;
		--nav-muted: #9ba6a7;
		--nav-border: rgba(245, 241, 232, 0.07);
		--nav-gold: #d6bd8a;

		position: relative;
		z-index: 5;
		width: 100%;
		min-height: 82px;
		padding: 0 7%;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 20px;
		border-bottom: 1px solid var(--nav-border);
		background: #101820;
		color: var(--nav-text);
	}

	.navbar[data-theme='light'] {
		--nav-text: #172630;
		--nav-muted: #788184;
		--nav-border: rgba(16, 24, 32, 0.08);
		--nav-gold: #987b4b;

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
		color: var(--nav-gold);
		font-weight: 400;
	}

	.desktop-nav {
		display: flex;
		gap: 38px;
	}

	.nav-link {
		color: var(--nav-muted);
		font-size: 12px;
		transition: color 0.25s;
	}

	.nav-link:hover,
	.nav-link.active {
		color: var(--nav-text);
	}

	.nav-action {
		padding: 13px 20px;
		background: var(--nav-gold);
		color: #101820;
		font-size: 11px;
		font-weight: 700;
		transition:
			filter 0.3s,
			transform 0.3s;
	}

	.nav-action:hover {
		filter: brightness(1.1);
		transform: translateY(-2px);
	}

	.nav-action span {
		margin-left: 15px;
	}

	@media (max-width: 900px) {
		.navbar {
			padding: 0 5%;
		}

		.desktop-nav {
			gap: 20px;
		}
	}

	@media (max-width: 650px) {
		.navbar {
			min-height: 70px;
		}

		.desktop-nav {
			display: none;
		}

		.brand {
			font-size: 12px;
		}

		.nav-action {
			padding: 11px 13px;
			font-size: 9px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.navbar *,
		.navbar *::before,
		.navbar *::after {
			transition-duration: 0.01ms !important;
		}
	}
</style>