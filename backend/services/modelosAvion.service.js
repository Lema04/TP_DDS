import { Op } from "sequelize";
import sequelize from "../data/db.js";
import ModeloAvion from "../models/modeloAvion.js";
import Avion from "../models/avion.js";

export async function obtenerModelosAvion() {
  const modelos = await ModeloAvion.findAll({
    order: [["fechaLanzamiento", "ASC"]],
  });

  return modelos;
}

export async function obtenerModeloAvionPorId(id) {
  const modelo = await ModeloAvion.findByPk(id);
  return modelo;
}

export async function obtenerModelosPorFiltro(query) {
  const { desc, fecha } = query;
  const where = {};

  if (desc) {
    where.descripcion = { [Op.like]: `%${desc}%` };
  }
  if (fecha) {
    where.fechaLanzamiento = { [Op.like]: `${fecha}` };
  }

  const modelos = await ModeloAvion.findAll({
    where,
    order: [["fechaLanzamiento", "ASC"]],
  });
  return modelos;
}

export async function crearModeloAvion(data) {
  if (!data.descripcion || data.descripcion.trim() === '') {
    throw new Error("La descripción no puede ser vacía");
  }
  const pattern = /^[a-zA-Z0-9\s\-\.]+$/;
  if (!pattern.test(data.descripcion)) {
    throw new Error("La descripción debe ser un texto alfanumerico");
  }
  const fechaLanzamientoDate = new Date(data.fechaLanzamiento);
  const fechaActual = new Date();
  const fechaMinima = new Date('1950-01-01');
  if (fechaLanzamientoDate > fechaActual) {
    throw new Error("La fecha de lanzamiento no puede ser posterior a la fecha actual");
  }

  if (fechaLanzamientoDate < fechaMinima) {
    throw new Error("La fecha de lanzamiento no puede ser anterior al 01/01/1950");
  }
  return ModeloAvion.create(data);
}

export async function actualizarModeloAvion(id, data) {
  if (!data.descripcion || data.descripcion.trim() === '') {
    throw new Error("La descripción no puede ser vacía");
  }
  const pattern = /^[a-zA-Z0-9\s\-\.]+$/;
  if (!pattern.test(data.descripcion)) {
    throw new Error("La descripción debe ser un texto alfanumerico");
  }
  const fechaLanzamientoDate = new Date(data.fechaLanzamiento);
  const fechaActual = new Date();
  const fechaMinima = new Date('1950-01-01');
  if (fechaLanzamientoDate > fechaActual) {
    throw new Error("La fecha de lanzamiento no puede ser posterior a la fecha actual");
  }

  if (fechaLanzamientoDate < fechaMinima) {
    throw new Error("La fecha de lanzamiento no puede ser anterior al 01/01/1950");
  }
  return ModeloAvion.update(data, { where: { idModelo: id } });
}

export async function borrarModeloAvion(id) {
  const avionesAsociados = await Avion.findOne({ where: { idModelo: id } });
  if (avionesAsociados) {
    throw new Error(
      "No es posible borrar un modelo de avión con aviones asociados"
    );
  }
  return ModeloAvion.destroy({ where: { idModelo: id } });
}