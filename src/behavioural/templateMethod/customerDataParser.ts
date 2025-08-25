import { CustomerData } from './customerData';

export abstract class CustomerDataParser {
  public customerData: CustomerData[] = [];

  constructor(protected filePath: string) {}

  async fixCustomerData(): Promise<void> {
    this.customerData = await this.parseDate();
    this.hook();
    this.customerData = this.fixCpf();
  }

  private fixCpf(): CustomerData[] {
    return this.customerData.map((customer) => ({
      ...customer,
      cpf: customer.cpf.replace(/\D/g, ''),
    }));
  }

  protected hook(): void {}

  protected abstract parseDate(): Promise<CustomerData[]>;
}
