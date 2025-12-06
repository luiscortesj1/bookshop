# 📚 BookHub — Biblioteca Digital (Proyecto Final)

BookHub es una aplicación web desarrollada en **React + Vite** que permite visualizar un catálogo de libros, buscar por título, ver detalles completos y alquilar libros.  
También permite visualizar los libros alquilados, extender su fecha de entrega y eliminarlos del historial.

Este proyecto se aplicaron buenas prácticas, componentes reutilizables, custom hooks, manejo de estado y almacenamiento local.

---

## 🚀 Tecnologías utilizadas

- **React.js**
- **Vite**
- **React Router DOM**
- **CSS BEM**
- **localStorage**
- **JavaScript ES6**
- **HTML5 + CSS3**

---

## 📁 Estructura de carpetas principal
src/
├── components/
│ ├── BookCard/
│ ├── RentalCard/
│ ├── Header/
│ ├── Footer/
│ ├── SearchBar/
│ └── Modal/
│
├── hooks/
│ └── useFetchBooks.js
│
├── pages/
│ ├── Home.jsx
│ ├── Books.jsx
│ ├── BookDetail.jsx
│ └── Rentals.jsx
│
├── styles/
│ ├── base.css
│ ├── variables.css
│ └── components/
│ ├── header.css
│ ├── footer.css
│ ├── home.css
│ ├── book-list.css
│ ├── book-card.css
│ ├── book-detail.css
│ ├── search-bar.css
│ ├── rentals.css
│ └── rental-card.css
│
├── App.jsx
└── main.jsx
public/
└── booksMock.json



---

## 📖 Funcionalidades del proyecto

### ✅ **1. Home con diseño moderno**
- Sección hero
- Información de la app
- Características en tarjetas

### ✅ **2. Vista de libros (Books.jsx)**
- Lista de libros desde `booksMock.json`
- Búsqueda en tiempo real
- Estilos en grid responsive

### ✅ **3. Detalle de libro (BookDetail.jsx)**
- Datos completos del libro
- Portada a gran tamaño
- Botón para alquilar
- Modal informativo opcional
- Redirección automática a los alquileres

### ✅ **4. Alquiler de libros**
- Se guarda todo en `localStorage`
- Fecha de alquiler y fecha de vencimiento
- Verificación de si ya está alquilado

### ✅ **5. Vista de alquileres (Rentals.jsx)**
- Lista completa de libros alquilados
- Botón para **extender +7 días**
- Botón para **eliminar alquiler**
- Tarjetas modernas con CSS BEM

### ✅ **6. Custom Hook: `useFetchBooks`**
- Maneja la carga de libros
- Filtra según búsqueda
- Controla estados de loading y error

### ✅ **7. Responsividad completa**
- Adaptado para escritorio, tablet, móvil

### ✅ **8. Footer profesional**
- Enlaces
- Iconos sociales
- Mensaje final “Hecho con ❤️ en React”

---

## 🔧 Instalación y ejecución

### 1️⃣ Clonar el repositorio
### 2️⃣ Instalar dependencias - npm install
### 3️⃣ Correr el proyecto - npm run dev


