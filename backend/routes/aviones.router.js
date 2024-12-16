import express from "express";
import {
  obtenerAviones,
  obtenerAvionPorId,
  obtenerAvionesPorFiltro,
  nuevoAvion,
  modificarAvion,
  darDeBajaAvion,
} from "../services/aviones.service.js";

const avionesRouter = express.Router();

avionesRouter.get("/", async (req, res, next) => {
  try {
    let aviones = null;
    if (Object.keys(req.query).length !== 0) {
      aviones = await obtenerAvionesPorFiltro(req.query);
    } else {
      aviones = await obtenerAviones();
    }
    res.json(aviones);
  } catch (err) {
    next(err);
  }
});

avionesRouter.get("/:id", async (req, res, next) => {
  try {
    const avion = await obtenerAvionPorId(req.params.id);
    if (avion) {
      res.json(avion);
    } else {
      res.status(404).json({ error: "Avion no encontrado" });
    }
  } catch (err) {
    next(err);
  }
});

avionesRouter.post("/", async (req, res, next) => {
  try {
    const avion = await nuevoAvion(req.body);
    res.status(201).json(avion);
  } catch (err) {
    next(err);
  }
});

avionesRouter.put("/:id", async (req, res, next) => {
  try {
    await modificarAvion(req.params.id, req.body);
    res.sendStatus(204);
  } catch (err) {
    next(err);
  }
});

avionesRouter.delete("/:id", async (req, res, next) => {
  try {
    await darDeBajaAvion(req.params.id);
    res.sendStatus(204);
  } catch (err) {
    next(err);
  }
});

export default avionesRouter;
