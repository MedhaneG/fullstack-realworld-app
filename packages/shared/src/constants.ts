export const API_ROUTES = {
  ARTICLES: '/articles',
  ARTICLES_FEED: '/articles/feed',
  USERS: '/users',
  USER: '/user',
  PROFILES: '/profiles',
  TAGS: '/tags',
} as const;

export const PAGINATION = { DEFAULT_LIMIT: 10, MAX_LIMIT: 100 } as const;
export const VALIDATION = { MIN_PASSWORD: 8, MAX_TITLE: 150, MAX_BIO: 500 } as const;
