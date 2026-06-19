export class StorageService {
  private publicUrl = process.env.NEXT_PUBLIC_R2_PUBLIC_URL || '';

  /**
   * @warning SERVER ACTIONS DISABLED FOR MOBILE CAPACITOR EXPORT
   * This upload logic was migrated away from Next.js Server Actions to support output: 'export'.
   * 
   * TODO: Migrate to Firebase Cloud Function for pre-signed URL generation.
   * Currently mocking the upload response to unblock the static build.
   */
  async uploadFile(file: File, path: string): Promise<string> {
    console.warn('[StorageService] Mocking file upload for mobile export compatibility. Pre-signed URL generation must be migrated to Firebase Cloud Functions.');
    // Mock the successful URL for the client compilation
    return this.getFileUrl(path);
  }

  /**
   * Returns the public URL for a given file path
   */
  getFileUrl(path: string): string {
    return `${this.publicUrl}/${path}`;
  }
}

export const storageService = new StorageService();
