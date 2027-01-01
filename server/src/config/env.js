import 'dotenv/config';
for (const k of ['MONGODB_URI', 'JWT_SECRET', 'DEMO_PASSWORD'])
  if (!process.env[k]) throw new Error(`Missing env variable: ${k}`);
export const env = process.env;
