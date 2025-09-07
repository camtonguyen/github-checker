// GitHub API base URL
const GITHUB_API_BASE = 'https://api.github.com';

// Add request headers for better caching
const defaultHeaders = {
  Accept: 'application/vnd.github.v3+json',
  'User-Agent': 'github-checker-app',
};

export const fetchUserData = async (username: string) => {
  const response = await fetch(`${GITHUB_API_BASE}/users/${username}`, {
    headers: defaultHeaders,
  });
  if (!response.ok) {
    throw new Error('User not found');
  }
  return response.json();
};

export const fetchRepositories = async (username: string) => {
  const response = await fetch(
    `${GITHUB_API_BASE}/users/${username}/repos?per_page=100&sort=updated`
  );
  if (!response.ok) {
    throw new Error('Failed to fetch repositories');
  }
  return response.json();
};
