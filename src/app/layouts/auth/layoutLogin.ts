import { Component } from '@angular/core';
import { Route, Router, RouterModule, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-auth',
  imports: [RouterOutlet, RouterModule],
  templateUrl: './layoutLogin.html',
  styleUrl: './layoutLogin.css'
})
export class LayoutLogin {
  constructor(
    private router: Router
  ){}

  volverAlHome(){
    this.router.navigate(["/layout"])
  }
}
