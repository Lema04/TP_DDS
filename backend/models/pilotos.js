// Barrio.js
import { DataTypes } from "sequelize";
import sequelize from "../data/db.js";
import Matricula from "./matriculas.js";

const Piloto = sequelize.define("Piloto", {
    idpiloto: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        field: "id_piloto", // Nombre real del campo en la tabla de base de datos
    },
    nombre: {
        type: DataTypes.STRING(50),
        allowNull: false,
        field: "nombre", // Nombre real del campo en la tabla de base de datos
    },
    apellido: {
        type: DataTypes.STRING(50),
        allowNull: false,
        field: "apellido", // Nombre real del campo en la tabla de base de datos
    },
    fechanacimiento: {
        type: DataTypes.DATEONLY,
        allowNull: false,
        field: "fecha_nacimiento_pilot", // Nombre real del campo en la tabla de base de datos
    },
    idmatricula: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: "id_matricula", // Nombre real del campo en la tabla de base de datos
    },
}, {
    timestamps: false, // No necesitamos campos de fecha de creación y actualización automáticos
    tableName: "PILOTOS", // Nombre real de la tabla en la base de datos
});
Piloto.belongsTo(Matricula, { foreignKey: "idmatricula", as: "matricula" });

export default Piloto;
