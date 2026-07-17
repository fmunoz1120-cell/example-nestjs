import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable()
export class TimezoneInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      map((data) => this.transformDates(data)),
    );
  }

  private transformDates(data: any): any {
    if (data === null || data === undefined) return data;

    // Si es una fecha, la transformamos
    if (data instanceof Date) {
      return data.toLocaleString('es-EC', {
        timeZone: 'America/Guayaquil',
        hour12: false, // Formato 24h
      });
    }

    // Si es un arreglo, iteramos
    if (Array.isArray(data)) {
      return data.map((item) => this.transformDates(item));
    }

    // Si es un objeto, recorremos sus propiedades
    if (typeof data === 'object') {
      for (const key of Object.keys(data)) {
        data[key] = this.transformDates(data[key]);
      }
    }

    return data;
  }
}