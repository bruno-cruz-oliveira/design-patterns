import { ITaxVisitor } from './taxVisitor.interface';

export abstract class VisitableProduct {
  constructor(
    protected name: string,
    protected price: number,
  ) {}

  getName(): string {
    return this.name;
  }

  getPrice(): number {
    return this.price;
  }

  abstract getPriceWithTaxes(visitor: ITaxVisitor): number;
}
