export type User = {
  id: string;
  email: string;
  username: string;
  name: string;
  avatar_url?: string | null;
  is_active?: boolean;
};
