
<script lang="ts">
	import katex from 'katex';
	import 'katex/dist/katex.min.css';

	type Props = {
		text: string;
		display?: boolean;
	};

	let { text, display = false }: Props = $props();

	function escapeHtml(value: string): string {
		return value
			.replace(/&/g, '&amp;')
			.replace(/</g, '&lt;')
			.replace(/>/g, '&gt;')
			.replace(/"/g, '&quot;')
			.replace(/'/g, '&#039;');
	}

	function renderMath(value: string): string {
		const pattern = /\\\(([\s\S]+?)\\\)|\\\[([\s\S]+?)\\\]|\$\$([\s\S]+?)\$\$|\$([^\$\n]+?)\$/g;

		let result = '';
		let lastIndex = 0;
		let match: RegExpExecArray | null;

		while ((match = pattern.exec(value)) !== null) {
			result += escapeHtml(value.slice(lastIndex, match.index));

			const expression = match[1] ?? match[2] ?? match[3] ?? match[4];
			const displayMode = match[2] !== undefined || match[3] !== undefined;

			try {
				result += katex.renderToString(expression, {
					displayMode,
					throwOnError: false,
					strict: 'warn',
					output: 'htmlAndMathml'
				});
			} catch {
				result += escapeHtml(match[0]);
			}

			lastIndex = pattern.lastIndex;
		}

		result += escapeHtml(value.slice(lastIndex));

		return result;
	}

	const rendered = $derived(renderMath(text));
</script>

{#if display}
	<div class="math-text math-block">
		{@html rendered}
	</div>
{:else}
	<span class="math-text">
		{@html rendered}
	</span>
{/if}

<style>
	.math-text {
		max-width: 100%;
		color: inherit;
		overflow-wrap: anywhere;
	}

	.math-block {
		width: 100%;
		overflow-x: auto;
		overflow-y: hidden;
		padding: 8px 2px;
		text-align: center;
	}

	.math-text :global(.katex) {
		font-size: 1.04em;
	}

	.math-text :global(.katex-display) {
		margin: 0.65em 0;
		overflow-x: auto;
		overflow-y: hidden;
		padding: 4px 2px;
	}

	@media (max-width: 520px) {
		.math-text :global(.katex) {
			font-size: 0.96em;
		}
	}
</style>
