type RevealOptions = {
	delay?: number;
	threshold?: number;
};

export function reveal(node: HTMLElement, options: RevealOptions = {}) {
	if (typeof window === 'undefined') return;
	if (!('IntersectionObserver' in window)) return;
	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

	const { delay = 0, threshold = 0.05 } = options;
	if (delay) node.style.setProperty('--reveal-delay', `${delay}ms`);

	node.classList.add('reveal');

	const rect = node.getBoundingClientRect();
	const inView = rect.top < window.innerHeight * 0.95 && rect.bottom > 0;

	if (inView) {
		let inner = 0;
		const outer = requestAnimationFrame(() => {
			inner = requestAnimationFrame(() => node.classList.add('is-in'));
		});
		return {
			destroy() {
				cancelAnimationFrame(outer);
				cancelAnimationFrame(inner);
			}
		};
	}

	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (!entry.isIntersecting) continue;
				node.classList.add('is-in');
				observer.disconnect();
			}
		},
		{ threshold, rootMargin: '0px 0px -6% 0px' }
	);

	observer.observe(node);

	return {
		destroy() {
			observer.disconnect();
		}
	};
}
