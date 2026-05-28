import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const token = import.meta.env.VITE_GITHUB_TOKEN;

	if (!token) {
		throw new Error('GitHub token is not defined in environment variables.');
	}

	const response = await fetch(
		'https://api.github.com/users/aditya27t/repos?sort=updated&per_page=6',
		{
			headers: {
				Authorization: `Bearer ${token}`,
				accept: 'application/vnd.github.v3+json'
			}
		}
	);

	if (!response.ok) {
		return { repos: [] };
	}

	const repos = await response.json();

	return { repos };
};
