import { Routes } from '@angular/router';
import { Inicio } from './inicio/inicio';
import { Nosotros } from './nosotros/nosotros';
import { Servicios } from './servicios/servicios';
import { Blog } from './blog/blog';
import { Producto } from './producto/producto';

export const routes: Routes = [
    {
        path: '',
        component: Inicio
    },
    {
        path: 'acercade',
        component: Nosotros
    },
    {
        path: 'servicios',
        component: Servicios
    },
    {
        path: 'blog',
        component: Blog
    },
    {
        path: 'productos',
        component: Producto
    }
];
