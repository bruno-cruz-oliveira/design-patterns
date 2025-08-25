import { MealBuilderProtocol } from '../interfaces/mealBuilderProtocol';
import { Beans } from './beans';
import { Beverage } from './beverage';
import { Dessert } from './dessert';
import { MealBox } from './mealBox';
import { Meat } from './meat';
import { Rice } from './rice';

export class VeganDishBuilder implements MealBuilderProtocol {
  private _meal: MealBox = new MealBox();

  reset(): this {
    this._meal = new MealBox();

    return this;
  }

  makeMeal(): this {
    const rice = new Rice('Arroz', 5);
    const beans = new Beans('Feijao', 10);

    this._meal.add(rice, beans);

    return this;
  }

  getMeal(): MealBox {
    return this._meal;
  }

  getPrice(): number {
    return this._meal.getPrice();
  }
}
