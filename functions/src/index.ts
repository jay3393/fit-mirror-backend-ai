// FitMirror Backend API - Main Entry Point
import express, { Express } from 'express';
import * as functions from 'firebase-functions';

// DAO Layer
import { daoFactory } from './dao';

// Services
import {
    AvatarService,
    WearService,
    GenerateService,
    mockAIService
} from './services';

// Routes
import {
    createAvatarRoutes,
    createWearRoutes,
    createGenerateRoutes
} from './routes';

// Middleware
import { errorHandler, notFoundHandler } from './middleware';

// Initialize Express app
const app: Express = express();

// Middleware
app.use(express.json({ limit: '10mb' })); // Support large base64 images
app.use(express.urlencoded({ extended: true }));

// CORS for Chrome extension and webapp
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');

    if (req.method === 'OPTIONS') {
        res.sendStatus(200);
        return;
    }
    next();
});

// Health check endpoint
app.get('/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Initialize services with DAO factory
const avatarService = new AvatarService(daoFactory.avatarDao);
const wearService = new WearService(daoFactory.wearDao);
const generateService = new GenerateService(
    daoFactory.generationDao,
    mockAIService,
    avatarService,
    wearService
);

// Register routes
app.use(createAvatarRoutes(avatarService));
app.use(createWearRoutes(wearService));
app.use(createGenerateRoutes(generateService));

// Error handling
app.use(notFoundHandler);
app.use(errorHandler);

// Export for Firebase Functions
export const api = functions.https.onRequest(app);

// For local development without Firebase
const PORT = process.env.PORT || 3000;
if (process.env.NODE_ENV !== 'production') {
    app.listen(PORT, () => {
        console.log(`🚀 FitMirror API running on http://localhost:${PORT}`);
        console.log('Available endpoints:');
        console.log('  POST   /upload/avatar');
        console.log('  POST   /upload/wear');
        console.log('  POST   /generate');
        console.log('  GET    /:userId/avatars');
        console.log('  DELETE /:userId/avatars/:avatarId');
        console.log('  GET    /:userId/wardrobe');
        console.log('  DELETE /:userId/wardrobe/:wearId');
        console.log('  GET    /health');
    });
}
