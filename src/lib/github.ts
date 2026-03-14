const GITHUB_USERNAME = "Vedant-ghatole";

export async function getGitHubRepos() {
  const res = await fetch(
    `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=50&sort=updated`,
    { next: { revalidate: 3600 } } // Cache 1 hour
  );
  if (!res.ok) return [];
  return res.json();
}

export async function getGitHubStats() {
  const res = await fetch(
    `https://api.github.com/users/${GITHUB_USERNAME}`,
    { next: { revalidate: 3600 } }
  );
  if (!res.ok) return null;
  return res.json();
}
