
<script lang="ts">
	import { getContext } from 'svelte';

	import {
		PREFERENCES_KEY,
		type PreferencesContext,
		type Language,
		type ThemeMode
	} from '#lib/stores/preferences.svelte.ts';

	const { preferences, updatePreference } =
		getContext<PreferencesContext>(PREFERENCES_KEY);

	let isOpen = $state(false);

	const languages = [
		{ value: 'id' as Language, label: '🇮🇩 Bahasa Indonesia' },
		{ value: 'en' as Language, label: '🇬🇧 English' }
	];

	const copy = $derived(
		preferences.language === 'id'
			? {
					eyebrow: 'PERSONALISASI',
					title: 'Pengaturan',
					subtitle: 'Sesuaikan ruang belajarmu.',
					close: 'Tutup pengaturan',
					language: 'Bahasa',
					appearance: 'Tampilan',
					dark: 'Dark Mode',
					darkDescription: 'Tampilan gelap dan elegan',
					light: 'Light Mode',
					lightDescription: 'Tampilan terang dan nyaman',
					reset: 'Kembalikan ke pengaturan awal',
					open: 'Buka pengaturan'
				}
			: {
					eyebrow: 'PERSONALIZATION',
					title: 'Preferences',
					subtitle: 'Make your learning space yours.',
					close: 'Close settings',
					language: 'Language',
					appearance: 'Appearance',
					dark: 'Dark Mode',
					darkDescription: 'Elegant and comfortable dark theme',
					light: 'Light Mode',
					lightDescription: 'Bright and comfortable appearance',
					reset: 'Reset to default preferences',
					open: 'Open settings'
				}
	);

	const themes = $derived([
		{
			value: 'dark' as ThemeMode,
			label: copy.dark,
			description: copy.darkDescription,
			icon: '◐'
		},
		{
			value: 'light' as ThemeMode,
			label: copy.light,
			description: copy.lightDescription,
			icon: '☼'
		}
	]);

	function resetPreferences() {
		updatePreference('language', 'id');
		updatePreference('theme', 'dark');
	}
</script>

