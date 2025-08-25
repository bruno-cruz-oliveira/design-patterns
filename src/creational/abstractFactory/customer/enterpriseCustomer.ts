import { ICustomer } from './customer.interface';

export class EnterpriseCustomer implements ICustomer {
  constructor(public name: string) {
    this.name += ' (ENTERPRISE)';
  }
}
