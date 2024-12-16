import { DataTypes } from "sequelize";
import sequelize from "../data/db.js";
import ModeloAvion from "./modeloAvion.js";

const Avion = sequelize.define("Avion", {
    idAvion: {
        type: DataTypes.TEXT,
        allowNull: false,
        primaryKey: true,
        field: "registro",
    },
    idModelo: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: "id_modelo_avion",
    },
    cantidadPasajeros: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: "cantidad_pasajeros_maximo",
    },
    fechaInauguracion: {
        type: DataTypes.DATEONLY,
        allowNull: false,
        field: "fecha_inauguracion_avion",
    },
    mantenimiento: {
        type: DataTypes.TEXT,
        allowNull: false,
        field: "mantenimiento",
    }
}, {
    timestamps: false,
    tableName: "AVIONES",
});

Avion.belongsTo(ModeloAvion, { foreignKey: "idModelo", as: "modelo" });

export default Avion;