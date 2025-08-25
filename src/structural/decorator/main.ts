import { TShirt } from './product/tShirt';
import { ProductStampDecorator } from './product/productStamp.decorator';
import { ProductCustomizationDecorator } from './product/productCustomization.decorator';

const tShirt = new TShirt();
const tShirtWithStamp = new ProductStampDecorator(tShirt);
const customizedTShirt = new ProductCustomizationDecorator(tShirt);

console.log(tShirt.getPrice(), tShirt.getName());
console.log(tShirtWithStamp.getPrice(), tShirtWithStamp.getName());
console.log(customizedTShirt.getPrice(), customizedTShirt.getName());
