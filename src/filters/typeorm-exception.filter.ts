import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpStatus,
} from '@nestjs/common';
import { QueryFailedError } from 'typeorm';
import { Response } from 'express';
import { translateColumn } from '../common/constants/db-dictionary';

@Catch(QueryFailedError)
export class TypeOrmExceptionFilter implements ExceptionFilter {
  catch(exception: QueryFailedError, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const message = exception.message;
    const tableName = (exception as any).table || ''; //nombre de la tabla afectada, si está disponible
    const detail = (exception as any).detail || ''; // Detalles específicos de Postgres

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let customMessage = 'Internal server error';

    // Manejo de códigos de error específicos (Postgres)
    const code = (exception as any).code;

    switch (code) {
      case '23505': // Unique violation
        status = HttpStatus.CONFLICT;
        // EXPLICACIÓN DE LA REGEX:
        // Buscamos lo que esté dentro de paréntesis después de "Key ("
        // Ejemplo de entrada: "Key (username)=(admin) already exists."
        const regex = /Key \((.*?)\)=\((.*?)\)/;
        const match = detail.match(regex);

        if (match) {
          // match[1] puede ser "email" o "sucursalId, codigoProducto"
          const campos = match[1].split(',').map((c) => {
            const colClean = c.trim();
            return translateColumn(tableName, colClean);
          });
          const valores = match[2].split(',').map((v) => v.trim());

          if (campos.length > 1) {
            // Caso de clave compuesta
            customMessage = `La combinación de (${campos.join(', ')}) con los valores (${valores.join(', ')}) produjo un registro duplicado.`;
          } else {
            // Caso de columna única
            customMessage = `El valor '${valores[0]}' ya está en uso para el campo '${campos[0]}'`;
          }
        } else {
          customMessage =
            'Registro duplicado: la combinación de datos ya existe.';
        }
        break;
      case '23503': // Foreign key violation
        status = HttpStatus.BAD_REQUEST;
        customMessage = 'Referencia inexistente (Violación de clave foránea)';
        break;
      default:
        customMessage = message;
    }

    response.status(status).json({
      statusCode: status,
      timestamp: new Date().toISOString(),
      message: customMessage,
      error: exception.name,
    });
  }
}
