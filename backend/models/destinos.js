import { DataTypes } from "sequelize";
import sequelize from "../data/db.js";

const Destino = sequelize.define("Destino",{
    idDestino:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        field: "id_destino"
    },
    ciudad:{
        type: DataTypes.STRING,
        allowNull: false,
        field: "ciudad"
    },
    pais:{
        type: DataTypes.STRING,
        allowNull: false,
        field: "pais"
    },
    fechaIntroduccion:{
        type: DataTypes.DATEONLY,
        allowNull: false,
        field: "fecha_introduccion"
    },
    cantidadMinima:{
        type: DataTypes.INTEGER,
        allowNull: false,
        field: "cantidad_pasajeros_min"
    }
},
    {   timestamps:false,
        tableName: "DESTINOS",})

export default Destino