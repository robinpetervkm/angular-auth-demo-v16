export interface User {
  username: string;
  role: 'USER' | 'ADMIN';
  token: string;
  refreshToken?: string;
}

export interface AuthResponse {
  token: string;
  refreshToken: string;
  user: User;
}
