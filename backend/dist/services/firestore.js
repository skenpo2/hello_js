"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDb = getDb;
const app_1 = require("firebase-admin/app");
const firestore_1 = require("firebase-admin/firestore");
const config_1 = require("../config");
const logger_1 = require("../logger");
let initialized = false;
function initFirebase() {
    if (initialized)
        return;
    try {
        if (config_1.config.firebase.serviceAccountBase64) {
            const json = Buffer.from(config_1.config.firebase.serviceAccountBase64, 'base64').toString('utf8');
            const serviceAccount = JSON.parse(json);
            (0, app_1.initializeApp)({ credential: (0, app_1.cert)(serviceAccount) });
            initialized = true;
            logger_1.logger.info('Firebase initialized with service account (base64)');
            return;
        }
        if (config_1.config.firebase.clientEmail && config_1.config.firebase.privateKey && config_1.config.firebase.projectId) {
            (0, app_1.initializeApp)({
                credential: (0, app_1.cert)({
                    clientEmail: config_1.config.firebase.clientEmail,
                    privateKey: config_1.config.firebase.privateKey,
                    projectId: config_1.config.firebase.projectId,
                }),
            });
            initialized = true;
            logger_1.logger.info('Firebase initialized with explicit credentials');
            return;
        }
        (0, app_1.initializeApp)({ credential: (0, app_1.applicationDefault)() });
        initialized = true;
        logger_1.logger.info('Firebase initialized with application default credentials');
    }
    catch (err) {
        logger_1.logger.error({ err }, 'Failed to initialize Firebase');
        throw err;
    }
}
function getDb() {
    initFirebase();
    return (0, firestore_1.getFirestore)();
}
