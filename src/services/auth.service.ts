import { authRepository } from '../repositories/auth.repository';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { db } from '../lib/firebase/config';
import { UserDocument } from '../types/models/user.model';
import { User as FirebaseUser } from 'firebase/auth';
import { AuthValidator } from '../utils/validation';
import { AuthCredentials, AuthResponse } from '../types/auth';

export class AuthService {
  // We use this to map raw Firebase error codes into user-friendly ones
  private mapFirebaseErrorCode(errorCode: string): string {
    switch (errorCode) {
      case 'auth/user-not-found':
      case 'auth/wrong-password':
      case 'auth/invalid-credential':
        return 'Invalid username, email, or password.';
      case 'auth/email-already-in-use':
        return 'An account with this email already exists.';
      case 'auth/weak-password':
        return 'Password must be at least 6 characters.';
      default:
        // Return original error if it's already a friendly message, or generic if it's a code
        if (errorCode.startsWith('auth/')) {
           return 'An unexpected error occurred. Please try again.';
        }
        return errorCode; 
    }
  }

  private async syncUserProfile(user: FirebaseUser, usernameInput?: string): Promise<void> {
    const userRef = doc(db, 'users', user.uid);
    const snap = await getDoc(userRef);

    if (!snap.exists()) {
      // If we provided a specific username during signup (no @), use it. 
      // Otherwise generate one.
      const isCustomUsername = usernameInput && !usernameInput.includes('@');
      const finalUsername = isCustomUsername ? usernameInput : `user_${user.uid.substring(0, 6)}`;

      const newUser: Omit<UserDocument, 'id'> = {
        displayName: user.displayName || 'New User',
        username: finalUsername,
        email: user.email || '',
        role: 'user',
        avatarKey: user.photoURL || undefined,
        createdAt: Date.now(),
        lastActive: Date.now(),
        isBanned: false
      };
      await setDoc(userRef, newUser);
    } else {
      await setDoc(userRef, { lastActive: Date.now() }, { merge: true });
    }
  }

  async handleSignUp(credentials: AuthCredentials): Promise<AuthResponse> {
    const validationCheck = AuthValidator.validateUsernameOrEmail(credentials.usernameOrEmail);
    if (!validationCheck.isValid) return { success: false, error: validationCheck.message };

    const passwordCheck = AuthValidator.validatePassword(credentials.password || '');
    if (!passwordCheck.isValid) return { success: false, error: passwordCheck.message };

    const response = await authRepository.signUp(credentials);
    
    if (!response.success) {
      return { success: false, error: this.mapFirebaseErrorCode(response.error!) };
    }

    try {
      if (response.user) {
         await this.syncUserProfile(response.user, credentials.usernameOrEmail);
      }
      return response;
    } catch (err: any) {
      console.error('Failed to sync user profile:', err);
      return response; 
    }
  }

  async handleSignIn(credentials: AuthCredentials): Promise<AuthResponse> {
    const validationCheck = AuthValidator.validateUsernameOrEmail(credentials.usernameOrEmail);
    if (!validationCheck.isValid) return { success: false, error: validationCheck.message };

    if (!credentials.password) {
      return { success: false, error: "Password field cannot be empty." };
    }

    const response = await authRepository.signIn(credentials);

    if (!response.success) {
      return { success: false, error: this.mapFirebaseErrorCode(response.error!) };
    }

    try {
      if (response.user) {
         await this.syncUserProfile(response.user);
      }
      return response;
    } catch (err: any) {
      console.error('Failed to sync user profile:', err);
      return response;
    }
  }

  async handleGoogleSignIn(): Promise<AuthResponse> {
    const response = await authRepository.loginWithGoogle();
    
    if (!response.success) {
      return { success: false, error: this.mapFirebaseErrorCode(response.error!) };
    }

    try {
      if (response.user) {
         await this.syncUserProfile(response.user);
      }
      return response;
    } catch (err: any) {
      console.error('Failed to sync user profile:', err);
      return response;
    }
  }

  async logout() {
    await authRepository.logout();
  }
}

export const authService = new AuthService();
