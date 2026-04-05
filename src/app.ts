import express from 'express';
import { config } from '@/config';
import { buildResponse } from '@/utils';
import { ResponseStatus } from '@/types';

export function createApp(): express.Application {
    const app = express();

    // Middleware
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));

    // Request logging middleware
    app.use((req: any, res: any, next: any) => {
        console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
        next();
    });

    // Health check route
    app.get('/health', (req: any, res: any) => {
        const healthData = {
            uptime: process.uptime(),
            environment: config.app.env
        };
        res.json(buildResponse(ResponseStatus.OK, healthData, 'Server is healthy', req.path));
    });

    // 404 handler
    app.use((req: any, res: any) => {
        res.status(404).json(buildResponse(ResponseStatus.NOT_FOUND, undefined, 'Route not found', req.path));
    });

    return app;
}

export default createApp;
