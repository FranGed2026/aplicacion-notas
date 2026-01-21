# 📝 NotesApp - Gestor de Notas Inteligente

Una aplicación web moderna y elegante para gestionar tus notas con sistema de prioridades, búsqueda avanzada y organización mediante drag & drop.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## 🌟 Características Principales

### ✨ Gestión de Notas
- **Crear notas** con título y contenido descriptivo
- **Editar notas** existentes mediante un modal intuitivo
- **Eliminar notas** con confirmación de seguridad
- **Reordenar notas** mediante arrastrar y soltar (drag & drop)

### 🎯 Sistema de Prioridades
- **Alta prioridad** - Color rojo para tareas urgentes
- **Media prioridad** - Color naranja para tareas importantes
- **Baja prioridad** - Color verde para tareas opcionales
- Identificación visual mediante colores y etiquetas

### 🔍 Búsqueda y Filtrado
- **Búsqueda en tiempo real** por título o contenido
- **Filtros por prioridad** para organizar tu vista
- **Resultados instantáneos** mientras escribes

### 💾 Persistencia de Datos
- Almacenamiento automático en el navegador
- Las notas permanecen guardadas al cerrar y reabrir
- Sin necesidad de registro o cuenta

### 🎨 Diseño Moderno
- Interfaz limpia y profesional
- Paleta de colores en tonos blancos y azules
- Animaciones suaves y transiciones fluidas
- Efectos hover en todos los elementos interactivos

### 📱 Diseño Responsivo
- Adaptable a dispositivos móviles
- Optimizado para tablets
- Compatible con navegadores de escritorio
- Experiencia consistente en todas las pantallas

## 🚀 Demo en Vivo

Puedes ver una demo en vivo del proyecto aquí: [Enlace a tu demo]

## 📸 Capturas de Pantalla

### Vista de Escritorio
![Desktop View](screenshots/desktop.png)

### Vista Móvil
![Mobile View](screenshots/mobile.png)

### Edición de Notas
![Edit Modal](screenshots/edit-modal.png)

## 🛠️ Tecnologías Utilizadas

- **HTML5** - Estructura semántica y accesible
- **CSS3** - Estilos modernos con variables CSS y Grid/Flexbox
- **JavaScript Vanilla** - Lógica de aplicación sin frameworks
- **LocalStorage API** - Persistencia de datos en el navegador

## 📋 Requisitos Previos

- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Editor de código (VS Code, Sublime Text, etc.)
- Conocimientos básicos de HTML, CSS y JavaScript

## 🔧 Instalación

### Opción 1: Descarga Directa

1. Clona este repositorio:
```bash
git clone https://github.com/tu-usuario/notes-app.git
```

2. Navega al directorio del proyecto:
```bash
cd notes-app
```

3. Abre el archivo `index.html` en tu navegador preferido.

### Opción 2: Copia Manual

1. Crea una carpeta para tu proyecto
2. Crea tres archivos: `index.html`, `styles.css`, `script.js`
3. Copia el contenido correspondiente en cada archivo
4. Abre `index.html` en tu navegador

## 📁 Estructura del Proyecto

```
notes-app/
│
├── index.html          # Estructura HTML de la aplicación
├── styles.css          # Estilos y diseño visual
├── script.js           # Lógica y funcionalidades
├── README.md           # Documentación del proyecto
│
└── screenshots/        # Capturas de pantalla (opcional)
    ├── desktop.png
    ├── mobile.png
    └── edit-modal.png
```

## 💻 Uso de la Aplicación

### Crear una Nueva Nota

1. Escribe un título en el campo "Título de la nota"
2. Añade el contenido en el área de texto
3. Selecciona la prioridad (Alta, Media o Baja)
4. Haz clic en "Agregar Nota"

### Editar una Nota Existente

1. Haz clic en el ícono de lápiz (✏️) en la nota que deseas editar
2. Modifica el título, contenido o prioridad en el modal
3. Haz clic en "Guardar Cambios"

