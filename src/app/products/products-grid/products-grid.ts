import { ProductService } from './../../services/product-service';
import { CartService } from '../../services/cart-service';
import { Product } from '../product';
import { ProductCard } from './../product-card/product-card';
import { Component, computed, signal, inject, OnInit, DestroyRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatIcon } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { Pagination } from '../../pagination/pagination';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatDialog } from '@angular/material/dialog';
import { CartNotification } from '../../cart/cart-notification/cart-notification';
import { Loader } from '../../loader/loader';
import { delay } from 'rxjs';

@Component({
  selector: 'app-products-grid',
  imports: [
    ProductCard,
    Pagination,
    MatIcon,
    MatInputModule,
    FormsModule,
    MatFormFieldModule,
    MatPaginatorModule,
    Loader,
  ],
  templateUrl: './products-grid.html',
  styleUrl: './products-grid.scss',
})
export class ProductsGrid implements OnInit {
  readonly pageSize = signal(25);
  readonly isLoading = signal(true);
  currentPage = signal(1);

  private dialog = inject(MatDialog);
  private productService = inject(ProductService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly searchTerm = signal('');
  protected readonly totalPage = computed(() =>
    Math.ceil(this.filteredProducts().length / this.pageSize()),
  );

  protected readonly paginatedProducts = computed(() => {
    const startIndex = (this.currentPage() - 1) * this.pageSize();
    const endIndex = startIndex + this.pageSize();
    return this.filteredProducts().slice(startIndex, endIndex);
  });

  protected readonly cartService = inject(CartService);
  products = signal<Product[]>([]);

  protected readonly filteredProducts = computed(() => {
    const term = this.searchTerm().toLocaleLowerCase().trim();
    if (!term) return this.products();
    return this.products().filter(
      (product) =>
        product.name.toLocaleLowerCase().includes(term) ||
        product.description.toLocaleLowerCase().includes(term),
    );
  });

  protected onPageChanged(event: PageEvent): void {
    this.currentPage.set(event.pageIndex + 1);
    this.pageSize.set(event.pageSize);
  }

  protected clearSearch() {
    this.searchTerm.set('');
  }

  protected onAddToCart(product: Product): void {
    this.cartService.addToCart(product);

    this.dialog.open(CartNotification, {
      data: {
        message: `${product.name} added to cart!`,
        action: 'add',
      },
      width: '90vw',
      maxWidth: '450px',
      maxHeight: '90vh',
      panelClass: 'cart-notification-dialog',
    });
  }

  protected onDeleteFromCart(product: Product): void {
    this.cartService.removeFromCart(product);

    this.dialog.open(CartNotification, {
      data: {
        message: `${product.name} removed from cart!`,
        action: 'remove',
      },
      width: '90vw',
      maxWidth: '450px',
      maxHeight: '90vh',
      panelClass: 'cart-notification-dialog',
    });
  }

  ngOnInit(): void {
    this.loadProducts();
  }

  private loadProducts(): void {
    this.productService
      .getProducts()
      .pipe(delay(750), takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (products) => this.products.set(products),

        error: (error) => {
          console.error('Failed to load products', error);

          this.isLoading.set(false);
        },

        complete: () => this.isLoading.set(false),
      });
  }
}
