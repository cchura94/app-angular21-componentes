import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref, RouterLinkActive, RouterLink } from '@angular/router';
import { Producto } from './producto/producto';
import { Usuario } from './usuario/usuario';
import { Inicio } from './inicio/inicio';
import { Nosotros } from './nosotros/nosotros';
import { Servicios } from './servicios/servicios';
import { Blog } from './blog/blog';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Producto, Usuario, Inicio, Nosotros, Servicios, Blog, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-componentes');
}
