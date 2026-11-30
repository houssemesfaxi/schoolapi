import { PartialType } from '@nestjs/swagger';
import { CreateCoursEtudiantDto } from './create-cours-etudiant.dto';

/** Tous les champs deviennent optionnels ; "null" reste refusé. */
export class UpdateCoursEtudiantDto extends PartialType(
  CreateCoursEtudiantDto,
  {
    skipNullProperties: false,
  },
) {}
