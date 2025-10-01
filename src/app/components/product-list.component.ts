import { Component, OnInit } from '@angular/core';
import { ProductService } from '../services/product.service';
import { CartService, Product } from '../services/cart.service';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  selectedCategory: string = 'All';
  categories: string[] = [];

  constructor(
    private productService: ProductService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.productService.getProducts().subscribe(products => {
      this.products = products;
      this.filteredProducts = products;
    });
    
    this.categories = ['All', ...this.productService.getCategories()];
  }

  filterByCategory(category: string): void {
    this.selectedCategory = category;
    if (category === 'All') {
      this.filteredProducts = this.products;
    } else {
      this.filteredProducts = this.products.filter(product => 
        product.category === category
      );
    }
  }

  addToCart(product: Product): void {
    this.cartService.addToCart(product);
  }

  getProductImage(product: Product): string {
    return product.image || 'assets/placeholder.jpg';
  }
}