# NFS Most Wanted Cars

Para abrir el sitio, extrae toda la carpeta y abre `index.html` en tu navegador. Bootstrap 5.3.8, las fuentes y las imágenes van dentro de `assets`, así que puedes usar el proyecto sin conexión.

| Archivo o carpeta          | Qué puedes editar                                              |
| -------------------------- | -------------------------------------------------------------- |
| `index.html`               | Portada y botones hacia las otras pantallas.                   |
| `coches.html`              | Las cinco fichas del Top 05. Cada ficha es un `article`.       |
| `black-list.html`          | Los quince pilotos. Cada piloto es un `li` con tres imágenes.  |
| `style.css`                | Fuentes, colores, tamaños, fondos, diseño móvil y animaciones. |
| `script.js`                | Cuándo se activa la animación al entrar en pantalla.           |
| `assets/images/`           | Imágenes exportadas del diseño.                                |
| `assets/fonts/`            | Fuentes locales usadas por la página.                          |
| `assets/bootstrap.min.css` | Hoja de estilos original de Bootstrap.                         |

El HTML, el CSS y el JavaScript propios incluyen comentarios en español. Los enlaces de navegación y el pie están escritos en las tres páginas. Si cambias un enlace común, actualízalo en las tres.

## Cómo leer las clases de Bootstrap

Empieza por la primera ficha de coches.html. Busca row y sus dos columnas. La foto ocupa 5 de 12 partes y la descripción 7 de 12. Como ambas clases llevan md, al bajar de 768 px cada una ocupa todo el ancho.

- d-flex coloca los elementos en una fila. flex-column los apila.
- align-items-center centra en el eje transversal. justify-content-center centra en el eje principal.
- gap-2 separa elementos. g-4 separa las columnas y las filas de la cuadrícula.
- p-3 añade espacio interior. mb-0 quita el margen inferior.
- visually-hidden oculta el título visualmente y lo mantiene disponible para lectores de pantalla.
- data-reveal es una marca propia que busca script.js para activar la animación.

Prueba cambiar --azul en style.css y recargar Inicio. Luego reduce el ancho de la ventana en Coches para ver cómo se apilan las columnas.
