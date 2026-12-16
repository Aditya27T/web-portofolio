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
			'https://api.github.com/users/aditya27t/repos?sort=updated&per_page=100',
			{ headers }
		);

		if (!response.ok) {
			console.warn('Failed to fetch repositories:', response.statusText);
			return { repos: [] };
		}

		const repos = await response.json();

		const reposWithReadme = await Promise.all(
			repos.map(async (repo: { name: string }) => {
				try {
					const readmeResponse = await fetch(
						`https://api.github.com/repos/aditya27t/${repo.name}/readme`,
						{ headers }
					);

					if (!readmeResponse.ok) {
						return { ...repo, readme: null };
					}

					const readmeData = await readmeResponse.json();
					const readmeContent = atob(readmeData.content.replace(/\n/g, ''));
					return { ...repo, readme: readmeContent };
				} catch {
					return { ...repo, readme: null };
				}
			})
		);

		return { repos: reposWithReadme };
	} catch (error) {
		console.error('Error fetching repositories:', error);
		return { repos: [] };
	}
};
