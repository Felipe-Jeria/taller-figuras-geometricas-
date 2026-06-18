import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Circulo } from '../../models/figuras';

@Component({
  selector: 'app-circulo',
  templateUrl: './circulo.component.html',
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule]
})
export class CirculoComponent {
  radioInput: number | null = null;
  resultado: number | null = null;

  ejecutarCalculo() {
    if (this.radioInput && this.radioInput > 0) {
      const objetoCirculo = new Circulo(this.radioInput);
      this.resultado = objetoCirculo.calcularPerimetro();
    }
  }
}