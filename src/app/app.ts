import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TopBar } from "./components/top-bar/top-bar";
import { Auth } from './services/auth';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit{
  protected readonly title = signal('PROYECTO');

  cvvDeLaTarjeta: string = "111";

  constructor(
    private authService: Auth
  ){}

  // Cuando el componte se carga
  ngOnInit(): void {
    this.authService.nombreObservable.subscribe((nuevoNombre)=>{
      console.log("HE ESCUCHADO QUE HAS CAMBIADO EL NOMBRE A " + nuevoNombre)
    });

    this.authService.usuarioObservable.subscribe((nuevoUsuario)=>{
      console.log(nuevoUsuario.tarjeta.cvv)

      this.cvvDeLaTarjeta = nuevoUsuario.tarjeta.cvv
    })
  }
}
