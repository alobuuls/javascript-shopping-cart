
export default class ShoppingCart {
  
  products = [];
  
  addProduct(product) {
    product.quantity = (product.quantity ?? 0) + 1;
    const isRepeated = this.products.some(p => p.id === product.id);
    
    if (!isRepeated) {
      this.products.push(product);
    }
    return product;
  }
  
  calculateTotal() {
    const total = this.products.reduce(
        (prev, curr) => prev + curr.price * curr.quantity,
        0
      );
    return `$${total}`
  }
}