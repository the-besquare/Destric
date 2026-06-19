export type UserRole = 'user' | 'moderator' | 'admin' | 'super_admin' | 'reviewer';

export interface UserDocument {
  id: string;
  displayName: string;
  username: string;
  email: string;
  role: UserRole;
  avatarKey?: string;
  createdAt: number;
  lastActive: number;
  isBanned: boolean;
}
