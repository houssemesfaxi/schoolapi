import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { setupApp } from './app.setup';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  setupApp(app);

  const port = app.get(ConfigService).get<string>('PORT', '3000');
  await app.listen(port);
  new Logger('Bootstrap').log(`Swagger : http://localhost:${port}/api/docs`);
}
void bootstrap();
