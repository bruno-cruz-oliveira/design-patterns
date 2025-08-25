import { ISmartHouseCommand } from './command.interface';
import { SmartHouseLight } from './smartHouseLight';

export class LightIntensityCommand implements ISmartHouseCommand {
  constructor(private readonly light: SmartHouseLight) {}

  execute(): void {
    const intensity = this.light.increaseIntensity();
    console.log(`Intensity of ${this.light.name} is ${intensity}`);
  }

  undo(): void {
    const intensity = this.light.decreaseIntensity();
    console.log(`Intensity of ${this.light.name} is ${intensity}`);
  }
}
