import { Good } from './good';
import { GoodOffer } from './good-offer';

// Целевой интерфейс
export interface GoodInfoAdapter {
  getInfo(): Good;
}

// Адаптер для обычного товара
export class GoodAdapter implements GoodInfoAdapter {
  constructor(private readonly good: Good) {}

  getInfo() {
    return this.good;
  }
}

// Адаптер для товара с предложениями
export class GoodWithOffersAdapter implements GoodInfoAdapter {
  constructor(
    private readonly good: Good,
    private readonly offers: GoodOffer[],
  ) {}

  getInfo() {
    if (!this.offers || this.offers.length === 0) {
      return this.good;
    }

    const randomIndex = Math.floor(Math.random() * this.offers.length);
    const randomOffer = this.offers[randomIndex];

    return {
      ...this.good,
      name: `${this.good.name} ${randomOffer.offer}`,
    };
  }
}
