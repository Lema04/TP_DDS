import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { getDestinoxId, updateDestino } from "../../../services/Destinos/destinosServices";
import "../../Inicio/styles.css";

export const ModificarDestinos = () => {
  const [destino, setDestino] = useState(null);
  const { register, handleSubmit, setValue, formState: { errors } } = useForm();
  const navigate = useNavigate();
  const { state } = useLocation();
  const {} = useSearchParams();

  useEffect(() => {
    const getData = async () => {
      const destinoData = await getDestinoxId(state.idDestino);
      setDestino(destinoData);

      // Establecer valores iniciales en el formulario
      setValue("ciudad", destinoData.ciudad);
      setValue("pais", destinoData.pais);
      setValue("fechaIntroduccion", destinoData.fechaIntroduccion);
      setValue("cantidadMinima", destinoData.cantidadMinima);
    };
    getData();
  }, [state.idDestino, setValue]);

  const onSubmit = async (data) => {
    try {
      await updateDestino(state.idDestino, data);
      navigate("/destinos/consultar");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container_app">
      <h2>
        <strong>Modificar Destinos</strong>
      </h2>
      <form onSubmit={handleSubmit(onSubmit)} className="formulario">
        <div className="mb-3">
          <label htmlFor="ciudad" className="form-label">
            Ciudad
          </label>
          <input
            type="text"
            className="form-control select"
            id="ciudad"
            placeholder={`Anterior: ${destino?.ciudad}`}
            {...register("ciudad", {
              required: "Este campo es requerido",
              pattern: {
                value: /^[a-zA-Z]+(?: [a-zA-Z]+)*$/,
                message: "Solo se aceptan letras y espacios"
              }
            })}
          />
          {errors.ciudad && <p>{errors.ciudad.message}</p>}
        </div>
        <div className="mb-3">
          <label htmlFor="pais" className="form-label">
            País
          </label>
          <input
            type="text"
            className="form-control select"
            id="pais"
            placeholder={`Anterior: ${destino?.pais}`}
            {...register("pais", {
              required: "Este campo es requerido",
              pattern: {
                value: /^[a-zA-Z]+(?: [a-zA-Z]+)*$/,
                message: "Solo se aceptan letras y espacios"
              }
            })}
          />
          {errors.pais && <p>{errors.pais.message}</p>}
        </div>
        <div className="mb-3">
          <label htmlFor="fechaIntroduccion" className="form-label">
            Fecha de Introducción
          </label>
          <input
            type="date"
            className="form-control select"
            id="fechaIntroduccion"
            placeholder={`Anterior: ${destino?.fechaIntroduccion}`}
            {...register("fechaIntroduccion", {
              required: true,
              pattern: {
                value: /^\d{4}-\d{2}-\d{2}$/,
                message: "Debe ser una fecha válida"
              },
              validate: {
                fechaNoMayor: (value) => {
                  const today = new Date();
                  const inputDate = new Date(value);
                  return inputDate <= today || "La fecha no puede ser mayor a la actual";
                }
              }
            })}
          />
          {errors.fechaIntroduccion && <p>{errors.fechaIntroduccion.message}</p>}
        </div>
        <div className="mb-3">
          <label htmlFor="cantidadMinima" className="form-label">
            Cantidad Mínima Pasajeros
          </label>
          <input
            type="number"
            className="form-control select"
            id="cantidadMinima"
            placeholder={`Anterior: ${destino?.cantidadMinima}`}
            {...register("cantidadMinima", {
              required: "Este campo es requerido",
              min: {
                value: 1,
                message: "La cantidad mínima no puede ser negativa ni 0",
              },
              max: {
                value: 500,
                message: "La cantidad mínima no puede ser mayor a 500",
              }
            })}
          />
          {errors.cantidadMinima && <p>{errors.cantidadMinima.message}</p>}
        </div>

        <button type="submit" className="btn btn-success">
          Modificar Destino
        </button>
        <button type="button" className="btn btn-danger mx-3" onClick={() => navigate("/destinos/consultar")}>Cancelar</button>
      </form>
    </div>
  );
};
