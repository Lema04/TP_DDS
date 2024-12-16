import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getPilotos, postPilotos } from "../../../services/PilotosMatriculas/pilotosService";
import { getMatriculas } from "../../../services/PilotosMatriculas/matriculaService";
import "../../Inicio/styles.css";
import { useForm } from "react-hook-form";

export const RegistrarPilotos = () => {
    const navigate = useNavigate();
    const { register, handleSubmit, formState: { errors } } = useForm();
    const [matriculas, setMatriculas] = useState([]);

    useEffect(() => {
        const getData = async () => {
            const matriculasData = await getMatriculas();
            setMatriculas(matriculasData);
        };
        getData();
    }, []);

    const onSubmit = async (data) => {
        const { nombreMatricula, ...pilotosData } = data;
        const matriculaSeleccionada = matriculas.find(m => m.nombre === nombreMatricula);
        if (matriculaSeleccionada) {
            pilotosData.idmatricula = matriculaSeleccionada.idmatricula;
        } else {
            alert("Error, la matrícula seleccionada no es válida.");
            return;
        }

        try {
            await postPilotos(pilotosData);
            navigate("/pilotos/consultar");
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="container_app">
            <h2>
                <strong>Registro de Pilotos</strong>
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
                        Fecha de Nacimiento
                    </label>
                    <input
                        type="date"
                        className="form-control select"
                        id="fechanacimiento"
                        {...register("fechanacimiento", {
                            required: "Este campo es requerido",
                            pattern: {
                                value: /^\d{4}-\d{2}-\d{2}$/,
                                message: "Debe ser una fecha válida en formato dd/mm/aaaa"
                            }
                        })}
                    />
                    {errors.fechanacimiento && <p>{errors.fechanacimiento.message}</p>}
                </div>
                <div className="mb-3">
                    <label htmlFor="nombreMatricula" className="form-label">
                        Matrícula
                    </label>
                    <select
                        className="form-control select"
                        id="nombreMatricula"
                        {...register("nombreMatricula", { required: "Este campo es requerido" })}
                    >
                        <option value="">Seleccione una matrícula</option>
                        {matriculas.map(m => (
                            <option key={m.idmatricula} value={m.nombre}>
                                {m.nombre}
                            </option>
                        ))}
                    </select>
                    {errors.nombreMatricula && <p>{errors.nombreMatricula.message}</p>}
                </div>
                <button type="submit" className="btn btn-success">
                    Crear Piloto
                </button>
                <button type="button" className="btn btn-danger" onClick={() => navigate("/")}>Cancelar</button>
            </form>
        </div>
    );
};

export default RegistrarPilotos;
