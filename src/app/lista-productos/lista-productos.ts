import { Component, OnInit } from '@angular/core';
import { Producto, ProductosService } from '../servicios/productos';

@Component({
  selector: 'app-lista-productos',
  standalone: false,
  templateUrl: './lista-productos.html',
  styleUrl: './lista-productos.css'
})
export class ListaProductosComponent implements OnInit {

  productos: Producto[] = [];

  constructor(private productosService: ProductosService) {}

  ngOnInit(): void {
    this.productos = this.productosService.getProductos();
  }

  eliminarProducto(id: number): void {
    this.productosService.deleteProducto(id);
    this.productos = this.productosService.getProductos();
  }

  agregarProducto(): void {
  this.abrirPopup();
}

onImageSelected(event: any): void {

  const file = event.target.files[0];

  if (!file) return;

  const reader = new FileReader();

  reader.onload = () => {

    this.nuevoProducto.imagen = reader.result as string;

  };

  reader.readAsDataURL(file);
}

  mostrarPopup = false;

nuevoProducto: Producto = {
  id: 0,
  nombre: '',
  precio: 0,
  fechaAlta: new Date(),
  imagen: ''
};

abrirPopup(): void {
  this.nuevoProducto = {
    id: 0,
    nombre: '',
    precio: 0,
    fechaAlta: new Date(),
    imagen : ''
  };

  this.mostrarPopup = true;
}

cerrarPopup(): void {
  this.mostrarPopup = false;
}

guardarProducto(): void {
  const producto: Producto = {
    id: new Date().getTime(),
    nombre: this.nuevoProducto.nombre,
    precio: this.nuevoProducto.precio,
    fechaAlta: new Date(this.nuevoProducto.fechaAlta),
    imagen : this.nuevoProducto.imagen
  };

  this.productosService.addProducto(producto);
  this.productos = this.productosService.getProductos();

  this.cerrarPopup();
}

}