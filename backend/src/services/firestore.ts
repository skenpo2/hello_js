import { initializeApp, applicationDefault, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { config } from '../config';
import { logger } from '../logger';

let initialized = false;

function initFirebase() {
  if (initialized) return;

  try {
    if (config.firebase.serviceAccountBase64) {
      const json = Buffer.from(config.firebase.serviceAccountBase64, 'base64').toString('utf8');
      const serviceAccount = JSON.parse(json);
      initializeApp({ credential: cert(serviceAccount) });
      initialized = true;
      logger.info('Firebase initialized with service account (base64)');
      return;
    }

    if (config.firebase.clientEmail && config.firebase.privateKey && config.firebase.projectId) {
      initializeApp({
        credential: cert({
          clientEmail: config.firebase.clientEmail,
          privateKey: config.firebase.privateKey,
          projectId: config.firebase.projectId,
        }),
      });
      initialized = true;
      logger.info('Firebase initialized with explicit credentials');
      return;
    }

    initializeApp({ credential: applicationDefault() });
    initialized = true;
    logger.info('Firebase initialized with application default credentials');
  } catch (err) {
    logger.error({ err }, 'Failed to initialize Firebase');
    throw err;
  }
}

export function getDb() {
  initFirebase();
  return getFirestore();
}
