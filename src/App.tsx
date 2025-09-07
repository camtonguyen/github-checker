import { useState, useMemo, useCallback } from 'react';
import { Search, User } from 'lucide-react';
import {
  Header,
  TechStackAnalysis,
  UserCard,
  RepositoryStats,
  ErrorBoundary,
  UserCardSkeleton,
} from './components';
import { techPatterns } from './utils/constants';
import { fetchUserData, fetchRepositories } from './utils/fetchApi';
import type { UserData, RepoData, TechStack } from './types';
import { useDebouncedCallback } from 'use-debounce';
import { sanitizeUsername } from './utils/constants';

const App = () => {
  const [username, setUsername] = useState('');
  const [userData, setUserData] = useState<UserData | null>(null);
  const [repositories, setRepositories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Analyze tech stack from repositories
  const analyzeTechStack = (repos: RepoData[]) => {
    const languageStats: Record<string, number> = {};
    const frameworks = new Set<string>();

    repos.forEach((repo) => {
      // Count languages
      if (repo.language) {
        languageStats[repo.language] = (languageStats[repo.language] || 0) + 1;
      }

      // Detect frameworks and tools based on repo names and descriptions
      const repoText = `${repo.name} ${repo.description || ''}`.toLowerCase();

      Object.entries(techPatterns).forEach(([tech, pattern]) => {
        if (pattern.test(repoText)) {
          frameworks.add(tech);
        }
      });
    });

    return {
      languages: languageStats,
      frameworks: Array.from(frameworks),
      totalRepos: repos.length,
      publicRepos: repos.filter((repo) => !repo.private).length,
    } as TechStack;
  };

  // Handle search
  const handleSearch = useCallback(async () => {
    if (!username) {
      setError('Please enter a GitHub username');
      return;
    }

    setLoading(true);
    setError('');
    setUserData(null);
    setRepositories([]);

    try {
      // Wait for both queries to complete
      const [userResult, reposResult] = await Promise.all([
        fetchUserData(username),
        fetchRepositories(username),
      ]);

      setUserData(userResult);
      setRepositories(reposResult);
    } catch (err: Error | unknown) {
      setError(
        err instanceof Error ? err.message : 'An unknown error occurred'
      );
    } finally {
      setLoading(false);
    }
  }, [username]);

  const debouncedSearch = useDebouncedCallback(handleSearch, 500);
  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      debouncedSearch();
    }
  };

  // Memoize expensive calculations
  const techStackData = useMemo(() => {
    if (repositories.length === 0) return null;
    return analyzeTechStack(repositories);
  }, [repositories]);

  return (
    <ErrorBoundary>
      <main className='min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900 p-6'>
        <div className='max-w-6xl mx-auto'>
          {/* Header */}
          <Header />

          {/* Search Section */}
          <div className='bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-8 border border-white/20'>
            <div className='flex gap-4 items-center'>
              <div className='flex-1 relative'>
                <User className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5' />
                <input
                  type='text'
                  placeholder='Enter GitHub username (e.g., octocat)'
                  className='w-full pl-10 pr-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent'
                  value={username}
                  onChange={(e) =>
                    setUsername(sanitizeUsername(e.target.value))
                  }
                  onKeyDown={handleKeyDown}
                />
              </div>
              <button
                onClick={handleSearch}
                disabled={loading}
                className='px-6 cursor-pointer py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 text-white rounded-lg font-medium transition-colors flex items-center gap-2'
              >
                {loading ? (
                  <div className='w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin' />
                ) : (
                  <Search className='w-5 h-5' />
                )}
                {loading ? 'Analyzing...' : 'Analyze'}
              </button>
            </div>
            {error && (
              <p className='mt-3 text-red-400 flex items-center gap-2'>
                <span className='w-2 h-2 bg-red-400 rounded-full'></span>
                {error}
              </p>
            )}
          </div>

          {/* User Profile Section */}
          {loading && <UserCardSkeleton />}
          {userData && !loading && <UserCard userData={userData} />}

          {/* Tech Stack Analysis */}
          {techStackData && Object.keys(techStackData).length > 0 && (
            <TechStackAnalysis {...techStackData} />
          )}

          {/* Repository Stats */}
          {repositories.length > 0 && techStackData && (
            <RepositoryStats {...techStackData} />
          )}
        </div>
      </main>
    </ErrorBoundary>
  );
};

export default App;
