import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";
import { getPilotosxId, updatePilotos } from "../../../services/PilotosMatriculas/pilotosService";
import { getMatriculas } from "../../../services/PilotosMatriculas/matriculaService";
import "../../Inicio/styles.css";

export const ModificarPilotos = () => {
    const [piloto, setPiloto] = useState(null);
    const [matriculas, setMatriculas] = useState([]);
    const { register, handleSubmit, setValue, formState: { errors } } = useForm();
    const navigate = useNavigate();
    const { state } = useLocation();

    useEffect(() => {
        const getData = async () => {
            const pilotoData = await getPilotosxId(state.idpiloto);
            const matriculasData = await getMatriculas();
            setPiloto(pilotoData);
            setMatriculas(matriculasData);

            // Prellenar el formulario con los datos actuales del piloto
            setValue("nombre", pilotoData.nombre);
            setValue("apellido", pilotoData.apellido);
            setValue("fechanacimiento", pilotoData.fechanacimiento);
            setValue("idmatricula", pilotoData.idmatricula);
        };
        getData();
    }, [state.idpiloto, setValue]);

    // Función de validación personalizada para verificar el formato de fecha "dd/mm/aaaa"
    const validateFechaNacimiento = value => {
        // Expresión regular para validar el formato dd/mm/aaaa
        const regex = /^\d{4}-\d{2}-\d{2}$/;
        if (!regex.test(value)) {
            return "El formato de fecha debe ser dd/mm/aaaa";
        }
        return true;
    };

    const onSubmit = async (data) => {
        try {
            // Encontrar la matrícula seleccionada por su nombre
            const selectedMatricula = matriculas.find(m => m.nombre === data.idmatricula);
            if (selectedMatricula) {
                data.idmatricula = selectedMatricula.idmatricula;
            }
            await updatePilotos(state.idpiloto, data);
            navigate("/pilotos/consultar");
        } catch (error) {
            console.log(error);
        }
    };

    if (!piloto) {
        return <div>Cargando...</div>;
    }

    return (
        <div className="container_app">
            <h2>
                <strong>Modificar Pilotos</strong>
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
                    <label htmlFor="apellido" className="form-label">
                        Apellido
                    </label>
                    <input
                        type="text"
                        className="form-control select"
                        id="apellido"
                        {...register("apellido", { required: "Este campo es requerido" })}
                    />
                    {errors.apellido && <p>{errors.apellido.message}</p>}
                </div>
                <div className="mb-3">
                    <label htmlFor="fechanacimiento" className="form-label">
                        Fecha de Nacimiento (dd/mm/aaaa)
                    </label>
                    <input
                        type="date"
                        className="form-control select"
                        id="fechanacimiento"
                        {...register("fechanacimiento", {
                            required: "Este campo es requerido",
                            validate: validateFechaNacimiento // Validación personalizada
                        })}
                    />
                    {errors.fechanacimiento && <p>{errors.fechanacimiento.message}</p>}
                </div>
                <div className="mb-3">
                    <label htmlFor="idmatricula" className="form-label">
                        Matricula
                    </label>
                    <select
                        className="form-control select"
                        id="idmatricula"
                        {...register("idmatricula", {
                            required: "Este campo es requerido",
                        })}
                        defaultValue={piloto.idmatricula} // Valor predeterminado
                    >
                        {matriculas.map(matricula => (
                            <option key={matricula.idmatricula} value={matricula.idmatricula}>
                                {matricula.nombre}
                            </option>
                        ))}
                    </select>
                    {errors.idmatricula && <p>{errors.idmatricula.message}</p>}
                </div>
                <button type="submit" className="btn btn-success">
                    Modificar Piloto
                </button>
                <button type="button" className="btn btn-danger" onClick={() => navigate("/")}>Cancelar</button>
            </form>
        </div>
    )
}

export default ModificarPilotos;