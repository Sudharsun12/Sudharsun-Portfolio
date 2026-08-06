import { useState, useEffect } from 'react';
import { githubFallback } from '../data/githubDataFallback';

export function useGitHubData(username = 'Sudharsun12') {
  const [data, setData] = useState({
    user: githubFallback.user,
    repos: githubFallback.repositories,
    languages: githubFallback.languages,
    totalStars: 61,
    loading: true,
    error: null
  });

  useEffect(() => {
    async function fetchGitHubProfile() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`),
          fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`)
        ]);

        if (!userRes.ok || !reposRes.ok) {
          throw new Error('GitHub API rate limited or unreachable');
        }

        const userData = await userRes.json();
        const reposData = await reposRes.json();

        // Calculate total stars
        const totalStars = reposData.reduce((acc, repo) => acc + (repo.stargazers_count || 0), 0);

        // Language distribution count
        const langMap = {};
        let totalCount = 0;
        reposData.forEach(repo => {
          if (repo.language) {
            langMap[repo.language] = (langMap[repo.language] || 0) + 1;
            totalCount++;
          }
        });

        const langColors = {
          Python: '#3572A5',
          JavaScript: '#F7DF1E',
          HTML: '#E34F26',
          CSS: '#563D7C',
          TypeScript: '#3178C6',
          SQL: '#00758F'
        };

        const languages = Object.keys(langMap).map(lang => ({
          name: lang,
          percentage: totalCount > 0 ? Math.round((langMap[lang] / totalCount) * 100) : 0,
          color: langColors[lang] || '#3B82F6'
        })).sort((a, b) => b.percentage - a.percentage);

        // Select top featured repositories
        const sortedRepos = [...reposData].sort((a, b) => (b.stargazers_count || 0) - (a.stargazers_count || 0)).slice(0, 6);

        setData({
          user: userData,
          repos: sortedRepos.length > 0 ? sortedRepos : githubFallback.repositories,
          languages: languages.length > 0 ? languages : githubFallback.languages,
          totalStars: totalStars || 61,
          loading: false,
          error: null
        });
      } catch (err) {
        console.warn("Using fallback GitHub data due to:", err.message);
        setData({
          user: githubFallback.user,
          repos: githubFallback.repositories,
          languages: githubFallback.languages,
          totalStars: 61,
          loading: false,
          error: err.message
        });
      }
    }

    fetchGitHubProfile();
  }, [username]);

  return data;
}
