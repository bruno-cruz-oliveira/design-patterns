import { IndividualCar } from '../vehicle/individualCar';
import { ICustomer } from '../customer/customer.interface';
import { IVehicle } from '../vehicle/vehicle.interface';
import { IndividualCostumer } from '../customer/IndividualCustomer';

export class IndividualCreateVehicleCustomerFactory {
  createCustomer(customerName: string): ICustomer {
    return new IndividualCostumer(customerName);
  }

  createVehicle(vehicleName: string, customerName: string): IVehicle {
    const customer = this.createCustomer(customerName);
    return new IndividualCar(vehicleName, customer);
  }
}
