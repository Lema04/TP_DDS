import appExpress from "express";

import { obtenerAeropuertos, 
    obtenerAeropuertosPorId, 
    createAeropuertos, 
    updateAeropuertos, 
    deleteAeropuertos, 
    obtenerAeropuertoPorFiltro} from "../services/aeropuertos.services.js";

const aeropuertosRouter = appExpress.Router()

aeropuertosRouter.get("/", async (req, res, next) => {
    try {
        let aeropuertos = null;
        
        if (Object.keys(req.query).length === 0) {
            // realizo la consulta a la base de datos.
            aeropuertos = await obtenerAeropuertos();
        }
        else {
            aeropuertos = await obtenerAeropuertoPorFiltro(req.query);
        }
        
        // envío la respuesta con el resultado de la consulta.
        res.json(aeropuertos);
    }
    catch (error) {
        next(error)
    }
});

aeropuertosRouter.post("/", async (req, res, next) => {
    try {
        const aeropuertos = await createAeropuertos(req.body);
        res.status(201).json(aeropuertos);
    }
    catch (err) {
        next(err);
    }
});

aeropuertosRouter.get("/:id", async (req, res, next) => {
    try {
        const aeropuertos = await obtenerAeropuertosPorId(req.params.id);
        if (aeropuertos) {
            res.json(aeropuertos);
        }
        else {
            res.status(404).send("Aeropuertos not found");
        }
    }
    catch (err) {
        next(err);
    }
});

aeropuertosRouter.put("/:id", async (req, res, next) => {
    try {
        await updateAeropuertos(req.params.id, req.body);
        res.sendStatus(204);
    }
    catch (err) {
        next(err);
    }
});

aeropuertosRouter.delete("/:id", async (req, res, next) => {
    try {
        await deleteAeropuertos(req.params.id);
        res.sendStatus(204);
    }
    catch (err) {
        next(err);
    }
});

export default aeropuertosRouter