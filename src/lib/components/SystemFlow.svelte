<script lang="ts">
	import { onMount } from 'svelte';

	let flow: HTMLDivElement;
	let flowing = $state(false);

	onMount(() => {
		if (
			window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
			!('IntersectionObserver' in window)
		) {
			flowing = true;
			return;
		}
		const observer = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				flowing = true;
				observer.disconnect();
			},
			{ threshold: 0.4 }
		);
		observer.observe(flow);
		return () => observer.disconnect();
	});
</script>

<div class="flow" class:flowing bind:this={flow} role="list" aria-label="Alur sistem">
	<span class="node" role="listitem"><span class="num">01</span> Sensor &amp; perangkat</span>
	<span class="bridge" aria-hidden="true"></span>
	<span class="node" role="listitem"><span class="num">02</span> Backend &amp; data</span>
	<span class="bridge" aria-hidden="true"></span>
	<span class="node" role="listitem"><span class="num">03</span> Model vision</span>
</div>

<style>
	.flow {
		display: flex;
		align-items: center;
	}

	.node {
		display: inline-flex;
		align-items: baseline;
		gap: 0.45rem;
		padding: 0.55rem 0.7rem;
		border: 1px solid var(--color-line);
		border-radius: 2px;
		background: var(--color-surface);
		font-size: 0.82rem;
		font-weight: 500;
		white-space: nowrap;
	}

	.bridge {
		flex: 1;
		min-width: 16px;
		height: 1px;
		background: var(--color-line-2);
	}

	@media (max-width: 600px) {
		.flow {
			flex-direction: column;
			align-items: stretch;
			gap: 0.45rem;
		}

		.bridge {
			display: none;
		}
	}

	@media (prefers-reduced-motion: no-preference) {
		.bridge {
			transform: scaleX(0);
			transform-origin: left center;
			transition: transform 0.7s var(--ease-soft);
		}

		.bridge:nth-child(4) {
			transition-delay: 0.16s;
		}

		.flowing .bridge {
			transform: scaleX(1);
		}

		.node {
			animation: flow-float 2.4s ease-in-out 2 alternate;
			animation-play-state: paused;
		}

		.node:last-child {
			animation-direction: alternate-reverse;
		}

		.flowing .node {
			animation-play-state: running;
		}

		@keyframes flow-float {
			0%,
			100% {
				transform: translateY(0);
			}
			35% {
				transform: translateY(-5px);
			}
			70% {
				transform: translateY(5px);
			}
		}
	}
</style>
