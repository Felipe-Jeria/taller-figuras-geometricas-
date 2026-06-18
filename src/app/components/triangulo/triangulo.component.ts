import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { TrianguloEscaleno } from '../../models/figuras';

@Component({
  selector: 'app-triangulo',
  templateUrl: './triangulo.component.html',
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule]
})
export class TrianguloComponent {
  ladoA: number | null = null;
  ladoB: number | null = null;
  ladoC: number | null = null;
  resultado: number | null = null;

  ejecutarCalculo() {
    if (this.ladoA && this.ladoB && this.ladoC) {
      const objetoTriangulo = new TrianguloEscaleno(this.ladoA, this.ladoB, this.ladoC);
      this.resultado = objetoTriangulo.calcularPerimetro();
    }
  }
}