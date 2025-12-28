import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as firebaseAdmin from 'firebase-admin';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Initialize Firebase Admin
  // It will check GOOGLE_APPLICATION_CREDENTIALS env var by default
  try {
    firebaseAdmin.initializeApp();
  } catch (error) {
    console.log('Firebase Admin init skipped or failed (expected if no creds provided yet)');
  }

  await app.listen(3001); // Port 3001 for API to avoid conflict with Next.js (3000)
}
bootstrap();
