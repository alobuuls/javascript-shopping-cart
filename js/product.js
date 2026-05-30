export default class Product {

  totalPrice = 0;

  constructor(id, name, price) {
    this.id = id;
    this.name = name;
    this.price = price;
  }
  
  getInfo() {
    return `${this.name} - ${this.price}`;
  }
}