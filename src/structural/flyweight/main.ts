import { DeliveryFactory } from './delivery/deliveryFactory';
import { deliveryContext } from './delivery/deliveryContext';

const factory = new DeliveryFactory();
deliveryContext(factory, 'Luiz', '20A', 'Av Brasil', 'SP');
deliveryContext(factory, 'Helena', '20A', 'Av Brasil', 'SP');
deliveryContext(factory, 'Joana', '502', 'Av Brasil', 'SP');
deliveryContext(factory, 'Eliana', '2', 'Rua A', 'BH');
deliveryContext(factory, 'João', '501', 'Rua B', 'RJ');

console.log();
console.log(factory.getLocations());
