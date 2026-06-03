import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Producto{
  id:number
  nombre:string
  precio:number
}

@Component({
  selector: 'app-root',
  standalone:true,
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ejercicio-repaso');

  usuarioLogueado: boolean  = false; 
  Nombre: string='bentru7';

IniciarSesion() {
    this.usuarioLogueado = true;
  }

CerrarSesion(){
  this.usuarioLogueado = false;
}

  productos: Producto []=[

{id:1,nombre:'Teclado',precio:6700},
{id:2,nombre:'PC gaming',precio:15000},
{id:3,nombre:'Mouse',precio:2000},
{id:4,nombre:'Celular',precio:1000}

];

vaciarLista() {
    this.productos = [];
  }

  busqueda: string='';

get productosFiltrados(): Producto[] { 
  if (!this.busqueda.trim()) return this.productos; 
  return this.productos.filter(p => 
    p.nombre.toLowerCase().includes(this.busqueda.toLowerCase()) 
  ); 
};

categoria: string= 'electronica';
}
