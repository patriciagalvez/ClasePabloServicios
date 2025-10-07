import { Component } from '@angular/core';
import { TopBar } from "../../components/top-bar/top-bar";
import { Footer } from "../../components/footer/footer";
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-principal',
  imports: [TopBar, Footer, RouterModule],
  templateUrl: './principal.html',
  styleUrl: './principal.css'
})
export class Principal {

}
