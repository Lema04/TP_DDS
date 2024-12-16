import { useForm } from "react-hook-form";
import { nuevoAeropuerto } from "../../services/aeropuerto.services";
import { useNavigate } from "react-router-dom";
import "../Inicio/styles.css";

const RegistroAeropuerto = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const navigate = useNavigate();

    const onRegistroAeropuerto = async (data) => {
        try {
            await nuevoAeropuerto(data);
            navigate("/aeropuertos");
        }
        catch (err) {
            alert("Error al registrar el aeropuerto: ", err);
        }
    }

    return (
        <>
            <div className="container_app">
                <h2>Registrar un Nuevo Aeropuerto</h2>
                <form className="formulario" onSubmit={handleSubmit(onRegistroAeropuerto)}>
                    <div className="mb-3">
                        <label htmlFor="nombre">Nombre: </label>
                        <input type="text" {...register("nombre", {required: "Este campo es requerido"})}/>
                        {errors.nombre && <p>{errors.nombre.message}</p>}
                    </div>
                    <div className="mb-3">
                        <label htmlFor="fechaInauguracion">Fecha de Inauguracion: </label>
                        <input type="date" {...register("fechaInauguracion", {
                required: "Este campo es requerido",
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
              })}/>
                {errors.fechaInauguracion && <p>{errors.fechaInauguracion.message}</p>}
                    </div>
                    <div className="mb-3">
                        <label htmlFor="ciudad">Ciudad: </label>
                        <input type="text" {...register("ciudad", {required: "Este campo es requerido"})}/>
                        {errors.ciudad && <p>{errors.ciudad.message}</p>}
                    </div>
                    <button type="submit">
                        Registrar
                    </button>
                </form>
                <div>
                    <button onClick={() => navigate("/aeropuertos")} className="btn btn-danger">Volver</button>
                </div>
            </div>
        </>
    )
}

export default RegistroAeropuerto;
