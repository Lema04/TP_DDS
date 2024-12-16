import { DataTypes } from "sequelize";
import sequelize from "../data/db.js";



const Aeropuertos = sequelize.define("Aeropuertos", {
    idAeropuerto:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        field: "id_aeropuerto"
    },
    nombre:{
        type: DataTypes.STRING(100),
        allowNull: false,
        field: "nombre", 
    },
    fechaInauguracion:{
        type: DataTypes.DATEONLY,
        allowNull: false,
        field: "fecha_inauguracion"
    },
    ciudad:{
        type: DataTypes.INTEGER,
        allowNull: false,
        field: "ciudad"
    }
},{
    timestamps: false,
    tableName: "AEROPUERTOS"
})



export default Aeropuertos