import { OrderPending } from './orderPending';
import { ShoppingOrder } from './ShoppingOrder';
import { ShoppingOrderState } from './shoppingOrderState.interface';

export class OrderRejected implements ShoppingOrderState {
  private name = 'OrderRejected';

  constructor(private order: ShoppingOrder) {}

  getName(): string {
    return this.name;
  }

  approvePayment(): void {
    console.log('Cannot approve the payment because the order was reject.');
  }

  rejectPayment(): void {
    console.log('The order is already in the reject payment state.');
  }

  waitPayment(): void {
    console.log('Cannot move it to pending because the order was reject.');
  }

  shipOrder(): void {
    console.log('Cannot ship an order with rejected payment.');
  }
}
