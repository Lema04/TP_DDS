import appExpress from "express"
import {obtenerEmpleados, 
    obtenerEmpleadosPorFiltro, 
    obtenerEmpleadosPorId, 
    crearEmpleados, 
    actualizarEmpleados, 
    deleteEmpleados} from "../services/empleados.services.js"

const empleadosRouter = appExpress.Router()

empleadosRouter.get("/", async (req, res, next) => {
    try {
        let empleados = null;

        if (Object.keys(req.query).length === 0) {
            console.log("general");
            empleados = await obtenerEmpleados();
        }
        else {empleados = await obtenerEmpleadosPorFiltro(req.query);}

        res.json(empleados);
    }
    catch (err) {
        next(err);
    }
});

empleadosRouter.post("/", async (req, res, next) => {
    try {
        const empleados = await crearEmpleados(req.body);
        res.status(201).json(empleados);
    }
    catch (err) {
        next(err);
    }
});

empleadosRouter.get("/:id", async (req, res, next) => {
    try {
        const empleados = await obtenerEmpleadosPorId(req.params.id);
        if (empleados) {
            res.json(empleados);
        }
        else {
            res.status(404).send("Empleado not found");
        }
    }
    catch (err) {
        next(err);
    }
});

empleadosRouter.put("/:id", async (req, res, next) => {
    try {
        await actualizarEmpleados(req.params.id, req.body);
        res.sendStatus(204);
    }
    catch (err) {
        next(err);
    }
});

empleadosRouter.delete("/:id", async (req, res, next) => {
    try {
        await deleteEmpleados(req.params.id);
        res.sendStatus(204);
    }
    catch (err) {
        next(err);
    }
});

export default empleadosRouter;