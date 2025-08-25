import { MainDishBuilder } from './classes/mainDish.builder';
import { VeganDishBuilder } from './classes/veganDish.builder';

const mainDishBuilder = new MainDishBuilder();

const meal = mainDishBuilder.makeMeal().makeBeverage().getMeal();

console.log(meal);
console.log(meal.getPrice());

mainDishBuilder.reset();
const meal2 = mainDishBuilder.makeBeverage().getMeal();
console.log(meal2);

const veganDishBuilder = new VeganDishBuilder();
const veganMeal = veganDishBuilder.makeMeal().getMeal();

console.log(veganMeal);
console.log(veganMeal.getPrice());
