import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

/** Réglages HTTP partagés par main.ts et les tests e2e. */
export function setupApp(app: INestApplication): void {
  app.setGlobalPrefix('api');
  app.enableShutdownHooks();

  const config = new DocumentBuilder()
    .setTitle('School API')
    .setDescription('CRUD des étudiants, des cours et des inscriptions')
    .setVersion('1.0')
    .build();

  SwaggerModule.setup('api/docs', app, () =>
    SwaggerModule.createDocument(app, config),
  );
}
