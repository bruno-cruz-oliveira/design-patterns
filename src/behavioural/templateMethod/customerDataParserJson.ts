import { promises } from 'fs';
import { CustomerDataParser } from './customerDataParser';
import { CustomerData } from './customerData';

export class CustomerDataParserJson extends CustomerDataParser {
  protected async parseDate(): Promise<CustomerData[]> {
    const rawData = await promises.readFile(this.filePath);

    const data = JSON.parse(rawData.toString());

    const customerData: CustomerData[] = [];

    for (const customer of data) {
      const { name, age, cpf } = customer;
      customerData.push({ name, age, cpf });
    }

    return customerData;
  }

  hook(): void {
    console.log('The hook was executed.');
  }
}
