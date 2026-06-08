import express from "express";
import enviroments from "./src/api/config/enviroments.js";
import cors from "cors";
import { productRoutes, userRoutes } from "./src/api/routes/index.js";
import { loggerUrl } from "./src/api/middlewares/middlewares.js";

const app = express();
const PORT = enviroments.port;

// Middlewares de aplicación
// Aplicamos a nivel global para todas las solicitudes: autenticación, registro de solicitudes o logging, analisis del cuerpo de la solicitud body parsing

// Sirve para parsear el JSON del body (peticiones post/put/patch)
app.use(express.json()); 

app.use(cors());  

// Sirve para analizar y loguear todas las solicitudes
app.use(loggerUrl);

// Rutas
// Ruta de productos de nuestra API rest
app.use("/api/products", productRoutes);
// Ruta de usuarios de nuestra API rest
app.use("/api/users", userRoutes);

app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}.`);
})