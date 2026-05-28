import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ fetch }) => {
	const token = import.meta.env.VITE_PUBLIC_GITHUB_TOKEN;

	const headers: Record<string, string> = {
		accept: 'application/vnd.github.v3+json'
	};

	if (token) {
		headers['Authorization'] = `Bearer ${token}`;
	}

	const response = await fetch(
		'https://api.github.com/users/aditya27t/repos?sort=updated&per_page=6',
		{ headers }
	);

	if (!response.ok) {
		throw new Error('Failed to fetch repositories');
	}

	const repos = await response.json();

	return {
		repos
	};
};
