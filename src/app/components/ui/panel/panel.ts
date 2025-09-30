import {Component, Input, ViewEncapsulation} from '@angular/core';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'panel',
  imports: [CommonModule],
  templateUrl: './panel.html',
  styleUrl: './panel.scss',
  encapsulation: ViewEncapsulation.None
})
export class Panel  {
  @Input() funcion:'normal' | 'alternativa' | 'peligrosa'='normal';
  @Input() title:string="";
}

