import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  });
  app.enableShutdownHooks();
  await app.listen(Number(process.env.PORT || 3000));
}

bootstrap().catch((error: unknown) => {
  console.error('Impossible de démarrer SmartStage :', error);
  process.exitCode = 1;
});
