import { PartialType } from '@nestjs/swagger';
import { CreateCoursDto } from './create-cours.dto';

/** Tous les champs deviennent optionnels ; "null" reste refusé. */
export class UpdateCoursDto extends PartialType(CreateCoursDto, {
  skipNullProperties: false,
}) {}
