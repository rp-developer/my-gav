import { createApp } from '@/app';
import { config } from '@/config';

async function bootstrap(): Promise<void> {
    const app: any = createApp();
    const port = config.app.port;
    const env = config.app.env;

    app.listen(port, () => {
        console.log(`[+] Server running in ${env} mode`);
    });
}

bootstrap().catch((error) => {
    console.error('Failed to start server:', error);
    process.exit(1);
});
