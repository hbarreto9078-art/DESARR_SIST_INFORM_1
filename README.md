# UI Kit - Sistema de Control de Rescates y Adopciones Animales

Librería de componentes visuales reutilizables desarrollada en **CSS3 puro**, aplicando variables CSS (`:root`), modelo de cajas (`border-box`), selectores avanzados y diseño adaptable.

## Estructura del Proyecto
- `index.html`: Catálogo visual con ejemplos funcionales de cada componente.
- `style.css`: Hoja de estilos principal con variables corporativas y clases modulares.
- `README.md`: Documentación de uso de los componentes.

## Guía de Uso de Componentes

### 1. Botones
Utilice la clase base `.btn` combinada con una variante semántica:
- `.btn .btn-primary`: Acciones principales (ej. Guardar, Adoptar).
- `.btn .btn-secondary`: Acciones alternativas o navegación.
- `.btn .btn-danger`: Alertas críticas o eliminación.

### 2. Formularios
Envuelva cada campo en `.form-group`, usando `.form-label` para etiquetas y `.form-control` en `<input>` y `<select>` para aplicar bordes, espaciado y estado `:focus`.

### 3. Alertas / Badges
Use `.badge` junto con el nivel de urgencia:
- `.badge-high`: Urgencia Alta (Rojo).
- `.badge-medium`: Urgencia Media (Ámbar).
- `.badge-low`: Urgencia Baja / Adoptable (Verde).

### 4. Tarjetas (Cards)
Contenedor `.card` estructurado internamente con `.card-header`, `.card-body` y `.card-footer`, organizado mediante la grilla adaptable `.cards-grid`.