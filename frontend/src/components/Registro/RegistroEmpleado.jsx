import { useForm } from "react-hook-form";
import { useState, useEffect } from "react";
import { nuevoEmpleado } from "../../services/empleados.services.js";
import { getAeropuerto } from "../../services/aeropuerto.services.js";
import { useNavigate } from "react-router-dom";
import "../Inicio/styles.css";

const RegistroEmpleado = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const [aeropuerto, setAeropuerto] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const getData = async () => {
            const aeropuerto = await getAeropuerto();
            setAeropuerto(aeropuerto);
        };
        getData();
    }, []);

    const onRegistroEmpleado = async (data) => {
        try {
            await nuevoEmpleado(data);
            navigate("/empleados");
        }
        catch (err) {
            console.error("Error al registrar el empleado: ", err);
        }
    }

    return (
        <>
            <div className="container_app">
                <h2>Registrar un Nuevo Empleado</h2>
                <form className="formulario" onSubmit={handleSubmit(onRegistroEmpleado)}>
                    <div className="mb-3">
                        <label htmlFor="nombre">Nombre: </label>
                        <input type="text" {...register("nombre", {required: "Este campo es requerido"})}/>
                        {errors.nombre && <p>{errors.nombre.message}</p>}
                    </div>
                    <div className="mb-3">
                        <label htmlFor="fechaNacimiento">Fecha de Nacimiento: </label>
                        <input type="date" {...register("fechaNacimiento", {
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
                        {errors.fechaNacimiento && <p>{errors.fechaNacimiento.message}</p>}
                    </div>
                    <div>
                        <label htmlFor="idAeropuerto">Aeropuerto: </label>
                        <select {...register("idAeropuerto", {required: "Este campo es requerido"})}>
                            <option value="">-- Seleccionar --</option>
                            {aeropuerto.map((e) => (
                                <option key={e.idAeropuerto} value={e.idAeropuerto}>{e.nombre}</option>
                            ))}
                        </select>
                        {errors.idAeropuerto && <p>{errors.idAeropuerto.message}</p>}
                    </div>
                    <button type="submit">
                        Registrar
                    </button>
                </form>
                <div>
                    <button onClick={() => navigate("/empleados")} className="btn btn-danger">Volver</button>
                </div>
            </div>
        </>
    )
}

export default RegistroEmpleado;
