import { Component } from '@angular/core';

@Component({
  selector: 'app-barra-navegacion-component',
  imports: [],
  templateUrl: './barra-navegacion-component.html',
  styleUrl: './barra-navegacion-component.css',
})
export class BarraNavegacionComponent {
  logo: string = "assets/logo.png";
  logoExterna: string = 'https://angular.io/assets/images/logos/angular/angular.png';
}
