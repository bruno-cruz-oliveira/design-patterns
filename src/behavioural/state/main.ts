import { ShoppingOrder } from './shoppingOrder/ShoppingOrder';

const order = new ShoppingOrder(); // Pending
order.approvePayment(); // Approved
order.waitPayment(); // Pending
order.shipOrder();
order.rejectPayment(); // From here on, the status will no longer change.
order.approvePayment(); // n
order.waitPayment(); // n
order.approvePayment(); // n
order.shipOrder(); // n
