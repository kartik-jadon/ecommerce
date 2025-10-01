import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { HeaderComponent } from './components/header.component';
import { HeroSectionComponent } from './components/hero-section.component';
import { CategoriesComponent } from './components/categories.component';
import { ProductListComponent } from './components/product-list.component';
import { CartModalComponent } from './components/cart-modal.component';
import { FooterComponent } from './components/footer.component';

import { CartService } from './services/cart.service';
import { ProductService } from './services/product.service';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    HeroSectionComponent,
    CategoriesComponent,
    ProductListComponent,
    CartModalComponent,
    FooterComponent
  ],
  imports: [
    BrowserModule,
    FormsModule
  ],
  providers: [
    CartService,
    ProductService
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }