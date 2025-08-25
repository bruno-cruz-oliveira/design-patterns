import { MyDefaultIterator } from './MyDefaultIterator';
import { IMyIterator } from './myIterator.interface';

export class MyDataStructure {
  private _items: string[] = [];
  private iterator: IMyIterator<string> = new MyDefaultIterator(this);

  addItem(...items: string[]): void {
    items.forEach((item) => this.items.push(item));
  }

  get items(): string[] {
    return this._items;
  }

  size(): number {
    return this.items.length;
  }

  changeIterator(iterator: IMyIterator<string>): void {
    this.iterator = iterator;
  }

  [Symbol.iterator](): IMyIterator<string> {
    return this.iterator;
  }

  resetIterator(): void {
    this.iterator.reset();
  }
}
