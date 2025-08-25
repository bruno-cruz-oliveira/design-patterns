import { OrderApproved } from './orderApproved';
import { OrderRejected } from './orderRejected';
import { ShoppingOrder } from './ShoppingOrder';
import { ShoppingOrderState } from './shoppingOrderState.interface';

export class OrderPending implements ShoppingOrderState {
  private name = 'OrderPending';

  constructor(private order: ShoppingOrder) {}

  getName(): string {
    return this.name;
  }

  approvePayment(): void {
    this.order.setState(new OrderApproved(this.order));
  }

  rejectPayment(): void {
    this.order.setState(new OrderRejected(this.order));
  }

  waitPayment(): void {
    console.log('The order is already in the pending payment state');
  }

  shipOrder(): void {
    console.log('Cannot ship the order with pending payment.');
  }
}
