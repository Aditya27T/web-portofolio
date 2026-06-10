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
		const readmeResponse = await fetch(
			'https://api.github.com/repos/Aditya27T/Aditya27T/readme',
			{ headers }
		);

		if (!readmeResponse.ok) {
			console.warn('Failed to fetch profile README:', readmeResponse.statusText);
			return { profileReadme: null };
		}

		const readmeData = await readmeResponse.json();
		const readmeContent = atob(readmeData.content.replace(/\n/g, ''));
		return { profileReadme: readmeContent };
	} catch (error) {
		console.error('Error fetching profile README:', error);
		return { profileReadme: null };
	}
};