import { DefaultDiscount } from './shoppingCart/defaultDiscount';
import { ECommerceShoppingCart } from './shoppingCart/eCommerceShoppingCart';
import { NewDiscount } from './shoppingCart/newDiscount';

const shoppingCart = new ECommerceShoppingCart();
shoppingCart.discount = new DefaultDiscount();
shoppingCart.discount = new NewDiscount();
shoppingCart.addProduct({ name: 'Produto 1', price: 50 });
shoppingCart.addProduct({ name: 'Produto 2', price: 50 });
shoppingCart.addProduct({ name: 'Produto 2', price: 50 });
console.log(shoppingCart.getTotal());
console.log(shoppingCart.getTotalWithDiscount());
