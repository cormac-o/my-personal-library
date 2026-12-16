import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import { AuthService } from '../../services/auth-service';
import { Router } from '@angular/router'

@Component({
  imports: [CommonModule, ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {

  constructor(private formBuilder: FormBuilder,
    private AuthService: AuthService,
    private router: Router){}

  loginForm: any;

  ngOnInit(){
    console.log("Login Component Initialized");
    this.loginForm=this.formBuilder.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  onSubmit(){
    console.log("Form Submission Received: ", this.loginForm.value);
    this.AuthService.login(this.loginForm.value.username,
      this.loginForm.value.password).subscribe((response: any) => {
      if(response.status === 200) {
        console.log(response.body.access_token);
        this.AuthService.setAccessToken(response.body.access_token);
        this.router.navigate(['/'])
      }
    });
  }

}
