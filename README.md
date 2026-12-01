API gestion de Libros
permite gestionar una colección de libros mediante un CRUD completo, incorporando autenticación de usuarios con JWT (JSON Web Tokens), validaciones de datos y manejo centralizado de errores.

Tecnologías utilizadas:

**Node.js y Express: servidor web y enrutamiento REST.
**MongoDB y Mongoose: base de datos NoSQL y modelado de esquemas.
**JSON Web Token (jsonwebtoken): autenticación y protección de rutas privadas.
**Bcrypt (bcryptjs): encriptación segura de contraseñas.
**Dotenv (dotenv): gestión de variables de entorno.
**Nodemon: reinicio automático del servidor en entorno de desarrollo.

Requisitos previos

**Node.js (v18 o superior recomendado).
**Una instancia de MongoDB local en ejecución o una cuenta en MongoDB Atlas.

Instalación

Clona este repositorio en tu máquina local:
git clone <URL_DE_TU_REPOSITORIO>
cd tp_back_end


Instala las dependencias del proyecto:
npm install

Configuración
Crea un archivo .env en la raíz del proyecto tomando como referencia .env.example:
cp .env.example .env


Completa las variables de entorno en .env:

PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/api_libros
JWT_SECRET=tu_clave_secreta_jwt_aqui
JWT_EXPIRES_IN=1d

Ejecución
Modo desarrollo (con recarga automática mediante nodemon):
npm run dev


Modo producción:
npm start


El servidor quedará disponible en http://localhost:3000.
