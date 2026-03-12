import { Routes } from '@angular/router';
import { InicioComponent } from './module/inicio-component/inicio-component';
import { NotaVentaComponent } from './module/nota-venta-component/nota-venta-component';
import { ProductosComponent } from './module/productos-component/productos-component';
import { HistorialComponent } from './module/historial-component/historial-component';

export const routes: Routes = [
  { path: '', redirectTo: 'inicio', pathMatch: 'full' },
  { path: 'inicio', component: InicioComponent },
  { path: 'notaVenta', component: NotaVentaComponent },
  { path: 'productos', component: ProductosComponent },
  { path: 'historial', component: HistorialComponent}
];