### Eliminar una Nota

1. Haz clic en el ícono de papelera (🗑️) en la nota
2. Confirma la eliminación en el diálogo

### Reordenar Notas

1. Haz clic y mantén presionado sobre una nota
2. Arrastra la nota a la posición deseada
3. Suelta para completar el reordenamiento

### Buscar Notas

1. Escribe en el campo de búsqueda
2. Los resultados se filtran automáticamente
3. La búsqueda funciona en títulos y contenidos

### Filtrar por Prioridad

1. Haz clic en uno de los botones de filtro (Todas, Alta, Media, Baja)
2. Solo se mostrarán las notas de esa prioridad

## 🎨 Personalización

### Cambiar Colores

Puedes modificar los colores editando las variables CSS en `styles.css`:

```css
:root {
    --primary-blue: #2563eb;
    --light-blue: #3b82f6;
    --dark-blue: #1e40af;
    --priority-high: #ef4444;
    --priority-medium: #f59e0b;
    --priority-low: #10b981;
}
```

### Ajustar Animaciones

Las animaciones se pueden personalizar modificando los valores de `transition` y `animation` en el archivo CSS.

### Modificar Límites de Caracteres

En el archivo `index.html`, puedes ajustar los atributos `maxlength`:

```html
<input type="text" id="noteTitle" maxlength="50">
<textarea id="noteContent" maxlength="500"></textarea>
```

## 🔒 Seguridad

- **Prevención XSS**: Todo el contenido del usuario es escapado antes de renderizarse
- **Almacenamiento local**: Los datos solo se guardan en tu navegador
- **Sin backend**: No se envía información a servidores externos

## 🌐 Compatibilidad de Navegadores

| Navegador | Versión Mínima |
|-----------|----------------|
| Chrome    | 90+            |
| Firefox   | 88+            |
| Safari    | 14+            |
| Edge      | 90+            |
| Opera     | 76+            |

## 📱 Responsive Breakpoints

- **Desktop**: > 768px
- **Tablet**: 481px - 768px
- **Mobile**: < 480px

## 🐛 Solución de Problemas

### Las notas no se guardan

- Verifica que tu navegador permita el uso de LocalStorage
- Comprueba que no estés en modo incógnito/privado
- Limpia la caché del navegador y recarga la página

### El drag & drop no funciona

- Asegúrate de usar un navegador compatible
- Verifica que JavaScript esté habilitado
- Intenta con otro navegador para descartar problemas

### Los estilos no se cargan correctamente

- Verifica que `styles.css` esté en la misma carpeta que `index.html`
- Comprueba la ruta en la etiqueta `<link>` del HTML
- Limpia la caché del navegador

## 🚀 Mejoras Futuras

- [ ] Categorías personalizadas para las notas
- [ ] Exportar notas a JSON/PDF
- [ ] Modo oscuro
- [ ] Recordatorios y notificaciones
- [ ] Sincronización en la nube
- [ ] Compartir notas mediante URL
- [ ] Adjuntar imágenes a las notas
- [ ] Markdown support
- [ ] Estadísticas de uso

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Si deseas mejorar este proyecto:

1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 👨‍💻 Autor

**[Tu Nombre]**

- GitHub: [@tu-usuario](https://github.com/tu-usuario)
- LinkedIn: [Tu Perfil](https://linkedin.com/in/tu-perfil)
- Portfolio: [tu-sitio.com](https://tu-sitio.com)

## 🙏 Agradecimientos

- Inspiración de diseño: Material Design y Apple Design Guidelines
- Iconos: Diseñados con SVG personalizado
- Comunidad de desarrolladores por el feedback

## 📞 Contacto

Si tienes preguntas o sugerencias, no dudes en contactarme:

- Email: tu-email@ejemplo.com
- Twitter: [@tu_usuario](https://twitter.com/tu_usuario)

---

⭐ Si este proyecto te resultó útil, considera darle una estrella en GitHub

**Hecho con ❤️ y mucho ☕**