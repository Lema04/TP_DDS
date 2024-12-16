import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getMatriculas, postMatriculas } from "../../../services/PilotosMatriculas/matriculaService";
import "../../Inicio/styles.css";
import { useForm } from "react-hook-form";

export const RegistrarMatriculas = () => {
    const navigate = useNavigate();
    const { register, handleSubmit, formState: { errors } } = useForm();
    const [matriculas, setMatriculas] = useState([]);

    useEffect(() => {
        const getData = async () => {
            const matriculas = await getMatriculas();
            setMatriculas(matriculas);
        };
        getData();
    }, []);

    const formatFecha = (fecha) => {
        const [day, month, year] = fecha.split('/');
        return `${year}-${month}-${day}`; // Formato ISO
    };

    const onSubmit = async (data) => {
        const { idmatricula, fechaexpiracion, ...matriculaData } = data;
        const formattedFecha = formatFecha(fechaexpiracion);
        console.log({ ...matriculaData, fechaexpiracion: formattedFecha });
        try {
            await postMatriculas({ ...matriculaData, fechaexpiracion: formattedFecha });
            navigate("/matriculas/consultar");
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="container_app">
            <h2>
                <strong>Registro de Matriculas</strong>
            </h2>
            <form className="formulario" onSubmit={handleSubmit(onSubmit)}>
                <div className="mb-3">
                    <label htmlFor="nombre" className="form-label">
                        Nombre
                    </label>
                    <input
                        type="text"
                        className="form-control select"
                        id="nombre"
                        {...register("nombre", { required: "Este campo es requerido" })}
                    />
                    {errors.nombre && <p>{errors.nombre.message}</p>}
                </div>
                <div className="mb-3">
                    <label htmlFor="fechaexpiracion" className="form-label">
                        Fecha de Expiracion
                    </label>
                    <input
                        type="date"
                        className="form-control select"
                        id="fechaexpiracion"
                        {...register("fechaexpiracion", {
                            required: "Este campo es requerido",
                            pattern: {
                                value: /^\d{4}-\d{2}-\d{2}$/,
                                message: "Debe ser una fecha válida en formato dd/mm/aaaa"
                            }
                        })}
                    />
                    {errors.fechaexpiracion && <p>{errors.fechaexpiracion.message}</p>}
                </div>
                <div className="mb-3">
                    <label htmlFor="rango" className="form-label">
                        Rango
                    </label>
                    <input
                        type="text"
                        className="form-control select"
                        id="rango"
                        {...register("rango", {
                            required: "Este campo es requerido"
                        })}
                    />
                    {errors.rango && <p>{errors.rango.message}</p>}
                </div>
                <button type="submit" className="btn btn-success">
                    Crear Matricula
                </button>
                <button type="button" className="btn btn-danger mx-3" onClick={() => navigate("/")}>Cancelar</button>
            </form>
        </div>
    );
};

export default RegistrarMatriculas;
