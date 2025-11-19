
# Fake Store – Catálogo de Productos (Consumo de API)

Este proyecto consiste en la construcción de una página web que consume la **Fake Store API** para mostrar un catálogo dinámico de productos.
Todo el contenido (títulos, descripciones y categorías) se presenta en **inglés**, ya que la API original proporciona la información en ese idioma.

El objetivo principal del proyecto es practicar el consumo de APIs, la manipulación del DOM con JavaScript y la organización modular de un sitio web utilizando HTML, CSS y JS.

---

## Características principales

* Consumo de Fake Store API mediante `fetch()`.
* Renderizado dinámico de productos directamente desde la API.
* Separación modular de archivos HTML, CSS y JavaScript.
* Uso de fragmentos (header y footer) para reutilización de componentes.
* Estructura clara y escalable para proyectos más grandes.

---

## Tecnologías utilizadas

* **HTML5** – Estructura del sitio y organización del contenido.
* **CSS3** – Estilos, layout y diseño adaptable.
* **JavaScript (ES6+)** – Lógica, consumo de API, eventos y manipulación del DOM.
* **Fake Store API** – Fuente de datos utilizada para poblar el catálogo.

---

## API utilizada

**Fake Store API**
[https://fakestoreapi.com/](https://fakestoreapi.com/)

Se utiliza el endpoint `/products` para obtener la lista completa de productos.

### Ejemplo de consumo

```javascript
fetch("https://fakestoreapi.com/products")
  .then(res => res.json())
  .then(data => console.log(data));
```

---

## Arquitectura del proyecto

La estructura utilizada en este repositorio es la siguiente:

```
PROYECTOPROMESA/
│
├── .vscode/
│
├── css/
│   ├── about.css
│   ├── footer.css
│   ├── header.css
│   ├── productos.css
│   └── style.css
│
├── images/
│   └── logo.png
│
├── js/
│   ├── ejemploPromesa.txt
│   ├── main.js
│   └── productos.js
│
├── about.html
├── footer.html
├── header.html
├── index.html
└── productos.html
```

---

## Instalación y uso

1. Clonar el repositorio:

```bash
git clone https://github.com/tu-usuario/tu-repo.git
```

2. Abrir la carpeta del proyecto:

```bash
cd tu-repo
```

3. Ejecutar el archivo `index.html` en el navegador.

El proyecto no requiere servidor backend ni instalación adicional.

---

## Objetivos de aprendizaje

* Consumo de recursos externos mediante APIs REST.
* Buenas prácticas en la separación de archivos HTML, CSS y JS.
* Manejo de promesas y peticiones HTTP con JavaScript.
* Renderizado dinámico de contenido en el DOM.
* Organización profesional de un proyecto web.

---

## Contribuciones

Este proyecto es de práctica; cualquier mejora en estructura, documentación o estilo es bienvenida.

---

## Licencia

Este proyecto se distribuye con fines educativos y puede ser utilizado libremente para aprendizaje o experimentación.

---

## Proyección y futuras mejoras

El proyecto se encuentra en una fase inicial enfocada en el consumo de API y la construcción de la interfaz. Sin embargo, se contemplan futuras ampliaciones para acercarlo más a un sitio funcional y orientado al usuario real:

### Integración de reseñas de usuarios

* Implementación de una pestaña o sección dedicada a reseñas.
* Visualización de comentarios, calificaciones y experiencia de compradores.
* Posible conexión con una base de datos para almacenar y mostrar opiniones reales.

### Página de contacto

* Creación de una sección independiente con formulario de contacto.
* Validaciones completas en frontend.
* Envío de mensajes mediante un backend (por ejemplo, Node.js o Java con Spring Boot).
* Integración con correo electrónico o herramientas de mensajería.

### Backend para funcionalidades reales

Para evolucionar el proyecto hacia un sitio funcional, se proyecta integrar tecnologías de backend con el fin de manejar datos dinámicos:

* Uso de **Node.js**, **Express**, **Java (Spring Boot)** u otros frameworks para construir servicios reales.
* Gestión de usuarios, autenticación y almacenamiento de productos.
* Persistencia de datos con bases de datos como **MySQL**, **PostgreSQL**, **MongoDB** o **Firebase**.
* Implementación de rutas protegidas, CRUD de productos y manejo seguro de información.
* Creación de un endpoint propio para reseñas, contacto y productos personalizados.

### Escalabilidad del proyecto

Estas mejoras permitirían pasar de una aplicación de práctica basada en una API externa a un **sitio completo**, con:

* Gestión interna de contenido.
* Panel administrativo.
* Información dinámica persistente.
* Experiencia más profesional para el usuario final.

---


