import { getAnalytics, isSupported, logEvent, Analytics } from 'firebase/analytics';
import { app } from '../lib/firebase/config';

export class AnalyticsRepository {
  private analytics: Analytics | null = null;
  private initializationPromise: Promise<void> | null = null;

  constructor() {
    this.init();
  }

  private init() {
    if (typeof window !== 'undefined' && !this.initializationPromise) {
      this.initializationPromise = isSupported().then(supported => {
        if (supported) {
          this.analytics = getAnalytics(app);
        }
      });
    }
  }

  async logCustomEvent(eventName: string, params?: Record<string, any>): Promise<void> {
    if (typeof window === 'undefined') return; // Server-side guard
    
    if (this.initializationPromise) {
      await this.initializationPromise;
    }

    if (this.analytics) {
      logEvent(this.analytics, eventName, params);
    } else {
      console.warn('Firebase Analytics not supported or not initialized.');
    }
  }
}

export const analyticsRepository = new AnalyticsRepository();
