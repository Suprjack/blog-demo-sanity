export interface Article {
  id: number;
  title: string;
  content: string;
  imageUrl: string | null;
  createdAt: string;
}

export interface Admin {
  id: number;
  username: string;
  password: string;
}
