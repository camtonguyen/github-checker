export interface UserData {
  avatar_url: string;
  name: string;
  login: string;
  bio: string;
  followers: number;
  following: number;
  public_repos: number;
  location: string;
  html_url: string;
}

export interface RepoData {
  name: string;
  description: string;
  language: string;
  private: boolean;
}

export interface TechStack {
  languages: Record<string, number>;
  frameworks: string[];
  totalRepos: number;
  publicRepos: number;
}

export interface GitHubApiResponse<T> {
  data: T;
  status: number;
  headers: Headers;
}

export interface ApiError {
  message: string;
  status: number;
  type: 'network' | 'api' | 'validation';
}
