// Dominio/Producto.ts
export class Producto {
    public id: string = "";
    public name: string = "";
    public price: number = 0;
    public originalPrice: number = 0;
    public image: string = "";
    public images: string[] = [];
    public rating: number = 0;
    public reviews: number = 0;
    public category: string = "";
    public badge: string = "";
    public discount: string = "0%";
    public inStock: boolean = true;
    public stockCount: number = 0;
    public description: string = "";
    public features: string[] = [];
    public specifications: { [key: string]: string | undefined } = {};
    public sizes: string[] = [];
    public colors: string[] = [];
    public brand: string = "";
    public location: string = "";
    public timeLeft: string = "";
    public isFlashSale: boolean = false;
    public isFeatured: boolean = false;


  constructor(data: any) {
    Object.assign(this, data);
  }

  estaDisponible(): boolean {
    return this.inStock && this.stockCount > 0;
  }

  aplicarDescuento(porcentaje: number) {
    if (porcentaje > 0 && porcentaje <= 100) {
      this.price = parseFloat((this.originalPrice * (1 - porcentaje / 100)).toFixed(2));
      this.discount = `${porcentaje}%`;
    }
  }

  resetearDescuento() {
    this.price = this.originalPrice;
    this.discount = "0%";
  }

  precioFinal(cantidad: number): number {
    return parseFloat((this.price * cantidad).toFixed(2));
  }

  resumen(): string {
    return `${this.name} - ${this.brand}, $${this.price} (${this.discount} de descuento)`;
  }
}
