import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import {getAeropuerto, getAeropuertoPorFiltro} from "../../services/aeropuerto.services.js"
import TablaAeropuertos from "../Tablas/TablaAeropuertos.jsx";
import "../Inicio/styles.css";

export function ConsultaAeropuertos() {
    const [aeropuerto, setAeropuerto] = useState([]);
    const navigate = useNavigate();
    const { register, handleSubmit, formState: { errors } } = useForm();

    useEffect(() => {
        const getData = async () => {
            const aeropuerto = await getAeropuerto();
            setAeropuerto(aeropuerto);
        };
        getData();
    }, []);

    const filterSubmit = async (data) => {
        try {
            const aeropuertoFiltrado = await getAeropuertoPorFiltro(data);
            setAeropuerto(aeropuertoFiltrado);
        }
        catch (err) {
            console.error("Error obteniendo los aeropuertos filtrados: ", err);
        }
    };

    const onRegistroAeropuerto = () => {
        navigate("/aeropuertos/nuevoAeropuerto");
    }

    return (
        <>
            <main>
                <div className="container_app">
                    <div>
                        <h1>Consulta de Aeropuertos</h1>
                        <button onClick={onRegistroAeropuerto}>
                            Registrar Nuevo Aeropuerto
                        </button>
                    </div>
                    <hr />
                    <div>
                        <h2>Filtrar Aeropuertos</h2>
                        <form className="formulario" onSubmit={handleSubmit(filterSubmit)}>
                            <div>
                                <label htmlFor="nombre">Filtrar por texto</label>
                                <input
                                    type="text"
                                    id="nombre"
                                    name="nombre"
                                    {...register("nombre")}
                                />
                            </div>
                            <div>
                                <button type="submit">Filtrar</button>
                            </div>
                        </form>
                    </div>
                    <hr />
                    <TablaAeropuertos aeropuerto={aeropuerto} />
                </div>
            </main>
        </>
    )
}
