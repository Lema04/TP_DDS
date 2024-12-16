import Aeropuertos from "../models/aeropuertos.js";
import Empleados from "../models/empleados.js";
import { Op } from "sequelize";

export async function obtenerAeropuertos() {

    const aeropuertos = await Aeropuertos.findAll({
        // order: ["nombre"]
    });
    return aeropuertos;  
}

export async function obtenerAeropuertosPorId(id) {
    const aeropuertos = await Aeropuertos.findByPk(id);
    return aeropuertos;
}

export async function obtenerAeropuertoPorFiltro(query) {
    const { nom } = query;

    const where = {};
    if (nom) {
        where.nombre = { [Op.like]: `%${nom}%` };
    }

    const aeropuerto = await Aeropuertos.findAll(
        { 
        where,
        // order: sequelize.col("nombre") 
    }
    );
    return aeropuerto;
}


export async function createAeropuertos(data) {
    return Aeropuertos.create(data);
}

export async function updateAeropuertos(id, data) {
    return Aeropuertos.update(data, { where: { idAeropuerto: id } });
}

export async function deleteAeropuertos(id) {
    const empleadosAsociados = await Empleados.findOne({ where: { idAeropuerto: id } });
    if (empleadosAsociados) {
        throw new Error("No se puede borrar el aeropuerto con empleado asociado");
    }
    return Aeropuertos.destroy({ where: { idAeropuerto: id } });
}
