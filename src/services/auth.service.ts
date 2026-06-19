import { authRepository } from '../repositories/auth.repository';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { db } from '../lib/firebase/config';
import { UserDocument } from '../types/models/user.model';
import { User as FirebaseUser } from 'firebase/auth';

export class AuthService {
  // We use this to map raw Firebase errors into user-friendly ones
  private handleFirebaseError(error: any): Error {
    const code = error.code || 'unknown';
    switch (code) {
      case 'auth/user-not-found':
      case 'auth/wrong-password':
      case 'auth/invalid-credential':
        return new Error('Invalid email or password.');
      case 'auth/email-already-in-use':
        return new Error('An account with this email already exists.');
      case 'auth/weak-password':
        return new Error('Password must be at least 6 characters.');
      default:
        console.error('Firebase Auth Error:', error);
        return new Error('An unexpected error occurred. Please try again.');
    }
  }

  private async syncUserProfile(user: FirebaseUser): Promise<void> {
    const userRef = doc(db, 'users', user.uid);
    const snap = await getDoc(userRef);

    if (!snap.exists()) {
      const newUser: Omit<UserDocument, 'id'> = {
        displayName: user.displayName || 'New User',
        username: `user_${user.uid.substring(0, 6)}`,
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

  async login(email: string, password: string) {
    try {
      const user = await authRepository.loginWithEmail(email, password);
      await this.syncUserProfile(user);
    } catch (err) {
      throw this.handleFirebaseError(err);
    }
  }

  async register(email: string, password: string) {
    try {
      const user = await authRepository.registerWithEmail(email, password);
      await this.syncUserProfile(user);
    } catch (err) {
      throw this.handleFirebaseError(err);
    }
  }

  async loginWithGoogle() {
    try {
      const user = await authRepository.loginWithGoogle();
      await this.syncUserProfile(user);
    } catch (err) {
      throw this.handleFirebaseError(err);
    }
  }

  async logout() {
    await authRepository.logout();
  }
}

export const authService = new AuthService();
