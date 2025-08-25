import { ITaxVisitor } from './taxVisitor.interface';
import { VisitableProduct } from './visitableProduct';

export class Food extends VisitableProduct {
  constructor(protected price: number) {
    super('Food', price);
  }

  getPriceWithTaxes(visitor: ITaxVisitor): number {
    return visitor.calculateTaxesForFood(this);
  }
}
