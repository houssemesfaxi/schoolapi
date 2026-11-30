import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { CoursEtudiant } from '../../cours-etudiants/entities/cours-etudiant.entity';

@Entity('etudiant')
export class Etudiant {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ example: 'Ben Ali' })
  @Column({ length: 100 })
  nom: string;

  @ApiProperty({ example: 'Amira' })
  @Column({ length: 100 })
  prenom: string;

  @ApiProperty({ example: 'amira.benali@example.com' })
  @Column({ length: 255, unique: true })
  email: string;

  /** Un étudiant possède plusieurs inscriptions (1 -> *). */
  @ApiPropertyOptional({ type: () => [CoursEtudiant] })
  @OneToMany(() => CoursEtudiant, (inscription) => inscription.etudiant)
  coursEtudiants?: CoursEtudiant[];
}
