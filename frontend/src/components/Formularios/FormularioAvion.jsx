import { useEffect } from "react";
import { useForm } from "react-hook-form";
import "../Inicio/styles.css";

const FormularioAvion = ({
  avion,
  modelos,
  onSubmit,
  onCancel,
  verificarMatricula,
}) => {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    if (avion) {
      setValue("idAvion", avion.idAvion);
      setValue("cantidadPasajeros", avion.cantidadPasajeros);
      setValue("fechaInauguracion", avion.fechaInauguracion);
      setValue("mantenimiento", avion.mantenimiento);
      setValue("idModelo", avion.idModelo);
    }
  }, [avion, setValue]);

  return (
    <form className="formulario" onSubmit={handleSubmit(onSubmit)}>
      <div className="mb-3">
        <label htmlFor="idAvion" className="form-label">
          Matrícula Avión
        </label>
        <input
          type="text"
          id="idAvion"
          disabled={avion? true : false}
          className="form-control select"
          {...register("idAvion", {
            required: true,
            pattern: {
              value: /^REG-[0-9]{3}$/,
              message: "Debe ser formato REG-XXX",
            },
            validate: {
              noExiste: async (value) => {
                // Verificar que la matrícula no exista (solo para registrar nuevo avión)
                if (!avion) {
                  const response = await verificarMatricula(value);
                  if (response.exists) {
                    return "La matrícula ya existe";
                  }
                }
              },
            },
          })}
        />
        {errors.idAvion && <span>{errors.idAvion.message}</span>}
      </div>
      <div className="mb-3">
        <label htmlFor="cantidadPasajeros" className="form-label">
          Cantidad máxima de pasajeros
        </label>
        <input
          type="number"
          placeholder={avion ? `Anterior: ${avion.cantidadPasajeros}` : ""}
          className="form-control select"
          id="cantidadPasajeros"
          {...register("cantidadPasajeros", {
            pattern: {
              value: /^\d+$/,
              message: "Debe ser un número entero",
            },
            min: {
              value: 10,
              message: "Debe ser mayor o igual a 10",
            },
            max: {
              value: 900,
              message: "Debe ser menor o igual a 900",
            },
            required: true,
          })}
        />
        {errors.cantidadPasajeros && (
          <span>{errors.cantidadPasajeros.message}</span>
        )}
      </div>
      <div className="mb-3">
        <label htmlFor="fechaInauguracion" className="form-label">
          Fecha de Inauguración
        </label>
        <input
          type="date"
          placeholder={avion ? `Anterior: ${avion.fechaInauguracion}` : ""}
          className="form-control select"
          id="fechaInauguracion"
          {...register("fechaInauguracion", {
            pattern: {
              value: /^\d{4}-\d{2}-\d{2}$/,
              message: "Debe ser una fecha válida",
            },
            validate: {
              fechaNoMayor: (value) => {
                const today = new Date();
                const inputDate = new Date(value);
                return (
                  inputDate <= today ||
                  "La fecha no puede ser mayor a la actual"
                );
              },
            },
            required: true,
          })}
        />
        {errors.fechaInauguracion && (
          <span>{errors.fechaInauguracion.message}</span>
        )}
      </div>
      <div className="mb-3">
        <label htmlFor="mantenimiento" className="form-label">
          Mantenimiento
        </label>
        <input
          type="text"
          placeholder={avion ? `Anterior: ${avion.mantenimiento}` : ""}
          className="form-control select"
          id="mantenimiento"
          {...register("mantenimiento", {
            pattern: {
              value: /^([a-zA-Z\s,]+)$/,
              message: "Debe ser un texto separado por comas o espacios",
            },
          })}
        />
        {errors.mantenimiento && <span>{errors.mantenimiento.message}</span>}
      </div>
      <div className="mb-3">
        <label htmlFor="idModelo" className="form-label">
          Modelo
        </label>
        <select
          className="form-control select"
          id="idModelo"
          {...register("idModelo", { required: true })}
        >
          {avion ? (
            <option value={avion.idModelo} selected>
              {avion.modelo.descripcion}
            </option>
          ) : (
            <option value="">-- Seleccionar --</option>
          )}
          {modelos.map((modelo) => (
            <option key={modelo.idModelo} value={modelo.idModelo}>
              {modelo.descripcion}
            </option>
          ))}
        </select>
        {errors.idModelo && <span>{errors.idModelo.message}</span>}
      </div>
      <button type="submit" className="btn btn-success mx-3">
        {avion ? "Modificar" : "Registrar"}
      </button>
      <button className="btn btn-danger" onClick={onCancel}>
        Cancelar
      </button>
    </form>
  );
};

export default FormularioAvion;
