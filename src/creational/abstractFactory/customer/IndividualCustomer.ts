import { ICustomer } from './customer.interface';

export class IndividualCostumer implements ICustomer {
  constructor(public name: string) {
    this.name += ' (INDIVIDUAL)';
  }
}
