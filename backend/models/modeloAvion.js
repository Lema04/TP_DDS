import { DataTypes } from "sequelize";
import sequelize from "../data/db.js";

const ModeloAvion = sequelize.define("ModeloAvion", {
    idModelo: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        field: "id_modelo_avion",
    },
    descripcion: {
        type: DataTypes.STRING(100),
        allowNull: false,
        field: "descripcion",
    },
    fechaLanzamiento: {
        type: DataTypes.DATEONLY,
        allowNull: false,
        field: "fecha_lanzamiento",
    }, 
}, {
    timestamps: false,
    tableName: "MODELO_AVION",
});

export default ModeloAvion;