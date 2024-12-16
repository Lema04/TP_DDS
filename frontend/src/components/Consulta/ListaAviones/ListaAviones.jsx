import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import {
  getAviones,
  getAvionesPorFiltro,
} from "../../../services/Aviones y Modelos/avionesService.js";
import { getModelosAvion } from "../../../services/Aviones y Modelos/modelosAvionService.js";
import TablaAviones from "../../Tablas/TablaAviones.jsx";
import "../../Inicio/styles.css";

export function ListaAviones() {
  const [aviones, setAviones] = useState([]);
  const [modelos, setModelos] = useState([]);
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
  } = useForm();

  useEffect(() => {
    const getData = async () => {
      const aviones = await getAviones();
      const modelos = await getModelosAvion();
      setAviones(aviones);
      setModelos(modelos);
    };
    getData();
  }, []);

  const filterSubmit = async (data) => {
    try {
      const avionesFiltrados = await getAvionesPorFiltro(data);
      setAviones(avionesFiltrados);
    } catch (err) {
      console.error("Error obteniendo los aviones filtrados: ", err);
    }
  };

  const onRegistrarAvion = () => {
    navigate("/aviones/nuevoAvion");
  };

  return (
    <>
      <main>
        <div className="container_app">
          <div>
            <h1 className="my-3">Lista de Aviones</h1>
            <button className="btn btn-success" onClick={onRegistrarAvion}>
              Registrar nuevo Avion
            </button>
          </div>
          <hr />
          <div className="container">
            <h2>Filtrar Aviones</h2>
            <form className="formulario" onSubmit={handleSubmit(filterSubmit)}>
              <div className="row mb-3">
                <label htmlFor="cantPas" className="col-sm-4 col-form-label">
                  Filtrar por cantidad de pasajeros
                </label>
                <div className="col-sm-4">
                  <input
                    type="number"
                    id="cantidadPasajeros"
                    className="form-control"
                    {...register("cantidadPasajeros")}
                  />
                </div>
              </div>
              <div className="row mb-3">
                <label htmlFor="fecha" className="col-sm-4 col-form-label">
                  Filtrar por fecha de Inauguración
                </label>
                <div className="col-sm-4">
                  <input
                    type="date"
                    id="fechaInauguracion"
                    className="form-control"
                    {...register("fechaInauguracion")}
                  />
                </div>
              </div>
              <div className="row mb-3">
                <label htmlFor="fabricante" className="col-sm-4 col-form-label">
                  Filtrar por mantenimiento
                </label>
                <div className="col-sm-4">
                  <input
                    type="text"
                    id="mantenimiento"
                    className="form-control"
                    {...register("mantenimiento")}
                  />
                </div>
              </div>
              <div className="row mb-3">
                <label htmlFor="modelo" className="col-sm-4 col-form-label">
                  Filtrar por modelo
                </label>
                <div className="col-sm-4">
                  <select
                    id="modelo"
                    className="form-select"
                    {...register("modelo")}
                  >
                    <option key="0" value="0">
                      Todos
                    </option>
                    {modelos.map((modelo) => (
                      <option key={modelo.idModelo} value={modelo.idModelo}>
                        {modelo.descripcion}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <button type="submit" className="btn btn-success">
                  Filtrar
                </button>
              </div>
            </form>
          </div>
          <hr />
          <TablaAviones aviones={aviones} />
        </div>
      </main>
    </>
  );
}
