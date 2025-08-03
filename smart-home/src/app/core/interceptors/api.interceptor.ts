import type { HttpInterceptorFn } from '@angular/common/http';

export const apiInterceptor: HttpInterceptorFn = (request, next) => {
  const apiRequest = request.clone({
    url: `http://localhost:3004/api/${request.url}`,
  });
  return next(apiRequest);
};
