import { FeaturedProducts } from './../services/featured-products';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Categories } from './../services/categories';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatToolbarModule } from '@angular/material/toolbar';
import { finalize } from 'rxjs';
import { Category } from './categories';
import { Featured } from './featured';
import { MatIconModule } from '@angular/material/icon';
import { Footer } from '../footer/footer';

@Component({
  selector: 'app-home',
  imports: [
    MatCardModule,
    MatProgressSpinnerModule,
    MatToolbarModule,
    MatIconModule,
    Footer
],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  protected categoryObject = signal<Category[]>([]);
  protected featuredObject = signal<Featured[]>([]);

  protected categoriesLoading = signal(true);
  protected featuredLoading = signal(true);
  protected categoriesError = signal<string | null>(null);
  protected featuredError = signal<string | null>(null);

  protected categoriesService = inject(Categories);
  protected featuredService = inject(FeaturedProducts);
  private readonly destroyRef = inject(DestroyRef);

  protected goToLaptopsButton() {
    alert('hello');
  }

  protected goToFeaturedButton() {
    alert('hello');
  }

  ngOnInit(): void {
    this.loadCategories();
    this.loadFeatured();
  }

  loadCategories(): void {
    this.categoriesService
      .getCategories()
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.categoriesLoading.set(false)),
      )
      .subscribe({
        next: (categories) => this.categoryObject.set(categories),
        error: (error) => {
          this.categoriesError.set('Could not load categories.');
          console.error('Failed to load categories', error);
        },
      });
  }

  loadFeatured(): void {
    this.featuredService
      .getFeatured()
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.featuredLoading.set(false)),
      )
      .subscribe({
        next: (featured) => this.featuredObject.set(featured),
        error: (error) => {
          this.featuredError.set('Could not load featured items.');
          console.error('Failed to load featured items', error);
        },
      });
  }
}
