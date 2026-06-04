import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch }) => {
	const token = import.meta.env.VITE_PUBLIC_GITHUB_TOKEN;

	const headers: Record<string, string> = {
		accept: 'application/vnd.github.v3+json'
	};

	if (token) {
		headers['Authorization'] = `Bearer ${token}`;
	}

	try {
		const response = await fetch(
			'https://api.github.com/users/aditya27t/repos?sort=updated&per_page=6',
			{ headers }
		);

		if (!response.ok) {
			console.warn('Failed to fetch repositories:', response.statusText);
			return { repos: [] };
		}

		const repos = await response.json();
		return { repos };
	} catch (error) {
		console.error('Error fetching repositories:', error);
		return { repos: [] };
	}
};
