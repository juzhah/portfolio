export interface WorkData {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  liveUrl: string;
  githubUrl: string;
  content: string;
}

export interface WorkCardData {
  id: number;
  title: string;
  image: string;
  categories: string[];
  slug: string;
}
