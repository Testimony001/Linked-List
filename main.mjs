import linkedList from "./linkedList.mjs";

const list = new linkedList();
// console.log("main.mjs is loading ...");

list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");

console.log(list.toString());
