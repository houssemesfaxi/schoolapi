import { Transform } from 'class-transformer';

/** Supprime les espaces en début et fin de chaîne avant la validation. */
export const Trim = () =>
  Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  );
