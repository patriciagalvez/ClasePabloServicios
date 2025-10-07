import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Auth {
  //LOS SUBJECTS NO TE AVISAN DE SI HAN CAMBIADO CON ANTERIORIDAD
  //LOS BEHAVIOUR SUBJECTS TE AVISAN DEL ULTIMO <------------
  //LOS REPLAY SUBJECTS TE AVISAN DE LOS 2 ULTIMOS

  private nombre: BehaviorSubject<string> = new BehaviorSubject<string>("");
  nombreObservable: Observable<string> = this.nombre.asObservable();

  private usuario: BehaviorSubject<any> = new BehaviorSubject<any>({tarjeta: {
        numeroDetarjeta: 123456789,
        fechaDeCaducidad: "12/05/13",
        cvv:123
      }});
  usuarioObservable: Observable<any> = this.usuario.asObservable();

  login(nombreUsuario: string, pass: string){
    //LLAMAR AL BACK

    //EL BACK NOS DEVUELVE EL NOMBRE DEL USUARIO QUE SE HA LOGUEADO

    this.nombre.next("MANOLITO");
    this.usuario.next({
      nombre: "Pablo",
      email: "ejemplo@gmail.com",
      tarjeta: {
        numeroDetarjeta: 123456789,
        fechaDeCaducidad: "12/05/13",
        cvv:999
      }
    })
  }
}
