import { User as FirebaseUser } from 'firebase/auth';

export interface AuthCredentials {
  usernameOrEmail: string;
  password?: string;
}

export interface AuthResponse {
  success: boolean;
  user?: FirebaseUser;
  error?: string;
}
