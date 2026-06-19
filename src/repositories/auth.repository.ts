import { 
  getAuth, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
  User as FirebaseUser
} from 'firebase/auth';
import { app } from '../lib/firebase/config';

export class AuthRepository {
  private auth = getAuth(app);
  private googleProvider = new GoogleAuthProvider();

  getAuthInstance() {
    return this.auth;
  }

  async loginWithEmail(email: string, password: string): Promise<FirebaseUser> {
    const userCredential = await signInWithEmailAndPassword(this.auth, email, password);
    return userCredential.user;
  }

  async registerWithEmail(email: string, password: string): Promise<FirebaseUser> {
    const userCredential = await createUserWithEmailAndPassword(this.auth, email, password);
    return userCredential.user;
  }

  async loginWithGoogle(): Promise<FirebaseUser> {
    const userCredential = await signInWithPopup(this.auth, this.googleProvider);
    return userCredential.user;
  }

  async logout(): Promise<void> {
    await signOut(this.auth);
  }
}

export const authRepository = new AuthRepository();
