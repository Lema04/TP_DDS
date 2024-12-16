import { DataTypes } from "sequelize";
import sequelize from "../data/db.js";


const Matricula = sequelize.define("Matricula", {
    idmatricula: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        field: "id_matricula",
    },
    nombre: {
        type: DataTypes.STRING(100),
        allowNull: false,
        field: "nombre",
    },
    fechaexpiracion: {
        type: DataTypes.DATEONLY,
        allowNull: false,
        field: "fecha_expiracion",
    },
    rango: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: "rango",
    },
}, {
    timestamps: false,
    tableName: "MATRICULA",
});


export default Matricula;
