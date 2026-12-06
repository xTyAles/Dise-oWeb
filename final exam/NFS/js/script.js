/**
 * Activa las animaciones de entrada compartidas por las tres páginas.
 * El HTML y Bootstrap se encargan de la navegación y de la cuadrícula.
 */
'use strict';

// matchMedia consulta la preferencia de accesibilidad del sistema operativo.
const prefiereMenosMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)');

// El script se carga con defer, así que aquí ya podemos encontrar los elementos del HTML.
if (!prefiereMenosMovimiento.matches) {
  // En Inicio se anima la introducción al cargar. En las otras páginas puede no existir.
  const introduccion = document.querySelector('[data-intro]');
  introduccion?.classList.add('motion-active');

  // IntersectionObserver avisa cuando una ficha entra en la ventana del navegador.
  // Si el navegador carece de esta API, el contenido sigue visible con los estilos base.
  if ('IntersectionObserver' in window) {
    const fichas = document.querySelectorAll('[data-reveal]');
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (entrada.isIntersecting) {
            // CSS define el desplazamiento, la opacidad inicial y la duración.
            entrada.target.classList.add('motion-active');

            // Se deja de observar para que la animación ocurra una vez por visita.
            observador.unobserve(entrada.target);
          }
        }
      },
      { threshold: 0.12 },
    ); // Activa la animación al entrar un 12 % de la ficha.

    // Cada ficha puede entrar a la ventana en un momento distinto al desplazarse.
    for (const ficha of fichas) {
      observador.observe(ficha);
    }
  }
}
