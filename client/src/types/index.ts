export type BooksResponse = {
  books: PartialBook[];
  page: number;
  totalPages: number;
  total: number;
};

export type PartialBook = {
  id: number;
  title: string;
  author: string;
  imageUrl: string;
};

export type User = {
  name: string | null;
  email: string | null;
  role: "USER" | "ADMIN" | null;
  id?: number;
};
