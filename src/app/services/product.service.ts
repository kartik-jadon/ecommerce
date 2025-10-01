import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Product } from './cart.service';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private products: Product[] = [
    { id: 1, name: 'Smartphone', price: 599, image: 'assets/phone.jpg', category: 'Electronics', description: 'Latest smartphone with advanced features' },
    { id: 2, name: 'Laptop', price: 999, image: 'assets/laptop.jpg', category: 'Electronics', description: 'High-performance laptop for work and gaming' },
    { id: 3, name: 'T-Shirt', price: 29, image: 'assets/tshirt.jpg', category: 'Clothing', description: 'Comfortable cotton t-shirt' },
    { id: 4, name: 'Jeans', price: 79, image: 'assets/jeans.jpg', category: 'Clothing', description: 'Premium denim jeans' },
    { id: 5, name: 'Running Shoes', price: 129, image: 'assets/shoes.jpg', category: 'Sports', description: 'Professional running shoes' },
    { id: 6, name: 'Yoga Mat', price: 39, image: 'assets/yoga-mat.jpg', category: 'Sports', description: 'Non-slip yoga mat' },
    { id: 7, name: 'Coffee Maker', price: 149, image: 'assets/coffee-maker.jpg', category: 'Home', description: 'Automatic coffee maker' },
    { id: 8, name: 'Bookshelf', price: 199, image: 'assets/bookshelf.jpg', category: 'Home', description: 'Wooden bookshelf with 5 shelves' }
  ];

  getProducts(): Observable<Product[]> {
    return of(this.products);
  }

  getProductsByCategory(category: string): Observable<Product[]> {
    const filteredProducts = this.products.filter(product => 
      product.category.toLowerCase() === category.toLowerCase()
    );
    return of(filteredProducts);
  }

  getCategories(): string[] {
    return [...new Set(this.products.map(product => product.category))];
  }
}