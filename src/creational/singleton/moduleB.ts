import { MyDatabaseClassic } from "./db/myDatabaseClassic";
import "./moduleA";

const myDatabaseClassic = MyDatabaseClassic.instance;
myDatabaseClassic.add({ name: "Roberto", age: 30 });
myDatabaseClassic.add({ name: "Joana", age: 50 });
myDatabaseClassic.add({ name: "Luisa", age: 25 });
myDatabaseClassic.show();
