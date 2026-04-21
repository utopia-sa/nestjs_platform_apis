import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';

/**
 * Interceptor to fix nested form-data keys for files.
 * Some form-data interceptors don't correctly reconstruct nested objects for file fields.
 * This interceptor moves keys like "businessProfile[certificate]" into request.body.businessProfile.certificate.
 */
@Injectable()
export class NestedFormDataInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();

    if (request.body) {
      Object.keys(request.body).forEach((key) => {
        // Matches keys like "parent[child]"
        const match = key.match(/^([^\[]+)\[([^\]]+)\]$/);
        if (match) {
          const [, parent, child] = match;
          if (!request.body[parent]) {
            request.body[parent] = {};
          }
          // Only move if it's not already there (to avoid overwriting if already reconstructed)
          if (request.body[parent][child] === undefined) {
            request.body[parent][child] = request.body[key];
            delete request.body[key];
          }
        }
      });
    }

    return next.handle();
  }
}
