class Node {
  constructor(value = null, nextNode = null) {
    this.nextNode = nextNode;
    this.value = value;
  }
}

class linkedList {
  constructor() {
    this.headNode = null;
    this.length = 0;
  }
  append(value) {
    const newNode = new Node(value);
    if (!this.headNode) {
      this.headNode = newNode;
    } else {
      let current = this.headNode;
      while (current.nextNode) {
        current = current.nextNode;
      }
      current.nextNode = newNode;
    }
    this.length++;
  }

  prepend(value) {
    const newNode = new Node(value, this.headNode);
    this.headNode = newNode;
    this.length++;
  }

  size() {
    return this.length;
  }

  head() {
    return this.headNode;
  }

  tail() {
    if (!this.headNode) {
      return null;
    }
    let current = this.headNode;
    while (current.nextNode) {
      current = current.nextNode;
    }
    return current;
  }

  at(index) {
    if (index < 0 || index >= this.length) {
      return null;
    }
    let current = this.headNode;
    for (let i = 0; i < index; i++) {
      current = current.nextNode;
    }
    return current;
  }

  pop() {
    if (!this.headNode) {
      return null;
    }
    if (!this.headNode.nextNode) {
      const value = this.headNode.value;
      this.headNode = null;
      this.length--;
      return value;
    }

    let current = this.headNode;
    while (current.nextNode.nextNode) {
      current = current.nextNode;
    }
    const value = current.nextNode.value;
    current.nextNode = null;
    this.length--;
    return value;
  }

  contains(value) {
    let current = this.headNode;
    while (current) {
      if (current.value === value) {
        return true;
      }
      current = current.nextNode;
    }
    return false;
  }

  find(value) {
    let current = this.headNode;
    let index = 0;
    while (current) {
      if (current.value === value) {
        return index;
      }
      current = current.nextNode;
      index++;
    }
    return null;
  }

  toString() {
    let current = this.headNode;
    let printedList = "";
    while (current) {
      printedList += `( ${current.value} ) -> `;
      current = current.nextNode;
    }
    printedList += "null";
    return printedList;
  }
}

export default linkedList;
