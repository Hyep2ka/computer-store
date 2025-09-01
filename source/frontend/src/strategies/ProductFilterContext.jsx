export default class ProductFilterContext {
  constructor(strategy) {
    this.strategy = strategy;
  }

  setStrategy(strategy) {
    this.strategy = strategy;
  }

  filter(products, ...args) {
    return this.strategy(products, ...args);
  }
}