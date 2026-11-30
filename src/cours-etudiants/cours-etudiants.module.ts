import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CoursModule } from '../cours/cours.module';
import { EtudiantsModule } from '../etudiants/etudiants.module';
import { CoursEtudiantsController } from './cours-etudiants.controller';
import { CoursEtudiantsService } from './cours-etudiants.service';
import { CoursEtudiant } from './entities/cours-etudiant.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([CoursEtudiant]),
    EtudiantsModule,
    CoursModule,
  ],
  controllers: [CoursEtudiantsController],
  providers: [CoursEtudiantsService],
})
export class CoursEtudiantsModule {}
