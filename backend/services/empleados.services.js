import Aeropuertos from "../models/aeropuertos.js";
import Empleados from "../models/empleados.js";
import sequelize from "../data/db.js";
import {Op} from "sequelize"


export async function obtenerEmpleados() {
    const empleados = await Empleados.findAll({
        include: [
            {
                model: Aeropuertos,
                as: "Aeropuertos",
                required: true
            }
        ],
        // order: ["nombre"],
    });
    return empleados.map(p => { //para cada objeto para devolver objetos con con propiedades que empiezen con minuscula
        return {
            id: p.dataValues.idEmpleado,
            nombre: p.dataValues.nombre,
            fecha: p.dataValues.fechaNacimiento,
            nombreAeropuerto: p.dataValues.Aeropuertos.nombre
        }
    });
}

export async function obtenerEmpleadosPorId(id) {
    return Empleados.findByPk(id);
}

export async function obtenerEmpleadosPorFiltro(query) {
    const { nom } = query;

    const where = {};
    if (nom) {
        where.nombre = { [Op.like]: `%${nom}%` };
    }

    const empleados = await Empleados.findAll(
        { include: [
            {
                model: Aeropuertos,
                as: "Aeropuertos",
                required: true
            }
        ],
        where,
        // order: sequelize.col("nombre") 
    }
    );
    return empleados.map(p => { //para cada objeto para devolver objetos con con propiedades que empiezen con minuscula
        return {
            id: p.dataValues.idEmpleado,
            nombre: p.dataValues.nombre,
            fecha: p.dataValues.fechaNacimiento,
            nombreAeropuerto: p.dataValues.Aeropuertos.nombre
        }
    });
}

export async function crearEmpleados(data) {
    return Empleados.create(data);
}

export async function actualizarEmpleados(id, data) {
    return Empleados.update(data, { where: { idEmpleado: id } });
}

export async function deleteEmpleados(id) {
    const empleados = await Empleados.findByPk(id);
    return Empleados.destroy({ where: { idEmpleado: id } });}