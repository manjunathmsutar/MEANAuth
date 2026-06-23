import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule,CommonModule,RouterModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
logindata = {username:"",password:""}
errormsg:string='';
constructor(private authservice:AuthService, private router:Router){
}
ngOnInit(){

  }
onLogin(){
  this.errormsg=''
  const {username,password} =this.logindata;
  this.authservice.login(username,password).subscribe({
    next:(res)=>{
      const token = res.token;
      const role = res.user.role;
      localStorage.setItem("token",token)
      localStorage.setItem("role",role)
     this.router.navigate(['/profile'])
    },
    error:(err)=>{
       err.error?.message || "Login Failed. Please try Again" ;
    },
  })
}

}
