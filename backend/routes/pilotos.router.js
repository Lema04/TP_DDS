import appExpress from "express";
import {
    obtenerPilotos,
    obtenerPilotosPorId,
    obtenerPilotosPorFiltro,
    crearPilotos,
    actualizarPilotos,
    deletePilotos,
} from "../services/pilotos.service.js";

const pilotosRouter = appExpress.Router();

pilotosRouter.get("/", async (req, res, next) => {
    try {
        let pilotos = null;

        if (Object.keys(req.query).length === 0) {
            console.log("general");
            pilotos = await obtenerPilotos();
        }
        else pilotos = await obtenerPilotosPorFiltro(req.query);

        res.json(pilotos);
    }
    catch (err) {
        next(err);
    }
});

  

pilotosRouter.post("/", async (req, res, next) => {
    try {
        const pilotos = await crearPilotos(req.body);
        res.status(201).json(pilotos);
    }
    catch (err) {
        next(err);
    }
});

pilotosRouter.get("/:id", async (req, res, next) => {
    try {
        const pilotos = await obtenerPilotosPorId(req.params.id);
        if (pilotos) {
            res.json(pilotos);
        }
        else {
            res.status(404).send("Piloto not found");
        }
    }
    catch (err) {
        next(err);
    }
});

pilotosRouter.put("/:id", async (req, res, next) => {
    try {
        await actualizarPilotos(req.params.id, req.body);
        res.sendStatus(204);
    }
    catch (err) {
        next(err);
    }
});

pilotosRouter.delete("/:id", async (req, res, next) => {
    try {
        await deletePilotos(req.params.id);
        res.sendStatus(204);
    }
    catch (err) {
        next(err);
    }
});


export default pilotosRouter;
