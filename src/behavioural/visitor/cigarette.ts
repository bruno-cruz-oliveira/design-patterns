import { ITaxVisitor } from './taxVisitor.interface';
import { VisitableProduct } from './visitableProduct';

export class Cigarette extends VisitableProduct {
  constructor(protected price: number) {
    super('Cigarette', price);
  }

  getPriceWithTaxes(visitor: ITaxVisitor): number {
    return visitor.calculateTaxesForCigarette(this);
  }
}
