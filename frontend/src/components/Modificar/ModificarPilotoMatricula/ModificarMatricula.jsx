import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";
import { getMatriculasxId, updateMatriculas } from "../../../services/PilotosMatriculas/matriculaService";
import "../../Inicio/styles.css";

export const ModificarMatriculas = () => {
    const [matricula, setMatricula] = useState(null);
    const { register, handleSubmit, setValue, formState: { errors } } = useForm();
    const navigate = useNavigate();
    const { state } = useLocation();

    useEffect(() => {
        const getData = async () => {
            const matriculaData = await getMatriculasxId(state.idmatricula);
            setMatricula(matriculaData);

            // Prellenar el formulario con los datos actuales de la matrícula
            setValue("nombre", matriculaData.nombre);
            setValue("fechaexpiracion", formatDate(matriculaData.fechaexpiracion)); // Formatear la fecha
            setValue("rango", matriculaData.rango);
        };
        getData();
    }, [state.idmatricula, setValue]);

    // Función para formatear la fecha en dd/mm/aaaa
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const day = date.getDate().toString().padStart(2, '0');
        const month = (date.getMonth() + 1).toString().padStart(2, '0');
        const year = date.getFullYear();
        return `${day}/${month}/${year}`;
    };

    // Función de validación personalizada para verificar el formato de fecha "dd/mm/aaaa"
    const validateFechaExpiracion = value => {
        // Expresión regular para validar el formato dd/mm/aaaa
        const regex = /^\d{4}-\d{2}-\d{2}$/;
        if (!regex.test(value)) {
            return "El formato de fecha debe ser dd/mm/aaaa";
        }
        return true;
    };

    const onSubmit = async (data) => {
        try {
            await updateMatriculas(state.idmatricula, data);
            navigate("/matriculas/consultar");
        } catch (error) {
            console.log(error);
        }
    };

    if (!matricula) {
        return <div>Cargando...</div>;
    }

    return (
        <div className="container_app">
            <h2>
                <strong>Modificar Matriculas</strong>
            </h2>
            <form onSubmit={handleSubmit(onSubmit)}>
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
                        Fecha de Expiracion (dd/mm/aaaa)
                    </label>
                    <input
                        type="date"
                        className="form-control select"
                        id="fechaexpiracion"
                        {...register("fechaexpiracion", {
                            required: "Este campo es requerido",
                            validate: validateFechaExpiracion // Validación personalizada
                        })}
                        defaultValue={formatDate(matricula.fechaexpiracion)} // Valor predeterminado formateado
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
                            required: "Este campo es requerido",
                        })}
                    />
                    {errors.rango && <p>{errors.rango.message}</p>}
                </div>
                <button type="submit" className="btn btn-success">
                    Modificar Matricula
                </button>
                <button type="button" className="btn btn-danger" onClick={() => navigate("/")}>Cancelar</button>
            </form>
        </div>
    )
}

export default ModificarMatriculas;

