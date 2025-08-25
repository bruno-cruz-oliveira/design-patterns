import { ICustomer } from '../customer/customer.interface';
import { IVehicle } from './vehicle.interface';

export class IndividualCar implements IVehicle {
  constructor(
    public name: string,
    private readonly costumer: ICustomer,
  ) {}

  pickUp(): void {
    console.log(
      `${this.name} is looking for ${this.costumer.name} (INDIVIDUAL)`,
    );
  }
}
