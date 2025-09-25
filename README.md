🛒 Proyecto Ecommerce - Backend

Este proyecto es un backend para un sistema de Ecommerce, desarrollado con Node.js, Express, MongoDB Atlas y JWT para autenticación con cookies seguras.
Incluye gestión de productos, carritos de compra, tickets de compra y autenticación de usuarios.

🚀 Tecnologías usadas

Node.js

Express.js

MongoDB Atlas

Mongoose

Passport.js (estrategias local y JWT)

Handlebars (para vistas dinámicas)

Socket.IO (para actualizaciones en tiempo real)

⚙️ Instalación y configuración

Clona el repositorio:
git clone https://github.com/tuusuario/ecommerce-backend.git

cd ecommerce-backend

Instala dependencias:
npm install

Crea un archivo .env en la raíz del proyecto con el siguiente contenido (ajusta con tus datos de Atlas y tu clave JWT):

PORT=8080
MONGO_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/ecommerce?retryWrites=true&w=majority&appName=ecommerce
JWT_SECRET=tu_clave_super_segura
JWT_EXPIRES_IN=1h
COOKIE_NAME=token

Levanta el servidor:
npm start

El servidor estará disponible en:
👉 http://localhost:8080

📌 Endpoints principales
🔑 Autenticación (Sessions)

POST /api/sessions/register → Registrar usuario
Ejemplo body:
{
"first_name": "Mateo",
"last_name": "Perez",
"email": "mateo@example.com
",
"age": 25,
"password": "miPassword123"
}

POST /api/sessions/login → Iniciar sesión (recibe cookie con JWT)
{
"email": "mateo@example.com
",
"password": "miPassword123"
}

GET /api/sessions/current → Devuelve info del usuario autenticado (requiere cookie).

POST /api/sessions/logout → Cierra sesión (borra cookie).

📦 Productos

GET /api/products → Listar productos

POST /api/products → Crear producto (solo admin)

PUT /api/products/:id → Editar producto

DELETE /api/products/:id → Eliminar producto

🛒 Carritos

POST /api/carts → Crear un carrito

GET /api/carts/:id → Ver carrito

POST /api/carts/:id/product/:pid → Agregar producto a carrito

DELETE /api/carts/:id/product/:pid → Quitar producto del carrito

POST /api/carts/:id/purchase → Finalizar compra (genera ticket)

🎟️ Tickets

Cuando un carrito finaliza la compra, se genera un ticket en la colección tickets con:

ID único

Fecha y hora

Productos comprados

Total de la compra

🧪 Cómo probar con Postman

Registro → POST http://localhost:8080/api/sessions/register

Login → POST http://localhost:8080/api/sessions/login
 (guardar cookie recibida)

Ver usuario actual → GET http://localhost:8080/api/sessions/current
 (incluye cookie en la petición)

Probar productos y carritos con los endpoints listados.

✨ Próximos pasos

Agregar roles de usuario (admin, user).

Proteger rutas sensibles con middleware de autorización.

Mejorar seguridad con HTTPS y cookies secure.

Implementar tests automáticos con Jest o Mocha.

👨‍💻 Autor

Proyecto desarrollado por Mateo ✌️# backend2preen1
