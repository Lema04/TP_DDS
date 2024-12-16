import { DataTypes } from "sequelize";
import sequelize from "../data/db.js";
import Aeropuertos from "./aeropuertos.js";

const Empleados = sequelize.define("Empleado", {
    idEmpleado: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        field: "id_empleado", // Nombre real del campo en la tabla de base de datos
    },
    nombre: {
        type: DataTypes.STRING(100),
        allowNull: false,
        field: "nombre", // Nombre real del campo en la tabla de base de datos
    },
    fechaNacimiento: {
        type: DataTypes.DATEONLY,
        allowNull: false,
        field: "fecha_nacimiento_empleado", // Nombre real del campo en la tabla de base de datos
    },
    idAeropuerto:{
        type: DataTypes.INTEGER,
        field: "id_aeropuerto"
    },
}, {
    timestamps: false, // No necesitamos campos de fecha de creación y actualización automáticos
    tableName: "EMPLEADOS", // Nombre real de la tabla en la base de datos
});

Empleados.belongsTo(Aeropuertos, { foreignKey: "idAeropuerto", as: "Aeropuertos" });

export default Empleados;