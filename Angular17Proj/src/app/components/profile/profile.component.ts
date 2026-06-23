import { Component, inject } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment.development';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule,RouterModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent {
userdata:any[]=[];
errormsg='';
role:any
authservice=inject(AuthService)
constructor(private http:HttpClient){}
ngOnInit(){
  this.role = this.authservice.getRole()
  this.http.get("http://localhost:7000/api/user/admin").subscribe({
    next:(response:any)=>{ 
      this.userdata = response.message;
      
    },
    error:(err:any)=>{
       console.error("Failed to Fetch Profile",err)
       this.errormsg="Could not load profile data"
    },
  })
}
onlogout(){
  this.authservice.logout()
}

}
