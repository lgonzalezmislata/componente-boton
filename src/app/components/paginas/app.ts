import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Boton } from '../ui/boton/boton';
import { Panel } from '../ui/panel/panel';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Boton,Panel],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('componente-boton');

  alerta() : void {
    alert('Hola mundo');
  }

}
