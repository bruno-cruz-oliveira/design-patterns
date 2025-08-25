import { MyDatabaseClassic } from "./db/myDatabaseClassic";

const myDatabaseClassic = MyDatabaseClassic.instance;
myDatabaseClassic.add({ name: "Luis", age: 30 });
myDatabaseClassic.add({ name: "Maria", age: 50 });
myDatabaseClassic.add({ name: "Eduardo", age: 25 });
