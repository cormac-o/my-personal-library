import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {


  console.log('INTERCEPTOR HIT', req.url);

  return next(req);
};
