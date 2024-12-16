import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { TablaTarifas } from "../Tablas/TablaTarifas";
import { getTarifas, postTarifa } from "../../services/Tarifas/tarifasServices";
import { getDestinos } from "../../services/Destinos/destinosServices";
import "../Inicio/styles.css";
import { useForm } from "react-hook-form";

export const RegistrarTarifa = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const [destinos, setDestinos] = useState([]);
  useEffect(() => {
    const getData = async () => {
      const destino = await getDestinos();
      setDestinos(destino);
    };
    getData();
  }, []);
  const onSubmit = async (data) => {
    // Lo tengo que dejar asi porque si no no anda
    const { idTarifa, ...tarifaData } = data;
    console.log(tarifaData);
    try {
      await postTarifa(tarifaData);
      navigate("/tarifas/consultar");
    } catch (error) {
      alert("Error al registrar la tarifa");
    }
  };
  return (
    <div className="container_app">
      <h2>
        <strong>Registro de Tarifas</strong>
      </h2>
      <form onSubmit={handleSubmit(onSubmit)} className="formulario">
        <div className="mb-3">
          <label htmlFor="clase" className="form-label">
            Clase
          </label>
          <select
            name="clase"
            id="clase"
            className="form-control select"
            {...register("clase")}
          >
            <option value="Primera Clase" defaultValue={true}>
              Primera Clase
            </option>
            <option value="Business">Business</option>
            <option value="Turista Premium">Turista Premium</option>
            <option value="Turista Basica">Turista Basica</option>
          </select>
          {errors.clase && <p>{errors.clase.message}</p>}
        </div>
        <div className="mb-3">
          <label htmlFor="origen" className="form-label">
            Origen
          </label>
          <input
            type="text"
            className="form-control select"
            id="origen"
            placeholder="Ingrese el origen: "
            {...register("origen", {
              required: "Este campo es requerido",
              pattern: {
                value: /^[a-zA-Z]+(?: [a-zA-Z]+)*$/,
                message: "Solo se aceptan letras y espacios",
              },
            })}
          />
          {errors.origen && <p>{errors.origen.message}</p>}
        </div>
        <div className="mb-3">
          <label htmlFor="idDestino" className="form-label">
            Destino
          </label>
          <select
            name="idDestino"
            id="idDestino"
            className="form-control select"
            {...register("idDestino", { required: "Este campo es requerido" })}
          >
            <option value="">Seleccione su destino</option>
            {destinos.map((destino) => (
              <option key={destino.idDestino} value={destino.idDestino}>
                {destino.ciudad}
              </option>
            ))}
          </select>
          {errors.idDestino && <p>{errors.idDestino.message}</p>}
        </div>
        <div className="mb-3">
          <label htmlFor="precio" className="form-label">
            Precio
          </label>
          <input
            type="number"
            className="form-control select"
            id="precio"
            placeholder="El precio debe estar entre 1 y 100000"
            {...register("precio", {
              required: "Este campo es requerido",
              min: {
                value: 1,
                message: "El precio no puede ser negativo ni 0",
              },
              max: {
                value: 100000,
                message: "El precio no puede ser mayor a 100000",
              },
            })}
          />
          {errors.precio && <p>{errors.precio.message}</p>}
        </div>
        <div className="mb-3">
          <label htmlFor="fechaFinTarifa" className="form-label">
            Fecha Fin Tarifa
          </label>
          <input
            type="date"
            className="form-control select"
            id="fechaFinTarifa"
            {...register("fechaFinTarifa", {
              pattern: {
                value: /^\d{4}-\d{2}-\d{2}$/,
                message: "Debe ser una fecha válida",
              },
              validate: {
                fechaNoMayor: (value) => {
                  const today = new Date();
                  const inputDate = new Date(value);
                  return (
                    inputDate >= today ||
                    "La fecha de Fin de Tarifa no puede ser menor a la fecha actual"
                  );
                },
              },
              required: "Este campo es requerido",
            })}
          />

          {errors.fechaFinTarifa && <p>{errors.fechaFinTarifa.message}</p>}
        </div>
        <button type="submit" className="btn btn-success">
          Crear Tarifa
        </button>
        <button
          type="button"
          className="btn btn-danger mx-3"
          onClick={() => navigate("/")}
        >
          Cancelar
        </button>
      </form>
    </div>
  );
};
