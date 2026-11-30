import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
} from 'typeorm';
import { Cours } from '../../cours/entities/cours.entity';
import { Etudiant } from '../../etudiants/entities/etudiant.entity';

/**
 * Classe d'association : remplace la relation many-to-many Etudiant <-> Cours
 * par deux relations many-to-one, et porte l'attribut "date".
 */
@Entity('cours_etudiant')
@Unique('UQ_cours_etudiant', ['etudiantId', 'coursId'])
export class CoursEtudiant {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ example: '2026-11-30', format: 'date' })
  @Column({ type: 'date' })
  date: string;

  @ApiProperty({ example: 1 })
  @Column()
  etudiantId: number;

  @ApiProperty({ example: 1 })
  @Column()
  coursId: number;

  @ApiPropertyOptional({ type: () => Etudiant })
  @ManyToOne(() => Etudiant, (etudiant) => etudiant.coursEtudiants, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'etudiantId' })
  etudiant?: Etudiant;

  @ApiPropertyOptional({ type: () => Cours })
  @ManyToOne(() => Cours, (cours) => cours.coursEtudiants, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'coursId' })
  cours?: Cours;
}
