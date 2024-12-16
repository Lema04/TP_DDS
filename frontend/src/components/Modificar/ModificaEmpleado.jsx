import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useLocation, useSearchParams } from "react-router-dom";
import { getEmpleado, modificarEmpleado, getEmpleadoPorId } from "../../services/empleados.services";
import { getAeropuerto } from "../../services/aeropuerto.services";
import "../Inicio/styles.css";

const ModificaEmpleado = () => {
    const [aeropuerto, setAeropuerto] = useState([]);
    const [empleado, setEmpleado] = useState([]);
    const { register, handleSubmit, setValue, formState: { errors } } = useForm();
    const navigate = useNavigate();
    const { } = useSearchParams();
    const { state } = useLocation();

    useEffect(() => {
        const getData = async () => {
            const empleado = await getEmpleadoPorId(state.id);
            setEmpleado(empleado);
            const aeropuerto = await getAeropuerto();
            setAeropuerto(aeropuerto);

            // Establecer valores iniciales en el formulario
      setValue("nombre", empleado.nombre);
      setValue("fechaNacimiento", empleado.fechaNacimiento);
      setValue("idAeropuerto", empleado.idAeropuerto);
    };
    getData();
  }, [state.idEmpleado, setValue]);
       

    const onRegistroEmpleado = async (data) => {
        try {
            await modificarEmpleado(state.id, data);
            navigate("/empleados");
        }
        catch (err) {
            console.error("Error al registrar el empleado: ", err);
        }
    }

    return (
        <>
            <div className="container_app">
                <h2>Modificar Empleado</h2>
                <form className="formulario" onSubmit={handleSubmit(onRegistroEmpleado)}>
                    <div className="mb-3">
                        <label htmlFor="nombre">Nombre</label>
                        <input type="text" {...register("nombre", {required: "Este campo es requerido", value: empleado.nombre})}/>
                        {errors.nombre && <p>{errors.nombre.message}</p>}
                    </div>
                    <div className="mb-3">
                        <label htmlFor="fechaNacimiento">Fecha de Nacimiento</label>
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
                    <div className="mb-3">
                        <label htmlFor="idAeropuerto">Aeropuerto: </label>
                        <select {...register("idAeropuerto", {required: "Este campo es requerido"})}>
                            <option value="">{empleado.idAeropuerto}</option>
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
                    <button className="btn btn-danger" onClick={() => navigate("/empleados")}>Cancelar</button>
                </div>
            </div>
        </>
    )
}

export default ModificaEmpleado;
