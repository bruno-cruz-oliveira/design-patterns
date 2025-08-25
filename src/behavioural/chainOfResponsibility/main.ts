import { CustomerBudget } from './customerBudget';
import { SellerBudgetHandler } from './sellerBudgetHandler';
import { ManagerBudgetHandler } from './managerBudgetHandler';
import { DirectorBudgetHandler } from './directorBudgetHandler';
import { CEOBudgetHandler } from './ceoBudgetHandler';

const customerBudget = new CustomerBudget(1001);

const seller = new SellerBudgetHandler();
seller
  .setNextHandler(new ManagerBudgetHandler())
  .setNextHandler(new DirectorBudgetHandler())
  .setNextHandler(new CEOBudgetHandler());

seller.handle(customerBudget);
console.log(customerBudget);
