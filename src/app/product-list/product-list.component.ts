import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

interface Product {
  name: string;
  price: number;
  stock: number;
}

@Component({
  selector: 'app-product-list',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent {
  searchText: string = '';

  products: Product[] = [
    { name: 'T-Shirt', price: 350, stock: 10 },
    { name: 'Jeans', price: 1200, stock: 5 },
    { name: 'Sneakers', price: 2500, stock: 0 },
    { name: 'Backpack', price: 900, stock: 7 },
    { name: 'Water Bottle', price: 150, stock: 12 }
  ];

  cart: Product[] = [];

  addToCart(product: Product) {
    if (product.stock > 0) {
      this.cart.push({ ...product, stock: 1 });
      product.stock--;
      localStorage.setItem('cart', JSON.stringify(this.cart));
    }
  }

  get filteredProducts() {
    return this.products.filter(p =>
      p.name.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }
}
