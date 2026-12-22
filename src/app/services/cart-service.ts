import { Product } from '../products/product';
import { computed, Injectable, signal } from '@angular/core';
import { CartItem } from '../cart/cart-item';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private readonly cartItems = signal<CartItem[]>([]);
  readonly totalItems = computed(() =>
    this.cartItems().reduce((total, item) => total + item.quantity, 0),
  );

  addToCart(product: Product) {
    this.cartItems.update((items) => {
      const existingItem = items.find((item) => item.product.id === product.id);
      if (existingItem) {
        return items.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }

      return [...items, { product, quantity: 1 }];
    });
  }

  removeFromCart(product: Product) {
    this.cartItems.update((items) => {
      const existingItem = items.find((item) => item.product.id == product.id);
      if (!existingItem) {
        return items;
      }

      if (existingItem.quantity > 1) {
        return items.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity - 1 } : item,
        );
      }
      return items.filter((item) => item.product.id !== product.id);
    });
  }
}

