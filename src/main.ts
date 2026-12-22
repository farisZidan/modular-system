// modular-system/src/main.ts
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Request, Response, NextFunction } from 'express';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // 1. Mengaktifkan CORS agar Web React (5173 / 4173) & Flutter Web dapat mengakses API
  app.enableCors({
    origin: '*', // Pada tahap produksi, batasi ke domain web spesifik
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    allowedHeaders: 'Content-Type, Authorization',
  });
  // 2. HTTP Request Logger Middleware (menghasilkan bukti log terminal untuk Modul 6)
  app.use((req: Request, res: Response, next: NextFunction) => {
    const start = Date.now();
    res.on('finish', () => {
      const duration = Date.now() - start;
      console.log(
        `[HTTP] ${new Date().toISOString()} | ${req.method} ${req.originalUrl} -> ${res.statusCode}
(${duration}ms)`,
      );
    });
    next();
  });
  await app.listen(3000);
  console.log('NestJS BFF Server berjalan di http://localhost:3000');
}
void bootstrap();
