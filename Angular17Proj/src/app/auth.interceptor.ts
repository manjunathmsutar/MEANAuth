import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from './services/auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const authservice = inject(AuthService)
  const authToken = authservice.gettoken()
  if(authToken){
   const authReq = req.clone({
     setHeaders: {
        Authorization: `Bearer ${authToken}`
      }
  })
  return next(authReq)
  }
  return next(req);
};
