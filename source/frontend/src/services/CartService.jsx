// src/services/CartService.jsx
class CartService {
  constructor() {
    this.cart = JSON.parse(localStorage.getItem('cart')) || [];
    this.listeners = [];
  }

  getCart() {
    return this.cart;
  }

  subscribe(listener) {
    this.listeners.push(listener);
  }

  unsubscribe(listener) {
    this.listeners = this.listeners.filter(l => l !== listener);
  }

  notify() {
    this.listeners.forEach(l => l(this.cart));
  }

  addToCart(product) {
    const existing = this.cart.find(item => item.id === product.id);
    if (existing) existing.quantity += 1;
    else this.cart.push({ id: product.id, quantity: 1 });

    localStorage.setItem('cart', JSON.stringify(this.cart));
    this.notify();
  }

  removeFromCart(id) {
    this.cart = this.cart.filter(item => item.id !== id);
    localStorage.setItem('cart', JSON.stringify(this.cart));
    this.notify();
  }

  clearCart() {
    this.cart = [];
    localStorage.setItem('cart', JSON.stringify(this.cart));
    this.notify();
  }
}

const cartService = new CartService();
export default cartService;