import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { buildTypeOrmOptions, DEFAULT_DATABASE_PATH } from './typeorm.config';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) =>
        buildTypeOrmOptions(
          config.get<string>('DATABASE_PATH', DEFAULT_DATABASE_PATH),
        ),
    }),
  ],
})
export class DatabaseModule {}
