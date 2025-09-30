import {Component, EventEmitter, Input, Output} from '@angular/core';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'boton',
  imports: [CommonModule],
  templateUrl: './boton.html',
  styleUrl: './boton.scss'
})
export class Boton  {
  @Input() funcion:'normal' | 'alternativa' | 'peligrosa'='normal';
  @Input() importancia : 'primaria' | 'secundaria' | 'terciaria'="primaria";
  @Input() href:string="";
  @Output() onClick = new EventEmitter<void>();

  funcionClass():string{
    switch (this.funcion) {
      case 'normal':
        return "funcion--normal";
      case 'alternativa':
        return 'funcion--alternativa';
      case 'peligrosa':
        return "funcion--peligrosa";
      default:
        throw Error('Función no válida' + this.funcion);
    }
  }

  importanciaClass():string{
    switch (this.importancia) {
      case 'primaria':
        return "importancia--primaria";
      case 'secundaria':
        return 'importancia--secundaria';
      case 'terciaria':
        return "importancia--terciaria";
      default:
        throw Error('Importancia no válida' + this.importancia);
    }
  }

  handleOnClick(): void {
    this.onClick.emit();
  }

}

