import { Component, OnInit } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
  standalone: true
})
export class Login {
  nombreUsuario:string = "";
  password:string = "";

  credenciales:any = {
    nombreUsuario: "",
    pass: ""
  }

  constructor(
    private router: Router,
    private authService: Auth
  ){}

  // ngOnInit(): void {
  //   setTimeout(()=>{
  //     this.nombreUsuario = "";
  //   }, 5000)
  // }

  login(){
    if(this.credenciales.nombreUsuario == "admin" && this.credenciales.pass == "admin"){
      console.log("TE DEJO PASAR")

      this.authService.login("", "");

      this.router.navigate(["/productos"])
    }else{
      console.log("TE QUEDAS AQUI")
    }

    this.credenciales.nombreUsuario = "";
    this.credenciales.password = "";
  }
}
