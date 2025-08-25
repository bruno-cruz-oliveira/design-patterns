import { Food } from './food';
import { Cigarette } from './cigarette';
import { AlcoholicDrink } from './alcoholicDrink';

export interface ITaxVisitor {
  calculateTaxesForFood(food: Food): number;
  calculateTaxesForCigarette(cigarette: Cigarette): number;
  calculateTaxesForAlcoholicDrink(alcoholicDrink: AlcoholicDrink): number;
}
