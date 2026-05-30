import ShoppingCart from './shoppingCart.js';

export default class UI {

  ctnProductsDOM = document.getElementById('products');
  ctnShoppingCartDOM = document.getElementById('ctn-cart');
  totalPriceDOM = document.getElementById('total-price');

  constructor(products) {
    this.products = products;
    this.cart = new ShoppingCart();
    this.init();
  }

  addProductToUI({ name, price, id }) {
    const product = document.createElement('li');
    const btnBuy = document.createElement('button');

    product.textContent = `${name}: $${price}`;
    product.dataset.key = id;

    btnBuy.textContent = 'Buy';

    product.append(btnBuy);

    return product;
  }

  createProductUI({ name, price, id }) {
    const productToBuy = document.createElement('li');

    productToBuy.textContent = `${name}: $${price}`;
    productToBuy.className = 'shopping-cart-item';
    productToBuy.dataset.key = id;

    return productToBuy;
  }

  init() {
    this.ctnProductsDOM.addEventListener('click', e => {

      if (!e.target.closest('button')) return;

      const keyProduct = e.target.closest('li').dataset.key;
      const product = this.products.find(
        ({ id }) => id === Number(keyProduct)
      );

      const productAdded = this.cart.addProduct(product);
      const isInDOM = this.ctnShoppingCartDOM.querySelector(
        `.shopping-cart-item[data-key="${keyProduct}"]`
      );

      if (!isInDOM) {
        const productItem = this.createProductUI(productAdded);

        this.ctnShoppingCartDOM
          .querySelector('h2')
          .insertAdjacentElement('afterend', productItem);
      }

      const item = this.ctnShoppingCartDOM.querySelector(
        `.shopping-cart-item[data-key="${keyProduct}"]`
      );

      item.textContent = `${productAdded.quantity} ${productAdded.name}: $${productAdded.price}`;
      const total = this.cart.calculateTotal();
      this.totalPriceDOM.textContent = total;
    });
  }

  renderProducts() {
    this.ctnProductsDOM.innerHTML = '';
    const fragment = document.createDocumentFragment();
    this.products.forEach(product =>
      fragment.append(this.addProductToUI(product))
    );
    this.ctnProductsDOM.append(fragment);
  }
}