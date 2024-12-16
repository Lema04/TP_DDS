import Destino from "../models/destinos.js";
import Tarifa from "../models/tarifas.js";
import { Op } from "sequelize";
export async function getDestinos() {
  const destinos = await Destino.findAll({
    order: ["ciudad"],
  });
  return destinos;
}

export async function getDestinoPorNombre(nombre) {
  try {
    const filtro = [];
    if (nombre) {
      filtro.push({ ciudad: { [Op.like]: `%${nombre}%` } });
    }
    const destinos = await Destino.findAll({
      where: {
        [Op.and]: filtro,
      },
      order: ["ciudad"],
    });
    return destinos;
  } catch (error) {
    console.log(error);
  }
}

export async function getDestinoPorId(id) {
  const destino = await Destino.findByPk(id);
  return destino;
}

export async function createDestino(destino) {
  const destinoExistente = await Destino.findOne({ where: { ciudad: destino.ciudad } });
  if (destinoExistente) {
    throw new Error("El destino ya existe");
  }
  return Destino.create(destino);
}

export async function updateDestino(id, data) {
  return Destino.update(data, {
    where: { idDestino: id },
  });
}

export async function deleteDestino(id) {
  const tarifaAsociada = await Tarifa.findOne({
    where: { idDestino: id },
  });

  if (tarifaAsociada) {
    throw new Error("No se puede borrar un destino con tarifa asociada");
  }
  return Destino.destroy({
    where: { idDestino: id },
  });
}
