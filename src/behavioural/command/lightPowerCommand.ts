import { ISmartHouseCommand } from './command.interface';
import { SmartHouseLight } from './smartHouseLight';

export class LightPowerCommand implements ISmartHouseCommand {
  constructor(private readonly light: SmartHouseLight) {}

  execute(): void {
    this.light.on();
  }

  undo(): void {
    this.light.off();
  }
}
