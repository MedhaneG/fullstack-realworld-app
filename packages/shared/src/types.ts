export interface User {
  id: number;
  email: string;
  username: string;
  bio: string | null;
  image: string | null;
}

export interface Profile extends User {
  following: boolean;
}

export interface Article {
  slug: string;
  title: string;
  description: string;
  body: string;
  tagList: string[];
  createdAt: string;
  updatedAt: string;
  favorited: boolean;
  favoritesCount: number;
  author: Profile;
}

export interface Comment {
  id: number;
  body: string;
  createdAt: string;
  author: Profile;
}

export interface ArticleListResponse {
  articles: Article[];
  articlesCount: number;
}

