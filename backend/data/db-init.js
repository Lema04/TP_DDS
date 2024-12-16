import sequelize from "./db.js";
//Aca hay que importar todos los modelos

async function dbInit() {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    console.log("Modelos Sincronizados con la base de datos");
  } catch (error) {
    console.error("Error al sincronizar modelos: ", error);
  }
}

export default dbInit;
