import { Component, OnInit } from '@angular/core';
import { ProductoInterface } from '../../interface/productos/producto-interface';
import { FormsModule } from '@angular/forms';
import { ProductoService } from '../../services/producto/producto-service';

@Component({
  selector: 'app-productos-component',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './productos-component.html',
  styleUrl: './productos-component.css',
})
export class ProductosComponent implements OnInit{
  //Declaracion de variables
  producto: ProductoInterface = {
    nombre: "",
    precio: undefined 
  };
  
  productos: ProductoInterface[] = [];
  
  /*--------------------------------------*/
  //Constructor
  constructor(private productoService: ProductoService) { }
  
  /*------------------------------------- */
  
  ngOnInit(): void {
    this.listarProductos();
  }
  listarProductos() {
    this.productoService.listarProductos().subscribe(
      lista => {
        this.productos = lista
        console.log(this.productos);
      }
    );
  }
  
  guardar() {
    this.productoService.guardar(this.producto);
  }
}
