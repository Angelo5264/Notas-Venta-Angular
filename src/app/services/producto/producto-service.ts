import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ProductoInterface } from '../../interface/productos/producto-interface';
import { Observable } from 'rxjs';
import { ProductoInterfaceBD } from '../../interface/productos/producto-interface-bd';

@Injectable({
  providedIn: 'root',
})
export class ProductoService {
  private url = "http://localhost:8080/producto";
  
  constructor(private http: HttpClient) { }
  
  guardar(producto: ProductoInterface) {
    this.http.post<ProductoInterface>(this.url, producto);
  }
  listarProductos():Observable<ProductoInterfaceBD []> {
    return this.http.get<ProductoInterfaceBD[]>(this.url);
  }
}
