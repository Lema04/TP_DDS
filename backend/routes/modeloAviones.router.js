import express from "express";
import {
  obtenerModelosAvion,
  obtenerModeloAvionPorId,
  obtenerModelosPorFiltro,
  crearModeloAvion,
  actualizarModeloAvion,
  borrarModeloAvion,
} from "../services/modelosAvion.service.js";

const modelosAvionesRouter = express.Router();

modelosAvionesRouter.get("/", async (req, res, next) => {
  try {
    let modelos = null;
    if (Object.keys(req.query).length !== 0) {
      modelos = await obtenerModelosPorFiltro(req.query);
    } else {
      modelos = await obtenerModelosAvion();
    }
    res.json(modelos);
  } catch (err) {
    next(err)
  }
});

modelosAvionesRouter.get("/:id", async (req, res, next) => {
  try {
    const modelo = await obtenerModeloAvionPorId(req.params.id);
    if (modelo) {
      res.json(modelo);
    } else {
      res.status(404).json({ error: "Modelo de avion no encontrado" });
    }
  } catch (err) {
    next(err);
  }
});

modelosAvionesRouter.post("/", async (req, res, next) => {
  try {
    const modelo = await crearModeloAvion(req.body);
    res.status(201).json(modelo);
  } catch (err) {
    next(err);
  }
});

modelosAvionesRouter.put("/:id", async (req, res, next) => {
  try {
    const modelo = await actualizarModeloAvion(req.params.id, req.body);
    res.sendStatus(204);
  } catch (err) {
    next(err);
  }
});

modelosAvionesRouter.delete("/:id", async (req, res, next) => {
  try {
    await borrarModeloAvion(req.params.id);
    res.sendStatus(204);
  } catch (err) {
    next(err);
  }
});

export default modelosAvionesRouter;
