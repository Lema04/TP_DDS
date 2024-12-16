import { Op } from "sequelize";
import sequelize from "../data/db.js";
import Avion from "../models/avion.js";
import ModeloAvion from "../models/modeloAvion.js";

export async function obtenerAviones() {
  const aviones = await Avion.findAll({
    include: [
      {
        model: ModeloAvion,
        as: "modelo",
        required: true,
      },
    ],
    order: [["fechaInauguracion", "ASC"]],
  });
  return aviones;
}

export async function obtenerAvionPorId(id) {
  const avion = await Avion.findByPk(id, {
    include: [
      {
        model: ModeloAvion,
        as: "modelo",
        required: true,
      },
    ],
  });
  return avion;
}

export async function obtenerAvionesPorFiltro(query) {
  const { mant, cantPas, fecha, modelo } = query;
  const where = {};
  if (mant) {
    where.mantenimiento = { [Op.like]: `%${mant}%` };
  }
  if (cantPas) {
    where.cantidadPasajeros = Number(cantPas);
  }
  if (fecha) {
    where.fechaInauguracion = { [Op.like]: `${fecha}` };
  }
  if (modelo) {
    where.idModelo = Number(modelo);
  }

  const aviones = await Avion.findAll({
    include: [
      {
        model: ModeloAvion,
        as: "modelo",
        required: true,
      },
    ],
    where,
    order: [["fechaInauguracion", "ASC"]],
  });
  return aviones;
}

export async function nuevoAvion(data) {
  const matriculaRegex = /^REG-[0-9]{3}$/;
  if (!matriculaRegex.test(data.idAvion)) {
    throw new Error("La matrícula debe tener el formato REG-XXX");
  }
  if (data.cantidadPasajeros < 10 || data.cantidadPasajeros > 900) {
    throw new Error("La cantidad de pasajeros debe ser mayor o igual a 10 y menor o igual a 900");
  }
  const fechaInauguracion = new Date(data.fechaInauguracion);
  const fechaActual = new Date();
  const fechaMinima = new Date('1950-01-01');
  if (fechaInauguracion > fechaActual) {
    throw new Error("La fecha de inauguración no puede ser mayor a la fecha actual");
  }
  if (fechaInauguracion < fechaMinima) {
    throw new Error("La fecha de inauguración no puede ser anterior al 01/01/1950");
  }
  const existingAvion = await Avion.findOne({ where: { idAvion: data.idAvion } });
  if (existingAvion) {
    throw new Error("La matrícula ya existe");
  }
  const mantenimientoRegex = /^([a-zA-Z\s,]+)$/;
  if (!mantenimientoRegex.test(data.mantenimiento)) {
    throw new Error("El mantenimiento debe ser una cadena de texto separada por comas y espacios");
  }
  if (data.mantenimiento === "") {
    data.mantenimiento = "Sin mantenimiento registrado";
  }
  return Avion.create(data);
}

export async function modificarAvion(id, data) {
  if (data.cantidadPasajeros && (data.cantidadPasajeros < 10 || data.cantidadPasajeros > 900)) {
    throw new Error("La cantidad de pasajeros debe ser mayor o igual a 10 y menor o igual a 900");
  }
  if (data.fechaInauguracion) {
    const fechaInauguracion = new Date(data.fechaInauguracion);
    const fechaActual = new Date();
    const fechaMinima = new Date('1950-01-01');
    if (fechaInauguracion > fechaActual) {
      throw new Error("La fecha de inauguración no puede ser mayor a la fecha actual");
    }
    if (fechaInauguracion < fechaMinima) {
      throw new Error("La fecha de inauguración no puede ser anterior al 01/01/1950");
    }
  }
  const mantenimientoRegex = /^([a-zA-Z\s,]+)$/;
  if (!mantenimientoRegex.test(data.mantenimiento)) {
    throw new Error("El mantenimiento debe ser una cadena de texto separada por comas y espacios");
  }
  if (data.mantenimiento === "") {
    data.mantenimiento = "Sin mantenimiento registrado";
  }
  return Avion.update(data, { where: { idAvion: id } });
}

export async function darDeBajaAvion(id) {
  const avion = await Avion.findByPk(id);
  return await avion.destroy();
}