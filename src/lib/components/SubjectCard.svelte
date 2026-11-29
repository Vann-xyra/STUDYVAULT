
<script lang="ts">
	type Props = {
		number: number;
		icon: string;
		title: string;
		category: string;
		available: boolean;
		href?: string;
		openLabel: string;
		comingSoonLabel: string;
		accent: string;
	};

	let {
		number,
		icon,
		title,
		category,
		available,
		href = '',
		openLabel,
		comingSoonLabel,
		accent
	}: Props = $props();
</script>

{#if available && href}
	<a
		{href}
		class="subject-card available-card"
		style={`--accent: ${accent}`}
	>
		<div class="card-top">
			<span class="card-number">
				{String(number).padStart(2, '0')}
			</span>

			<span class="card-arrow" aria-hidden="true">↗</span>
		</div>

		<div class="card-main">
			<div class="subject-icon" aria-hidden="true">{icon}</div>

			<div class="card-content">
				<span class="subject-category">{category}</span>
				<h3>{title}</h3>
			</div>
		</div>

		<div class="card-bottom">
			<span>{openLabel}</span>
			<span class="bottom-arrow" aria-hidden="true">→</span>
		</div>
	</a>
{:else}
	<div
		class="subject-card unavailable-card"
		style={`--accent: ${accent}`}
		aria-disabled="true"
	>
		<div class="card-top">
			<span class="card-number">
				{String(number).padStart(2, '0')}
			</span>

			<span class="unavailable-mark" aria-hidden="true">—</span>
		</div>

		<div class="card-main">
			<div class="subject-icon" aria-hidden="true">{icon}</div>

			<div class="card-content">
				<span class="subject-category">{category}</span>
				<h3>{title}</h3>
			</div>
		</div>

		<div class="card-bottom">
			<span>{comingSoonLabel}</span>
			<span class="bottom-arrow" aria-hidden="true">—</span>
		</div>
	</div>
{/if}

<style>
	.subject-card {
		--card-text: #f5f1e8;
		--card-muted: #a3aeae;
		--card-border: rgba(245, 241, 232, 0.13);
		--card-surface: #192a32;
		--card-hover: #20343c;

		position: relative;
		display: flex;
		min-width: 0;
		min-height: 245px;
		flex-direction: column;
		justify-content: space-between;
		padding: 23px;
		overflow: hidden;

		border: 1px solid var(--card-border);
		background: var(--card-surface);
		color: var(--card-text);

		text-decoration: none;

		transition:
			background-color 0.25s ease,
			border-color 0.25s ease;
	}

	:global([data-theme='light']) .subject-card {
		--card-text: #172630;
		--card-muted: #737f82;
		--card-border: rgba(16, 24, 32, 0.14);
		--card-surface: #fffdf8;
		--card-hover: #f0e9db;
	}

	.card-top,
	.card-bottom {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
	}

	.card-number {
		color: var(--card-muted);
		font-size: 10px;
		font-weight: 500;
		letter-spacing: 1.5px;
		font-variant-numeric: tabular-nums;
	}

	.card-arrow {
		color: var(--accent);
		font-size: 19px;
		transition: transform 0.25s ease;
	}

	.card-main {
		display: flex;
		min-width: 0;
		flex-direction: column;
		gap: 17px;
		margin-top: 22px;
	}

	.subject-icon {
		display: flex;
		min-height: 43px;
		align-items: center;
		color: var(--accent);
		font-family: var(--font-display);
		font-size: 38px;
		line-height: 1;
	}

	.card-content {
		min-width: 0;
	}

	.subject-category {
		display: block;
		color: var(--card-muted);
		font-size: 10px;
		font-weight: 500;
		letter-spacing: 0.5px;
		line-height: 1.5;
	}

	.card-content h3 {
		margin: 7px 0 0;
		color: var(--card-text);
		font-family: var(--font-display);
		font-size: clamp(18px, 2vw, 21px);
		font-weight: 400;
		line-height: 1.35;
		overflow-wrap: anywhere;
	}

	.card-bottom {
		min-width: 0;
		margin-top: 25px;
		padding-top: 15px;
		border-top: 1px solid var(--card-border);

		color: var(--card-muted);
		font-size: 9px;
		font-weight: 600;
		letter-spacing: 1.2px;
		line-height: 1.5;
	}

	.card-bottom > span:first-child {
		min-width: 0;
		overflow-wrap: anywhere;
	}

	.bottom-arrow {
		flex-shrink: 0;
		color: var(--accent);
		font-size: 15px;
	}

	.available-card:hover {
		border-color: var(--accent);
		background: var(--card-hover);
	}

	.available-card:hover .card-arrow {
		transform: translate(2px, -2px);
	}

	.available-card:focus-visible {
		outline: 2px solid var(--accent);
		outline-offset: 4px;
	}

	.unavailable-card {
		opacity: 0.68;
		cursor: default;
	}

	@media (max-width: 650px) {
		.subject-card {
			min-height: 215px;
			padding: 20px;
		}

		.card-main {
			gap: 13px;
			margin-top: 17px;
		}

		.subject-icon {
			min-height: 37px;
			font-size: 34px;
		}

		.card-content h3 {
			font-size: 20px;
		}

		.card-bottom {
			margin-top: 20px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.subject-card,
		.card-arrow {
			transition: none;
		}
	}
</style>