import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { CoursEtudiant } from '../../cours-etudiants/entities/cours-etudiant.entity';

@Entity('cours')
export class Cours {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ example: 'INF101' })
  @Column({ length: 20, unique: true })
  code: string;

  @ApiProperty({ example: 'Bases de données' })
  @Column({ length: 150 })
  titre: string;

  @ApiPropertyOptional({
    type: String,
    nullable: true,
    example: 'Modèle relationnel et SQL',
  })
  @Column({ type: 'text', nullable: true })
  description: string | null;

  /** Un cours possède plusieurs inscriptions (1 -> *). */
  @ApiPropertyOptional({ type: () => [CoursEtudiant] })
  @OneToMany(() => CoursEtudiant, (inscription) => inscription.cours)
  coursEtudiants?: CoursEtudiant[];
}
