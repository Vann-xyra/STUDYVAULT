
<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';
	import { onMount, setContext } from 'svelte';

	import Navbar from '#lib/components/Navbar.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import SettingsPanel from '#lib/components/SettingsPanel.svelte';

	import {
		PREFERENCES_KEY,
		DEFAULT_PREFERENCES,
		type Preferences,
		type PreferencesContext
	} from '#lib/stores/preferences.svelte.ts';

	let { children }: LayoutProps = $props();

	let preferences = $state<Preferences>({
		...DEFAULT_PREFERENCES
	});

	function updatePreference<K extends keyof Preferences>(
		key: K,
		value: Preferences[K]
	) {
		preferences[key] = value;

		try {
			localStorage.setItem(
				'studyvault-preferences',
				JSON.stringify(preferences)
			);
		} catch {
			console.warn('Unable to save STUDYVAULT preferences.');
		}
	}

	const preferencesContext: PreferencesContext = {
		preferences,
		updatePreference
	};

	setContext(PREFERENCES_KEY, preferencesContext);

	onMount(() => {
		try {
			const saved = localStorage.getItem('studyvault-preferences');

			if (!saved) return;

			const parsed = JSON.parse(saved);

			if (parsed.language === 'id' || parsed.language === 'en') {
				preferences.language = parsed.language;
			}

			if (parsed.theme === 'dark' || parsed.theme === 'light') {
				preferences.theme = parsed.theme;
			}

			localStorage.setItem(
				'studyvault-preferences',
				JSON.stringify(preferences)
			);
		} catch {
			console.warn('Unable to load STUDYVAULT preferences.');
		}
	});

	$effect(() => {
		document.documentElement.lang = preferences.language;
		document.documentElement.dataset.theme = preferences.theme;
	});
</script>

<svelte:head>
	<title>STUDYVAULT — Your Learning Space</title>

	<meta
		name="description"
		content="STUDYVAULT — Your personal space for learning, practicing, and achieving academic excellence."
	/>

	<meta
		name="theme-color"
		content={preferences.theme === 'dark' ? '#101820' : '#f5f1e8'}
	/>

	<link rel="icon" href={favicon} />
</svelte:head>

<div id="studyvault-root" class="min-h-screen" data-theme={preferences.theme}>
	<Navbar />

	{@render children()}

	<Footer />

	<SettingsPanel />
</div>