import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import {
  getModelosAvion,
  getModeloPorFiltro,
} from "../../../services/Aviones y Modelos/modelosAvionService.js";
import TablaModelos from "../../Tablas/TablaModelos.jsx";
import "../../Inicio/styles.css";

export function ListaModelos() {
  const [modelos, setModelos] = useState([]);
  const navigate = useNavigate();
  const { register, handleSubmit } = useForm();

  useEffect(() => {
    const getData = async () => {
      const modelos = await getModelosAvion();
      setModelos(modelos);
    };
    getData();
  }, []);

  const filterSubmit = async (data) => {
    try {
      const modelosFiltrados = await getModeloPorFiltro(data);
      setModelos(modelosFiltrados);
    } catch (err) {
      console.error("Error obteniendo los modelos de avión filtrados: ", err);
    }
  };

  const onRegistrarModelo = () => {
    navigate("/modelos/nuevoModelo");
  };

  return (
    <>
      <main>
        <div className="container_app">
          <div>
            <h1 className="my-3">Lista de Modelos de Avion</h1>
            <button className="btn btn-success" onClick={onRegistrarModelo}>
              Registrar nuevo Modelo
            </button>
          </div>
          <hr />
          <div className="container">
            <h2>Filtrar Modelos</h2>
            <form className="formulario" onSubmit={handleSubmit(filterSubmit)}>
              <div className="row mb-3">
                <label htmlFor="fecha" className="col-sm-4 col-form-label">
                  Filtrar por fecha de lanzamiento
                </label>
                <div className="col-sm-4">
                  <input
                    type="date"
                    id="fechaLanzamiento"
                    name="fechaLanzamiento"
                    className="form-control"
                    {...register("fechaLanzamiento")}
                  />
                </div>
              </div>
              <div className="row mb-3">
                <label
                  htmlFor="descripcion"
                  className="col-sm-4 col-form-label"
                >
                  Filtrar por texto
                </label>
                <div className="col-sm-4">
                  <input
                    type="text"
                    id="descripcion"
                    name="descripcion"
                    className="form-control"
                    {...register("descripcion")}
                  />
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
          <TablaModelos modelos={modelos} />
        </div>
      </main>
    </>
  );
}