<div class="settings-widget">
	{#if isOpen}
		<section class="settings-panel" aria-label={copy.title}>
			<div class="settings-header">
				<div>
					<span class="settings-eyebrow">{copy.eyebrow}</span>
					<h2>{copy.title}</h2>
					<p>{copy.subtitle}</p>
				</div>

				<button
					type="button"
					class="close-button"
					onclick={() => (isOpen = false)}
					aria-label={copy.close}
				>
					×
				</button>
			</div>

			<div class="settings-group">
				<label for="language-select">{copy.language}</label>

				<select
					id="language-select"
					value={preferences.language}
					onchange={(event) =>
						updatePreference(
							'language',
							(event.currentTarget as HTMLSelectElement).value as Language
						)}
				>
					{#each languages as language}
						<option value={language.value}>
							{language.label}
						</option>
					{/each}
				</select>
			</div>

			<div class="settings-group">
				<span id="appearance-label" class="group-label">
					{copy.appearance}
				</span>

				<div
					class="option-grid"
					role="group"
					aria-labelledby="appearance-label"
				>
					{#each themes as theme}
						<button
							type="button"
							class="selection-option"
							class:selected={preferences.theme === theme.value}
							aria-pressed={preferences.theme === theme.value}
							onclick={() => updatePreference('theme', theme.value)}
						>
							<span class="option-icon" aria-hidden="true">
								{theme.icon}
							</span>

							<span class="option-content">
								<strong>{theme.label}</strong>
								<small>{theme.description}</small>
							</span>

							<span class="option-check" aria-hidden="true">
								{preferences.theme === theme.value ? '✓' : ''}
							</span>
						</button>
					{/each}
				</div>
			</div>

			<button
				type="button"
				class="reset-button"
				onclick={resetPreferences}
			>
				{copy.reset}
			</button>
		</section>
	{/if}

	<button
		type="button"
		class="settings-trigger"
		class:trigger-active={isOpen}
		onclick={() => (isOpen = !isOpen)}
		aria-label={isOpen ? copy.close : copy.open}
		aria-expanded={isOpen}
	>
		<span class="trigger-icon" aria-hidden="true">
			{isOpen ? '×' : '⚙'}
		</span>
	</button>
</div>

<style>
	.settings-widget {
		position: fixed;
		right: 24px;
		bottom: 24px;
		z-index: 100;
	}

	.settings-trigger {
		width: 54px;
		height: 54px;
		display: grid;
		place-items: center;
		border: 1px solid var(--color-champagne);
		border-radius: 50%;
		background: var(--color-champagne);
		color: var(--color-navy);
		box-shadow: 0 8px 30px rgba(0, 0, 0, 0.2);
		cursor: pointer;
		transition:
			transform 0.25s,
			background 0.25s,
			color 0.25s;
	}

	.settings-trigger:hover {
		transform: translateY(-3px) rotate(15deg);
	}

	.trigger-active {
		background: var(--color-navy-soft);
		color: var(--color-champagne);
	}

	.trigger-icon {
		font-size: 25px;
		line-height: 1;
	}

	.settings-panel {
		position: absolute;
		right: 0;
		bottom: 68px;
		width: min(355px, calc(100vw - 32px));
		max-height: min(650px, calc(100dvh - 110px));
		overflow-x: hidden;
		overflow-y: auto;
		padding: 25px;
		border: 1px solid rgba(214, 189, 138, 0.3);
		border-radius: 16px;
		background: var(--color-navy-light);
		color: var(--color-cream);
		box-shadow: 0 20px 70px rgba(0, 0, 0, 0.35);
		animation: panel-enter 0.2s ease-out;
	}

	@keyframes panel-enter {
		from {
			opacity: 0;
			transform: translateY(8px);
		}

		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	.settings-header {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: 12px;
		margin-bottom: 25px;
	}

	.settings-eyebrow {
		color: var(--color-champagne);
		font-size: 9px;
		letter-spacing: 2px;
	}

	.settings-header h2 {
		margin: 9px 0 5px;
		font-family: var(--font-display);
		font-size: 25px;
		font-weight: 400;
	}

	.settings-header p {
		margin: 0;
		color: var(--color-muted);
		font-size: 11px;
	}

	.close-button {
		flex-shrink: 0;
		width: 30px;
		height: 30px;
		border: 1px solid rgba(155, 166, 167, 0.3);
		border-radius: 50%;
		background: transparent;
		color: var(--color-cream);
		font-size: 21px;
		cursor: pointer;
	}

	.settings-group {
		margin-top: 22px;
	}

	.settings-group > label,
	.group-label {
		display: block;
		margin-bottom: 10px;
		color: var(--color-champagne);
		font-size: 10px;
		font-weight: 600;
		letter-spacing: 1px;
	}

	.settings-group select {
		width: 100%;
		min-width: 0;
		padding: 12px;
		border: 1px solid rgba(155, 166, 167, 0.25);
		border-radius: 7px;
		background: var(--color-navy);
		color: var(--color-cream);
		font-size: 12px;
		outline-offset: 3px;
	}

	.option-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 8px;
	}

	.selection-option {
		width: 100%;
		min-width: 0;
		padding: 12px;
		display: flex;
		align-items: center;
		gap: 11px;
		border: 1px solid rgba(155, 166, 167, 0.2);
		border-radius: 9px;
		background: transparent;
		color: var(--color-cream);
		text-align: left;
		cursor: pointer;
		transition:
			border-color 0.2s,
			background 0.2s,
			transform 0.2s;
	}

	.selection-option:hover {
		transform: translateY(-1px);
		border-color: var(--color-champagne);
	}

	.selection-option.selected {
		border-color: var(--color-champagne);
		background: rgba(214, 189, 138, 0.1);
	}

	.option-icon {
		flex-shrink: 0;
		width: 34px;
		height: 34px;
		display: grid;
		place-items: center;
		border: 1px solid rgba(214, 189, 138, 0.2);
		border-radius: 8px;
		color: var(--color-champagne);
		font-size: 17px;
	}

	.option-content {
		flex: 1;
		min-width: 0;
	}

	.option-content strong,
	.option-content small {
		display: block;
	}

	.option-content strong {
		font-size: 12px;
		font-weight: 600;
	}

	.option-content small {
		margin-top: 4px;
		color: var(--color-muted);
		font-size: 10px;
		line-height: 1.5;
	}

	.option-check {
		flex-shrink: 0;
		width: 20px;
		color: var(--color-champagne);
		font-size: 16px;
		text-align: center;
	}

	.reset-button {
		width: 100%;
		margin-top: 23px;
		padding: 12px;
		border: 1px solid rgba(155, 166, 167, 0.25);
		border-radius: 7px;
		background: transparent;
		color: var(--color-muted);
		font-size: 10px;
		cursor: pointer;
		transition:
			border-color 0.2s,
			color 0.2s;
	}

	.reset-button:hover {
		border-color: var(--color-champagne);
		color: var(--color-champagne);
	}

	/* LIGHT MODE */
	:global(#studyvault-root[data-theme='light']) .settings-panel {
		border-color: rgba(16, 24, 32, 0.12);
		background: #fffdf8;
		color: #172630;
		box-shadow: 0 20px 70px rgba(30, 35, 40, 0.15);
	}

	:global(#studyvault-root[data-theme='light']) .settings-eyebrow,
	:global(#studyvault-root[data-theme='light']) .settings-group > label,
	:global(#studyvault-root[data-theme='light']) .group-label {
		color: #967746;
	}

	:global(#studyvault-root[data-theme='light']) .settings-header p,
	:global(#studyvault-root[data-theme='light']) .option-content small {
		color: #667477;
	}

	:global(#studyvault-root[data-theme='light']) .close-button,
	:global(#studyvault-root[data-theme='light']) .selection-option {
		color: #172630;
	}

	:global(#studyvault-root[data-theme='light']) .close-button {
		border-color: rgba(16, 24, 32, 0.2);
	}

	:global(#studyvault-root[data-theme='light']) .settings-group select {
		border-color: rgba(16, 24, 32, 0.15);
		background: #f5f1e8;
		color: #172630;
	}

	:global(#studyvault-root[data-theme='light']) .selection-option {
		border-color: rgba(16, 24, 32, 0.12);
	}

	:global(#studyvault-root[data-theme='light']) .selection-option.selected {
		border-color: #b99b62;
		background: rgba(185, 155, 98, 0.1);
	}

	:global(#studyvault-root[data-theme='light']) .option-icon,
	:global(#studyvault-root[data-theme='light']) .option-check {
		border-color: rgba(185, 155, 98, 0.3);
		color: #967746;
	}

	:global(#studyvault-root[data-theme='light']) .reset-button {
		border-color: rgba(16, 24, 32, 0.15);
		color: #667477;
	}

	:global(#studyvault-root[data-theme='light']) .settings-trigger {
		background: #a8c8b7;
		border-color: #a8c8b7;
		color: #172630;
	}

	:global(#studyvault-root[data-theme='light']) .trigger-active {
		background: #172630;
		border-color: #172630;
		color: #f5f1e8;
	}

	@media (max-width: 480px) {
		.settings-widget {
			right: 16px;
			bottom: 16px;
		}

		.settings-trigger {
			width: 48px;
			height: 48px;
		}

		.settings-panel {
			bottom: 60px;
			padding: 20px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.settings-panel {
			animation: none;
		}

		.settings-trigger,
		.selection-option,
		.reset-button {
			transition: none;
		}
	}
</style>