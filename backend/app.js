import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import dbInit from "./data/db-init.js";

//aca van imports de middlewares
import errorHandler from "./middlewares/errorHandler.js";
import notFound from "./middlewares/notFound.js";

//aca van imports de ROUTERS
import estado_servidor from "./routes/serverStatus.router.js";
import destinosRouter from "./routes/destinos.router.js";
import tarifasRouter from "./routes/tarifas.router.js";
import avionesRouter from "./routes/aviones.router.js";
import modelosAvionesRouter from "./routes/modeloAviones.router.js";
import aeropuertosRouter from "./routes/aeropuertos.router.js";
import empleadosRouter from "./routes/empleados.router.js";
import pilotosRouter from "./routes/pilotos.router.js";
import matriculasRouter from "./routes/matriculas.router.js";



dotenv.config();

const app = express();

app.use(cors());


app.use(express.json()); // Tranforma los bodys del HTTP en JSON

// LOGS
// if (process.env.LOG === 'true'){
//     app.use(logger);
// }

app.use("/status", estado_servidor);

app
    .use("/destinos", destinosRouter)
    .use("/tarifas", tarifasRouter)
    .use("/aviones", avionesRouter)
    .use("/modelos", modelosAvionesRouter)
    .use("/aeropuertos", aeropuertosRouter)
    .use("/empleados",  empleadosRouter)
    .use("/api/matriculas", matriculasRouter)
    .use("/api/pilotos", pilotosRouter);

app
    .use(errorHandler)
    .use(notFound)
  
async function start() {
  const PORT = process.env.PORT || 3000;

  //Iniciamos conexion con BD
  await dbInit();

  app.listen(PORT, () => {
    console.log(`Servidor iniciado y escuchando en Puerto ${PORT}`);
  });
}

await start();


export default app;
