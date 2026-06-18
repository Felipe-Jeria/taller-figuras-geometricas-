// Clase abstracta base del diagrama UML
export abstract class FiguraGeometrica {
  nombre: string;

  constructor(nombre: string) {
    this.nombre = nombre;
  }

  // Método abstracto que las clases hijas están obligadas a implementar
  abstract calcularPerimetro(): number;
}

// Clase para el Círculo
export class Circulo extends FiguraGeometrica {
  radio: number;

  constructor(radio: number) {
    super('Círculo');
    this.radio = radio;
  }

  // Implementación específica para la circunferencia: 2 * π * r
  calcularPerimetro(): number {
    return 2 * Math.PI * this.radio;
  }
}

// Clase para el Triángulo Escaleno
export class TrianguloEscaleno extends FiguraGeometrica {
  ladoA: number;
  ladoB: number;
  ladoC: number;

  constructor(ladoA: number, ladoB: number, ladoC: number) {
    super('Triángulo Escaleno');
    this.ladoA = ladoA;
    this.ladoB = ladoB;
    this.ladoC = ladoC;
  }

  // Implementación específica para triángulo: suma de sus tres lados
  calcularPerimetro(): number {
    return this.ladoA + this.ladoB + this.ladoC;
  }
}

// Clase para el Triángulo Equilátero (hereda de Escaleno)
export class TrianguloEquilatero extends TrianguloEscaleno {
  constructor(ladoA: number) {
    super(ladoA, ladoA, ladoA);
    this.nombre = 'Triángulo Equilátero';
  }
}