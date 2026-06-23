import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [FormsModule,CommonModule,RouterModule],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css'
})
export class SignupComponent {
signupdata={username:'',password:'',role:''}
sucessmsg=''
errormsg=''
constructor(private authservice:AuthService){}
onSignup(){
  this.errormsg=''
  const {username,password, role} =this.signupdata;
  this.authservice.signup(username,password,role).subscribe({
    next:(res)=>{
      this.sucessmsg = 'Registerd Successfully'
      this.signupdata ={username:'',password:'',role:''}
    },
    error:(err)=>{
       err.error?.message || "Signup Failed. Please try Again" ;
    },
  })
}
}
