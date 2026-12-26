import { HttpInterceptorFn } from '@angular/common/http';

export const mockAuthInterceptor: HttpInterceptorFn = (request, next) => {
  // Header custom solo verso la stessa origine: sulle API esterne causerebbe preflight CORS e fuga di metadati.
  if (/^https?:\/\//i.test(request.url)) {
    return next(request);
  }

  const enrichedRequest = request.clone({
    setHeaders: {
      'X-AirMap-Client': 'airmap-italia-demo',
    },
  });

  return next(enrichedRequest);
};
