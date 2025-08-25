import { ITaxVisitor } from './taxVisitor.interface';
import { VisitableProduct } from './visitableProduct';

export class AlcoholicDrink extends VisitableProduct {
  constructor(protected price: number) {
    super('AlcoholicDrink', price);
  }

  getPriceWithTaxes(visitor: ITaxVisitor): number {
    return visitor.calculateTaxesForAlcoholicDrink(this);
  }
}
