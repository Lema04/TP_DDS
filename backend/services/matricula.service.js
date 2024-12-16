import Matricula from "../models/matriculas.js";
import Piloto from "../models/pilotos.js";

export async function obtenerMatriculas() {
    // Consulta a la base de datos para traer las filas de la tabla barrios
    //  como objetos y retornar ese conjunto como un vector json.

    // realizo la consulta a la base de datos.
    const matricula = await Matricula.findAll({
        order: ["nombre"]
    });

    // envío la respuesta con el resultado de la consulta.
    return matricula;
}

export async function obtenerMatriculaPorId(id) {
    const matricula = await Matricula.findByPk(id);
    return matricula;
}

export async function createMatricula(data) {
    return Matricula.create(data);
}

export async function updateMatricula(id, data) {
    return Matricula.update(data, { where: { idmatricula: id } });
}


export async function deleteMatricula(id) {
    const matricula = await Matricula.findByPk(id);
    return Matricula.destroy({ where: { idmatricula: id } });}

export async function getMatriculaPorNombre(nombre) {
        try {
          const filtro = [];
          if (nombre) {
            filtro.push({ nombre: { [Op.like]: `%${nombre}%` } });
          }
          const matricula = await Matricula.findAll({
            where: {
              [Op.and]: filtro,
            },
            order: ["nombre"],
          });
          return matricula;
        } catch (error) {
          console.log(error);
        }
    }