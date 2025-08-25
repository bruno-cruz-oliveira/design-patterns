import { OrderPending } from './orderPending';
import { OrderRejected } from './orderRejected';
import { ShoppingOrder } from './ShoppingOrder';
import { ShoppingOrderState } from './shoppingOrderState.interface';

export class OrderApproved implements ShoppingOrderState {
  private name = 'OrderApproved';

  constructor(private order: ShoppingOrder) {}

  getName(): string {
    return this.name;
  }

  approvePayment(): void {
    console.log('The order is already in the approve payment state');
  }

  rejectPayment(): void {
    this.order.setState(new OrderRejected(this.order));
  }

  waitPayment(): void {
    this.order.setState(new OrderPending(this.order));
  }

  shipOrder(): void {
    console.log('Sending order to the customer...');
  }
}
