import { DataTypes } from "sequelize";
import sequelize from "../data/db.js";
import Destino from "./destinos.js";

const Tarifa = sequelize.define(
  "Tarifa",
  {
    idTarifa: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      field: "id_tarifa",
    },
    clase: {
      type: DataTypes.STRING,
      allowNull: false,
      field: "clase",
    },
    origen: {
      type: DataTypes.STRING,
      allowNull: false,
      field: "origen",
    },
    idDestino: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "destino",
    },
    precio: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "precio",
    },
    fechaFinTarifa: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      field: "fecha_fin_tarifa",
    },
  },
  {
    timestamps: false,
    tableName: "TARIFAS",
  }
);

Tarifa.belongsTo(Destino, { foreignKey: "idDestino", as: "destino" });

export default Tarifa;
