import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useLocation, useSearchParams } from "react-router-dom";
import { getAeropuerto, modificarAeropuerto, getAeropuertoPorId} from "../../services/aeropuerto.services";
import "../Inicio/styles.css";

const ModificaAeropuerto = () => {
    const [aeropuerto, setAeropuerto] = useState([]);
    const { register, handleSubmit, setValue, formState: { errors } } = useForm();
    const navigate = useNavigate();
    const { } = useSearchParams();
    const { state } = useLocation();

    useEffect(() => {
        const getData = async () => {
            const aeropuerto = await getAeropuertoPorId(state.idAeropuerto);
            setAeropuerto(aeropuerto);
            setValue("nombre", aeropuerto.nombre);
            setValue("fechaInauguracion", aeropuerto.fechaInauguracion);
            setValue("ciudad", aeropuerto.ciudad);
        };
        getData();
    }, [state.idAeropuerto, setValue]);

    const onRegistroAeropuerto = async (data) => {
        try {
            await modificarAeropuerto(state.idAeropuerto, data);
            navigate("/aeropuertos");
        }
        catch (err) {
            console.error("Error al registrar el aeropuerto: ", err);
        }
    }

    return (
        <>
            <div className="container_app">
                <h2>Modificar Aeropuerto</h2>
                <form className="formulario" onSubmit={handleSubmit(onRegistroAeropuerto)}>
                    <div className="mb-3">
                        <label htmlFor="nombre">Nombre</label>
                        <input type="text" {...register("nombre", {required: "Este campo es requerido", value: aeropuerto.nombre})}/>
                        {errors.nombre && <p>{errors.nombre.message}</p>}
                    </div>
                    <div className="mb-3">
                        <label htmlFor="fechaInauguracion">Fecha de Inauguracion</label>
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
                        <label htmlFor="ciudad">Ciudad</label>
                        <input type="text" {...register("ciudad", {required: "Este campo es requerido", value: aeropuerto.ciudad})}/>
                        {errors.ciudad && <p>{errors.ciudad.message}</p>}
                    </div>
                    <button type="submit">
                        Registrar
                    </button>
                </form>
                <div>
                    <button className="btn btn-danger" onClick={() => navigate("/aeropuertos")}>Cancelar</button>
                </div>
            </div>
        </>
    )
}

export default ModificaAeropuerto;
