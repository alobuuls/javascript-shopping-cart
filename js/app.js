import Product from './product.js';
import UI from './UI.js';

const products = [
  new Product(1, 'Queso Panela', 80),
  new Product(2, 'Yogurt Lala', 10),
  new Product(3, 'Mantecadas', 20),
  new Product(4, 'Pan Bimbo', 50)
];

//Inicia la app//
const ui = new UI(products);

ui.renderProducts();