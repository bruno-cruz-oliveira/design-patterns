import { MainDishBuilder } from './../../creational/builder/classes/mainDish.builder';
import { VeganDishBuilder } from './../../creational/builder/classes/veganDish.builder';

export class BuilderFacade {
  //This is the facade to the folder srv/creational/builder/index
  private mainDishBuilder = new MainDishBuilder();
  private veganDishBuilder = new MainDishBuilder();

  makeMeal1(): void {
    this.mainDishBuilder.makeMeal().makeBeverage().getMeal();
    console.log(this.mainDishBuilder);
    console.log(this.mainDishBuilder.getPrice());
  }

  makeMeal2(): void {
    this.mainDishBuilder.reset();
    const meal2 = this.mainDishBuilder.makeBeverage().getMeal();
    console.log(meal2);
  }

  makeMeal3(): void {
    const veganMeal = this.veganDishBuilder.makeMeal().getMeal();
    console.log(veganMeal);
    console.log(veganMeal.getPrice());
  }
}
