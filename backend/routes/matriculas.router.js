import appExpress from "express";
import { obtenerMatriculas,
    createMatricula,
    obtenerMatriculaPorId,
    updateMatricula,
    deleteMatricula,
    getMatriculaPorNombre } from "../services/matricula.service.js";

const matriculasRouter = appExpress.Router();



matriculasRouter.get("/", async (req, res,next) => {
    try {
        let matricula = null;

        if (Object.keys(req.query).length === 0) {
            console.log("general");
            matricula = await obtenerMatriculas();
        }
        else matricula = await getMatriculaPorNombre(req.query);

        res.json(matricula);
    }
    catch (err) {
        next(err);
    }
});

matriculasRouter.post("/", async (req, res, next) => {
    try {
        const matricula = await createMatricula(req.body);
        res.status(201).json(matricula);
    }
    catch (err) {
        next(err);
    }
});

matriculasRouter.get("/:id", async (req, res, next) => {
    try {
        const matricula = await obtenerMatriculaPorId(req.params.id);
        if (matricula) {
            res.json(matricula);
        }
        else {
            res.status(404).send("Matricula not found");
        }
    }
    catch (err) {
        next(err);
    }
});

matriculasRouter.put("/:id", async (req, res, next) => {
    try {
        await updateMatricula(req.params.id, req.body);
        res.sendStatus(204);
    }
    catch (err) {
        next(err);
    }
});

matriculasRouter.delete("/:id", async (req, res, next) => {
    try {
        await deleteMatricula(req.params.id);
        res.sendStatus(204);
    }
    catch (err) {
        next(err);
    }
});

export default matriculasRouter;
