import express from 'express';
import path from 'node:path'
import { fileURLToPath } from 'node:url';



//import routes from './routes';
import mainRoutes from './routes/mainRoutes.mjs';

//Inicialización
const app = express();
const PORT = process.env.PORT || 3000;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

//Ejs configuración
//motor de plantillas
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));


//Middlewares Escenciales
// 1. Servir archivos estáticos (CSS, JS, imágenes) desde la carpeta 'public'
app.use(express.static(path.join(__dirname, 'public')));
// 2. Permitir al servidor entender datos de formularios (POST)
app.use(express.urlencoded({ extended: true }));
// 3. Permitir al servidor entender datos en formato JSON
app.use(express.json());

// --- Conexión de Rutas ---
// Le decimos a la app que todas las rutas que empiecen con '/'
// deben ser manejadas por el archivo 'mainRoutes'.
app.use('/', mainRoutes);


// --- Iniciar Servidor ---
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});