import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { App } from './app';
import { ListaProductosComponent } from './lista-productos/lista-productos';
import { DescuentoPipe } from './pipes/descuento-pipe';

@NgModule({
  declarations: [
    App,
    ListaProductosComponent,
    DescuentoPipe
  ],
  imports: [
    BrowserModule, FormsModule
  ],
  providers: [],
  bootstrap: [App]
})
export class AppModule { }