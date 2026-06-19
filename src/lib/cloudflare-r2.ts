import { S3Client } from '@aws-sdk/client-s3';

const accountId = process.env.NEXT_PUBLIC_CLOUDFLARE_ACCOUNT_ID;
const accessKeyId = process.env.NEXT_PUBLIC_R2_ACCESS_KEY_ID;
const secretAccessKey = process.env.NEXT_PUBLIC_R2_SECRET_ACCESS_KEY;

if (!accountId || !accessKeyId || !secretAccessKey) {
  console.warn('[Storage] Missing Cloudflare R2 environment variables. Storage functions will fail.');
}

export const r2 = new S3Client({
  region: 'auto',
  endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: accessKeyId || '',
    secretAccessKey: secretAccessKey || '',
  },
});
