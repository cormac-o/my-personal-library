import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError } from 'rxjs/internal/operators/catchError';
import { AuthService } from '../services/auth-service';
import { inject } from '@angular/core';
import { switchMap, throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const authService = inject(AuthService)

  console.log('INTERCEPTOR HIT', req.url);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401 && !req.url.includes('/api/v1.0/auth/refresh')) {
        console.error('INTERCEPTOR AUTH HIT', req.url);

        // Refresh Token here

        return authService.refreshToken().pipe(
          switchMap((response: any) => {

            console.log("Successful Refresh, setting access token: ", response.body.access_token)
            authService.setAccessToken(response.body.access_token)

            const retryReq = req.clone({
              setHeaders: {
                'x-access-token': response.body.access_token
              }
            })

            return next(retryReq)
          })
        )

      }
      return throwError(() => error);
    })
  );
};
