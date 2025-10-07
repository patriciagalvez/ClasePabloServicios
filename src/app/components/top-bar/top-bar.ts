import { Component } from '@angular/core';
import { Login } from "../login/login";

@Component({
  selector: 'app-top-bar',
  imports: [Login],
  templateUrl: './top-bar.html',
  styleUrl: './top-bar.css'
})
export class TopBar {

}
