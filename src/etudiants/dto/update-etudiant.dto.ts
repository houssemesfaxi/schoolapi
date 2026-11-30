import { PartialType } from '@nestjs/swagger';
import { CreateEtudiantDto } from './create-etudiant.dto';

/** Tous les champs deviennent optionnels ; "null" reste refusé. */
export class UpdateEtudiantDto extends PartialType(CreateEtudiantDto, {
  skipNullProperties: false,
}) {}
