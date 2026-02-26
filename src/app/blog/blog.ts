import { Component } from '@angular/core';

@Component({
  selector: 'app-blog',
  imports: [],
  template: `
    <!-- Encabezado -->
<section class="bg-gradient-to-r from-red-500 to-red-700 text-white py-20">
  <div class="container mx-auto text-center px-6">
    <h1 class="text-5xl font-bold mb-4">Nuestro Blog</h1>
    <p class="text-xl">Artículos, tutoriales y novedades sobre Angular</p>
  </div>
</section>

<!-- Artículos -->
<section class="py-16 bg-gray-100">
  <div class="container mx-auto px-6">

    <div class="grid md:grid-cols-3 gap-8">

      <!-- Post 1 -->
      <div class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
        <img src="https://images.unsplash.com/photo-1555066931-4365d14bab8c"
             alt="Código Angular"
             class="w-full h-48 object-cover">
        <div class="p-6">
          <h3 class="text-xl font-semibold mb-3">
            Introducción a Angular
          </h3>
          <p class="text-gray-600 mb-4">
            Aprende los fundamentos del framework y cómo comenzar tu primer proyecto.
          </p>
          <button class="text-red-600 font-semibold hover:underline">
            Leer más →
          </button>
        </div>
      </div>

      <!-- Post 2 -->
      <div class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
        <img src="https://images.unsplash.com/photo-1518770660439-4636190af475"
             alt="Desarrollo Web"
             class="w-full h-48 object-cover">
        <div class="p-6">
          <h3 class="text-xl font-semibold mb-3">
            Componentes y Arquitectura
          </h3>
          <p class="text-gray-600 mb-4">
            Descubre cómo estructurar tu aplicación Angular de manera profesional.
          </p>
          <button class="text-red-600 font-semibold hover:underline">
            Leer más →
          </button>
        </div>
      </div>

      <!-- Post 3 -->
      <div class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
        <img src="https://images.unsplash.com/photo-1504639725590-34d0984388bd"
             alt="Programación"
             class="w-full h-48 object-cover">
        <div class="p-6">
          <h3 class="text-xl font-semibold mb-3">
            Optimización y Buenas Prácticas
          </h3>
          <p class="text-gray-600 mb-4">
            Mejora el rendimiento y la escalabilidad de tus aplicaciones.
          </p>
          <button class="text-red-600 font-semibold hover:underline">
            Leer más →
          </button>
        </div>
      </div>

    </div>

  </div>
</section>

<!-- Llamado a suscripción -->
<section class="bg-red-600 text-white py-16">
  <div class="container mx-auto text-center px-6">
    <h2 class="text-3xl font-bold mb-6">Suscríbete a nuestro Blog</h2>
    <p class="mb-8">Recibe contenido exclusivo y novedades directamente en tu correo.</p>
    <div class="flex flex-col md:flex-row justify-center gap-4">
      <input type="email"
             placeholder="Ingresa tu correo"
             class="px-6 py-3 rounded-lg text-gray-800 w-full md:w-96">
      <button class="bg-white text-red-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-200 transition">
        Suscribirme
      </button>
    </div>
  </div>
</section>
  `,
  styles: ``,
})
export class Blog {

}
