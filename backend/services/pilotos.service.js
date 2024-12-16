import Matricula from "../models/matriculas.js";
import Piloto from "../models/pilotos.js";
import sequelize from "../data/db.js";
import {Op} from "sequelize"


export async function obtenerPilotos() {
    const piloto = await Piloto.findAll({
      include: [
        {
          model: Matricula,
          as: "matricula",
          required: true,
        },
      ],
      order: [["fechanacimiento", "ASC"]],
    });
    return piloto;
  }

export async function obtenerPilotosPorId(id) {
    return Piloto.findByPk(id);
}

export async function obtenerPilotosPorFiltro(query) {
    console.log(query);
    const { nom } = query;

    const where = {};
    if (nom) {
        where.nombre = { [Op.like]: `${nom}%` };
    }

    const piloto = await Piloto.findAll(
        { include: [
            {
                model: Matricula,
                as: "matricula",
                required: true
            }
        ],
        where,
        order: sequelize.col("nombre") }
    );
    return piloto;
}

export async function crearPilotos(data) {
    return Piloto.create(data);
}

export async function actualizarPilotos(id, data) {
    return Piloto.update(data, { where: { idpiloto: id } });
}

export async function deletePilotos(id) {
    const piloto = await Piloto.findByPk(id);
    return Piloto.destroy({ where: { idpiloto: id } });}

  