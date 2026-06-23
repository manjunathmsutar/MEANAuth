import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authservice = inject(AuthService)
  const router = inject(Router)

  const token = authservice.gettoken()
  const role = authservice.getRole()
  

  if(token && role === 'admin'){
    
      return true;
      
  }else{
    alert("Access Denied")
    router.navigate(['/login'])
    return false
  }
  
};
