import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsISO8601, IsPositive, Matches } from 'class-validator';

export class CreateCoursEtudiantDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  @IsPositive()
  etudiantId: number;

  @ApiProperty({ example: 1 })
  @IsInt()
  @IsPositive()
  coursId: number;

  @ApiProperty({ example: '2026-11-30', format: 'date' })
  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'date doit être au format AAAA-MM-JJ',
  })
  @IsISO8601({ strict: true }, { message: 'date doit être une date valide' })
  date: string;
}
