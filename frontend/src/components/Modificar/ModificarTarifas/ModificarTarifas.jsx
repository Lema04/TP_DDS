import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { getTarifaxId, updateTarifa } from "../../../services/Tarifas/tarifasServices";
import { getDestinos } from "../../../services/Destinos/destinosServices";
import "../../Inicio/styles.css";

export const ModificarTarifas = () => {
  const [destinos, setDestinos] = useState([]);
  const [tarifa, setTarifa] = useState(null);
  const { register, handleSubmit, setValue, formState: { errors } } = useForm();
  const navigate = useNavigate();
  const { state } = useLocation();
  const {} = useSearchParams();

  useEffect(() => {
    const getData = async () => {
      const tarifaData = await getTarifaxId(state.idTarifa);
      setTarifa(tarifaData);
      const destinosData = await getDestinos();
      setDestinos(destinosData);

      // Establecer valores iniciales en el formulario
      setValue("clase", tarifaData.clase);
      setValue("origen", tarifaData.origen);
      setValue("idDestino", tarifaData.idDestino);
      setValue("precio", tarifaData.precio);
      setValue("fechaFinTarifa", tarifaData.fechaFinTarifa);
    };
    getData();
  }, [state.idTarifa, setValue]);

  const onSubmit = async (data) => {
    try {
      await updateTarifa(state.idTarifa, data);
      navigate("/tarifas/consultar");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="container_app">
      <h2>
        <strong>Modificar Tarifas</strong>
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
            <option value="Primera Clase">Primera Clase</option>
            <option value="Business">Business</option>
            <option value="Turista Premium">Turista Premium</option>
            <option value="Turista Basica">Turista Basica</option>
          </select>
        </div>
        {errors.clase && <p>{errors.clase.message}</p>}
        <div className="mb-3">
          <label htmlFor="origen" className="form-label">
            Origen
          </label>
          <input
            type="text"
            className="form-control select"
            id="origen"
            {...register("origen", {
              required: "Este campo es requerido",
              pattern: {
                value: /^[a-zA-Z]+(?: [a-zA-Z]+)*$/,
                message: "Solo se aceptan letras y espacios"
              }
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
            className="form-select select"
            {...register("idDestino")}
          >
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
            {...register("precio", {
              required: "Este campo es requerido",
              min: {
                value: 0,
                message: "El precio no puede ser negativo",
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
                  return (inputDate >= today || "La fecha de Fin de Tarifa no puede ser menor a la actual");
                }

              },
              required: "Este campo es requerido",
            })}
          />
          {errors.fechaFinTarifa && <p>{errors.fechaFinTarifa.message}</p>}
        </div>
        <button type="submit" className="btn btn-success">
          Modificar Tarifa
        </button>
        <button type="button" className="btn btn-danger mx-3" onClick={() => navigate("/tarifas/consultar")}>Cancelar</button>
      </form>
    </div>
  );
};
