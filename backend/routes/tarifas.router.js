import appExpress from "express";
import {
  getTarifas,
  createTarifa,
  updateTarifa,
  deleteTarifa,
  getTarifaPorFiltro,
  getTarifaPorId
} from "../services/tarifas.service.js";

const tarifasRouter = appExpress.Router();

tarifasRouter.get("/", async (req, res, next) => {
  try {
    let tarifas = null;

    if (Object.keys(req.query).length === 0) {
      console.log("general");
      tarifas = await getTarifas();
    } else tarifas = await getTarifaPorFiltro(req.query);

    res.json(tarifas);
  } catch (err) {
    next(err);
  }
});

tarifasRouter.post("/", async (req, res, next) => {
  try {
    const tarifa = await createTarifa(req.body);
    res.status(201).json(tarifa);
  } catch (error) {
    next(error);
  }
});

tarifasRouter.put("/:id", async (req, res, next) => {
  try {
    await updateTarifa(req.params.id, req.body);
    res.sendStatus(204);
  } catch (error) {
    next(error);
  }
});

tarifasRouter.delete("/:id", async (req, res, next) => {
  try {
    await deleteTarifa(req.params.id);
    res.sendStatus(204);
  } catch (error) {
    next(error);
  }
});


tarifasRouter.get("/:id", async (req, res, next) => {
  try {
      const tarifa = await getTarifaPorId(req.params.id);
      if (tarifa) {
          res.json(tarifa);
      }
      else {
          res.status(404).send("Tarifa not found");
      }
  }
  catch (err) {
      next(err);
  }
});


export default tarifasRouter;