import { 
  getAuth, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut,
  GoogleAuthProvider,
  signInWithPopup
} from 'firebase/auth';
import { collection, query, where, getDocs, limit } from 'firebase/firestore';
import { app, db } from '../lib/firebase/config';
import { AuthCredentials, AuthResponse } from '../types/auth';

export interface IAuthRepository {
  signUp(credentials: AuthCredentials): Promise<AuthResponse>;
  signIn(credentials: AuthCredentials): Promise<AuthResponse>;
}

export class AuthRepository implements IAuthRepository {
  private auth = getAuth(app);
  private googleProvider = new GoogleAuthProvider();

  getAuthInstance() {
    return this.auth;
  }

  async signUp({ usernameOrEmail, password }: AuthCredentials): Promise<AuthResponse> {
    try {
      if (!password) {
        return { success: false, error: "Password is required for sign up." };
      }
      const userCredential = await createUserWithEmailAndPassword(this.auth, usernameOrEmail, password);
      return { success: true, user: userCredential.user };
    } catch (err: any) {
      return { success: false, error: err.code || err.message || "Network connection timeout. Please try again." };
    }
  }

  async signIn({ usernameOrEmail, password }: AuthCredentials): Promise<AuthResponse> {
    try {
      if (!password) {
        return { success: false, error: "Password is required for sign in." };
      }

      let emailToUse = usernameOrEmail;

      // If it's a username (no @ symbol), we resolve it to an email
      if (!usernameOrEmail.includes('@')) {
        const usersRef = collection(db, 'users');
        const q = query(usersRef, where('username', '==', usernameOrEmail), limit(1));
        const querySnapshot = await getDocs(q);

        if (querySnapshot.empty) {
          return { success: false, error: "Username not found." };
        }

        const userDoc = querySnapshot.docs[0].data();
        if (!userDoc.email) {
           return { success: false, error: "No email associated with this username." };
        }
        
        emailToUse = userDoc.email;
      }

      const userCredential = await signInWithEmailAndPassword(this.auth, emailToUse, password);
      return { success: true, user: userCredential.user };
    } catch (err: any) {
      return { success: false, error: err.code || err.message || "Network connection timeout. Please try again." };
    }
  }

  async loginWithGoogle(): Promise<AuthResponse> {
    try {
      const userCredential = await signInWithPopup(this.auth, this.googleProvider);
      return { success: true, user: userCredential.user };
    } catch (err: any) {
       return { success: false, error: err.code || err.message || "Network connection timeout. Please try again." };
    }
  }

  async logout(): Promise<void> {
    await signOut(this.auth);
  }
}

export const authRepository = new AuthRepository();
