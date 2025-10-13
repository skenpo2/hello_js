export type Env = {
  NODE_ENV: 'development' | 'production' | 'test';
  PORT: number;
  TELEGRAM_BOT_TOKEN: string;
  WHATSAPP_TOKEN: string;
  WHATSAPP_PHONE_NUMBER_ID: string;
  WHATSAPP_API_VERSION: string; // e.g. v20.0
  WHATSAPP_VERIFY_TOKEN: string;
  FIREBASE_PROJECT_ID: string;
  FIREBASE_CLIENT_EMAIL: string;
  FIREBASE_PRIVATE_KEY: string; // with \n escaped or real newlines
};

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value || value.trim() === '') {
    throw new Error(`Missing required env var: ${name}`);
  }
  return value;
}

export function getEnv(): Env {
  const envVar = (name: string, fallback?: string) => {
    const v = process.env[name] ?? fallback;
    if (v === undefined || v === '') {
      throw new Error(`Missing required env var: ${name}`);
    }
    return v;
  };

  const privateKeyRaw = envVar('FIREBASE_PRIVATE_KEY');
  const privateKey = privateKeyRaw.replace(/\\n/g, '\n');

  return {
    NODE_ENV: (process.env.NODE_ENV as Env['NODE_ENV']) ?? 'development',
    PORT: Number(process.env.PORT ?? 4000),
    TELEGRAM_BOT_TOKEN: envVar('TELEGRAM_BOT_TOKEN'),
    WHATSAPP_TOKEN: envVar('WHATSAPP_TOKEN'),
    WHATSAPP_PHONE_NUMBER_ID: envVar('WHATSAPP_PHONE_NUMBER_ID'),
    WHATSAPP_API_VERSION: process.env.WHATSAPP_API_VERSION ?? 'v20.0',
    WHATSAPP_VERIFY_TOKEN: envVar('WHATSAPP_VERIFY_TOKEN'),
    FIREBASE_PROJECT_ID: envVar('FIREBASE_PROJECT_ID'),
    FIREBASE_CLIENT_EMAIL: envVar('FIREBASE_CLIENT_EMAIL'),
    FIREBASE_PRIVATE_KEY: privateKey,
  };
}
