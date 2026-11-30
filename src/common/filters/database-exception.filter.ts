import { ArgumentsHost, Catch, ConflictException } from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';
import { QueryFailedError } from 'typeorm';

/** Traduit les violations de contraintes SQL en réponses HTTP 409. */
@Catch(QueryFailedError)
export class DatabaseExceptionFilter extends BaseExceptionFilter {
  catch(exception: QueryFailedError, host: ArgumentsHost): void {
    const { code } = exception.driverError as Error & { code?: string };

    if (code === 'SQLITE_CONSTRAINT_UNIQUE') {
      return super.catch(
        new ConflictException('Cette ressource existe déjà'),
        host,
      );
    }
    if (code === 'SQLITE_CONSTRAINT_FOREIGNKEY') {
      return super.catch(
        new ConflictException('Référence vers une ressource inexistante'),
        host,
      );
    }
    super.catch(exception, host);
  }
}
