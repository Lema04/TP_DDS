import appExpress from "express";
import {
  getDestinos,
  createDestino,
  updateDestino,
  deleteDestino,
  getDestinoPorNombre,
  getDestinoPorId
} from "../services/destinos.sevice.js";

const destinosRouter = appExpress.Router();

destinosRouter.get("/", async (req, res,next) => {
    try {
        let destino = null;

        if (Object.keys(req.query).length === 0) {
            console.log("general");
            destino = await getDestinos();
        }
        else destino = await getDestinoPorNombre(req.query);

        res.json(destino);
    }
    catch (err) {
        next(err);
    }
});

destinosRouter.post("/", async (req, res, next) => {
  try {
    const destino = await createDestino(req.body);
    res.status(201).json(destino);
  } catch (error) {
    next(error);
  }
});

destinosRouter.put("/:id", async (req, res, next) => {
  try {
    await updateDestino(req.params.id, req.body);
    res.sendStatus(204);
  } catch (error) {
    next(error);
  }
});

destinosRouter.delete("/:id", async (req, res, next) => {
  try {
    await deleteDestino(req.params.id);
    res.sendStatus(204);
  } catch (error) {
    next(error);
  }
});


destinosRouter.get("/:id", async (req, res, next) => {
  try {
      const destino = await getDestinoPorId(req.params.id);
      if (destino) {
          res.json(destino);
      }
      else {
          res.status(404).send("Destino not found");
      }
  }
  catch (err) {
      next(err);
  }
});


export default destinosRouter;
