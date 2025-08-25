import { DeliveryFlyweight } from './deliveryFlyweight';
import { DeliveryLocationData } from './deliveryTypes';

export class DeliveryLocation implements DeliveryFlyweight {
  constructor(private readonly intrinsicState: DeliveryLocationData) {}

  deliver(name: string, number: string): void {
    console.log('Delivery to %s', name);
    console.log('in ', this.intrinsicState.street, this.intrinsicState.city);
    console.log('Number:  ', number);
    console.log('###');
  }
}
