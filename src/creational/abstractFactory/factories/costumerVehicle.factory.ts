import { ICustomer } from '../customer/customer.interface';
import { IVehicle } from '../vehicle/vehicle.interface';

export interface ICreateVehicleCostumer {
  createCostumer(costumerName: string): ICustomer;
  createVehicle(carName: string, costumerName: string): IVehicle;
}
