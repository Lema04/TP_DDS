import sequelize from "../data/db.js";
import Destino from "../models/destinos.js";
import Tarifa from "../models/tarifas.js";

export async function getTarifas() {
  const tarifas = await Tarifa.findAll({
    include: [
      {
        model: Destino,
        as: "destino",
        required: true,
      },
    ],
  });
  return tarifas.map((p) => {
    //para cada objeto para devolver objetos con con propiedades que empiezen con minuscula
    return {
      idTarifa: p.dataValues.idTarifa,
      clase: p.dataValues.clase,
      origen: p.dataValues.origen,
      destino: p.dataValues.destino.ciudad,
      precio: p.dataValues.precio,
      fechaFinTarifa: p.dataValues.fechaFinTarifa,
    };
  });
}

export async function getTarifaPorId(id) {
  const tarifa = await Tarifa.findByPk(id);
  return tarifa;
}

export async function getTarifaPorFiltro(clase) {
  try {
    const filtro = [];
    if (clase) {
      filtro.push({ clase: { [Op.like]: `%${clase}%` } });
    }
    const tarifas = await Tarifa.findAll({
      where: {
        [Op.and]: filtro,
      },
      order: ["ciudad"],
    });
    return tarifas;
  } catch (error) {
    console.log(error);
  }
}

export async function createTarifa(data) {
  return Tarifa.create(data);
}

export const updateTarifa = async (id, data) => {
  return Tarifa.update(data, { where: { idTarifa: id } });
};

export async function deleteTarifa(id) {
  return Tarifa.destroy({ where: { idTarifa: id } });
}
