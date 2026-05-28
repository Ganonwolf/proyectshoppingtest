# Sports Cart - Carrito de Compras Deportivo

Ejemplo simple de aplicación de carrito de compras con:
- **Frontend:** React JS
- **Backend:** Java Spring Boot
- **Base de datos:** MariaDB / MySQL
- **Seguridad:** JWT

## Requisitos
- Docker Desktop
- (Opcional) Java 17+ y Maven 3.9+ para desarrollo backend local
- (Opcional) Node.js 18+ para desarrollo frontend local

## Inicio rápido (todo en Docker)

Levanta base de datos, backend y frontend con un solo comando:

```bash
docker-compose up --build -d
```

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:8080/api
- **Base de datos:** localhost:3306

Para detener:
```bash
docker-compose down
```

## Inicio rápido (desarrollo local)

### 1. Base de datos
```bash
docker-compose up -d db
```

### 2. Backend
```bash
cd backend
mvn spring-boot:run
```

### 3. Frontend
```bash
cd frontend
npm install
npm start
```
El frontend en desarrollo usa `http://localhost:8080/api` (ajusta `src/services/api.js`).

## Funcionalidades incluidas
- Registro y login de usuarios (JWT)
- Validación de email y mayoría de edad (18+)
- Catálogo fijo de artículos deportivos con imagen, descripción, precio y stock
- Búsqueda de artículos
- Carrito de compras por usuario (agregar, eliminar)
- Checkout con confirmación y número de orden
- Ver órdenes con detalle y estado
- Perfil de usuario (consultar/actualizar datos y recuperar contraseña)

## Estructura del proyecto
```
sports-cart-app/
├── backend/          Spring Boot + JPA + Security + JWT
├── frontend/         React + React Router
├── docker-compose.yml
└── README.md
```
