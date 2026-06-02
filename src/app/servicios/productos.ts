import { Injectable } from '@angular/core';

export interface Producto {
  id: number;
  nombre: string;
  precio: number;
  fechaAlta: Date;
  imagen: string
}

@Injectable({
  providedIn: 'root'
})
export class ProductosService {

  private productos: Producto[] = [
  {
    id: 1,
    nombre: 'Notebook Lenovo',
    precio: 850000,
    fechaAlta: new Date('2026-01-10'),
    imagen :'assets/img/notebook1.jpg'
  },
  {
    id: 2,
    nombre: 'Mouse Logitech',
    precio: 15000,
    fechaAlta: new Date('2026-01-11'),
    imagen :'assets/img/mouseRedragon.png'
  },
  {
    id: 3,
    nombre: 'Teclado Redragon',
    precio: 35000,
    fechaAlta: new Date('2026-01-12'),
    imagen :'assets/img/tecladoRedragon.jpg'
  },
  {
    id: 4,
    nombre: 'Monitor Samsung 24',
    precio: 240000,
    fechaAlta: new Date('2026-01-13'),
    imagen :'assets/img/monitorSamsung24.jpg'
  },
  {
    id: 5,
    nombre: 'Auriculares Redragon Zeus',
    precio: 78000,
    fechaAlta: new Date('2026-01-14'),
    imagen :'assets/img/auricularesRedragon.jpg'
  },
  {
    id: 6,
    nombre: 'Webcam Logitech',
    precio: 52000,
    fechaAlta: new Date('2026-01-15'),
    imagen :'assets/img/webcamLogitech.jpg'
  },
  {
    id: 7,
    nombre: 'Disco NVME WD Black',
    precio: 95000,
    fechaAlta: new Date('2026-01-16'),
    imagen :'assets/img/discoNVMWD.jpg'
  },
  {
    id: 8,
    nombre: 'Memoria RAM 16GB',
    precio: 68000,
    fechaAlta: new Date('2026-01-17'),
    imagen :'assets/img/ramDDR5.jpg'
  },
  {
    id: 9,
    nombre: 'Placa de Video RTX 4060',
    precio: 780000,
    fechaAlta: new Date('2026-01-18'),
    imagen :'assets/img/tecladoRedragon.jpg'
  },
  {
    id: 10,
    nombre: 'Fuente Corsair 750W',
    precio: 125000,
    fechaAlta: new Date('2026-01-19'),
    imagen :'assets/img/fuenteCorsair.jpg'
  },
  {
    id: 11,
    nombre: 'Gabinete Gamer',
    precio: 98000,
    fechaAlta: new Date('2026-01-20'),
    imagen :'assets/img/gabineteGamer.jpg'
  },
  {
    id: 12,
    nombre: 'WaterCooler Corsair',
    precio: 210000,
    fechaAlta: new Date('2026-01-21'),
    imagen :'assets/img/waterCooler.jpg'
  },
  {
    id: 13,
    nombre: 'Tablet Samsung',
    precio: 430000,
    fechaAlta: new Date('2026-01-22'),
    imagen :'assets/img/tabletSamsung.jpg'
  },
  {
    id: 14,
    nombre: 'Smartwatch Xiaomi',
    precio: 89000,
    fechaAlta: new Date('2026-01-23'),
    imagen :'assets/img/smartwatch.jpg'
  },
  {
    id: 15,
    nombre: 'Parlante JBL',
    precio: 120000,
    fechaAlta: new Date('2026-01-24'),
    imagen :'assets/img/jblParlante.png'
  },
  {
    id: 16,
    nombre: 'Router ASUS Gamer',
    precio: 67000,
    fechaAlta: new Date('2026-01-25'),
    imagen :'assets/img/routerGamer.JPG'
  },
  {
    id: 17,
    nombre: 'Joystick Xbox',
    precio: 145000,
    fechaAlta: new Date('2026-01-26'),
    imagen :'assets/img/joystickXbox.jpg'
  },
  {
    id: 18,
    nombre: 'Joystick PS5',
    precio: 180000,
    fechaAlta: new Date('2026-01-27'),
    imagen :'assets/img/joystickPS5.jpg'
  },
  {
    id: 19,
    nombre: 'Notebook Alienware',
    precio: 2990000,
    fechaAlta: new Date('2026-01-28'),
    imagen :'assets/img/notebookAlienware.JPG'
  },
  {
    id: 20,
    nombre: 'Oppo Star Wars Edition',
    precio: 950000,
    fechaAlta: new Date('2026-01-29'),
    imagen :'assets/img/oppoStarWars.JPG'
  }
];

  getProductos(): Producto[] {
    return this.productos;
  }

  addProducto(producto: Producto): void {
    this.productos.push(producto);
  }

  deleteProducto(id: number): void {
    this.productos = this.productos.filter(p => p.id !== id);
  }
}