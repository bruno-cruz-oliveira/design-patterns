import { DiscountStrategy } from './discountStrategy';
import { IECommerceProduct } from './eCommerceProduct.Interface';

export class ECommerceShoppingCart {
  private products: IECommerceProduct[] = [];
  private _discountStrategy: DiscountStrategy = new DiscountStrategy();

  addProduct(...products: IECommerceProduct[]): void {
    products.forEach((product) => this.products.push(product));
  }

  getProducts(): IECommerceProduct[] {
    return this.products;
  }

  getTotal() {
    return this.products.reduce((sum, product) => sum + product.price, 0);
  }

  getTotalWithDiscount(): number {
    return this._discountStrategy.getDiscount(this);
  }

  set discount(discount: DiscountStrategy) {
    this._discountStrategy = discount;
  }
}
