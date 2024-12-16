import { useEffect } from "react";
import { useForm } from "react-hook-form";
import "../Inicio/styles.css";

const FormularioModelos = ({ modelo, onSubmit, onCancel }) => {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    if (modelo) {
      setValue("descripcion", modelo.descripcion);
      setValue("fechaLanzamiento", modelo.fechaLanzamiento);
    }
  }, [modelo, setValue]);

  return (
    <form className="formulario" onSubmit={handleSubmit(onSubmit)}>
      <div className="mb-3">
        <label htmlFor="descripcion" className="form-label">
          Descripción
        </label>
        <input
          type="text"
          id="descripcion"
          className="form-control select"
          {...register("descripcion", {
            required: {
              value: true,
              message: "Este campo es requerido",
            },
            pattern: {
              value: /^[a-zA-Z0-9\s\-\.]+$/,
              message: "Debe ser un texto alfanumérico",
            },
            validate: {
                notOnlyNumbers: (value) => {
                  if (/^\d+$/.test(value)) {
                    return "No puede contener solo números";
                  }
                  return true;
                },
            },
          })}
        />
        {errors.descripcion && <span>{errors.descripcion.message}</span>}
      </div>
      <div className="mb-3">
        <label htmlFor="fechaLanzamiento" className="form-label">
          Fecha de Lanzamiento
        </label>
        <input
          type="date"
          id="fechaLanzamiento"
          className="form-control select"
          {...register("fechaLanzamiento", {
            required: true,
            pattern: {
              value: /^\d{4}-\d{2}-\d{2}$/,
              message: "Debe ser una fecha válida",
            },
            min: {
              value: "1950-01-01",
              message: "La fecha debe ser posterior a 01/01/1950",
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
          })}
        />
        {errors.fechaLanzamiento && (
          <span>{errors.fechaLanzamiento.message}</span>
        )}
      </div>
      <div className="mb-3">
        <button type="submit" className="btn btn-success mx-3">
          {modelo ? "Modificar" : "Registrar"}
        </button>
        <button className="btn btn-danger" onClick={onCancel}>
          Cancelar
        </button>
      </div>
    </form>
  );
};

export default FormularioModelos;
