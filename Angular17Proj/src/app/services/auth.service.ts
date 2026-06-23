import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {  Router } from '@angular/router';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private http:HttpClient,private router:Router) { }

  signup(username:string,password:string,role:string){
   const body = {username,password,role}
   return this.http.post(`${environment.apiUrl}/api/auth/register`,body)
  }
login(username:string,password:string){
   const body = {username,password}
   return this.http.post<any>(`${environment.apiUrl}/api/auth/login`,body)
  }
  refreshtoken (){
    return this.http.get("`${environment.apiUrl}/api/auth/refresh`")
  }
logout(){
  localStorage.removeItem("token")
  this.router.navigate(['/login'])
}

gettoken(){
  return localStorage.getItem("token")
}
getRole(): string | null {
    return localStorage.getItem('role');
  }

isloggedin() : boolean{
  return !!this.gettoken()
}

}
