import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import {getEmpleado, getEmpleadoPorFiltro} from "../../services/empleados.services.js";
import {getAeropuerto} from "../../services/aeropuerto.services.js"
import TablaEmpleado from "../Tablas/TablaEmpleados.jsx";
import "../Inicio/styles.css";

export function ConsultaEmpleado() {
    const [empleado, setEmpleado] = useState([]);
    const [aeropuerto, setAeropuerto] = useState([]);
    const navigate = useNavigate();
    const { register, handleSubmit, formState: { errors } } = useForm();

    useEffect(() => {
        const getData = async () => {
            const empleado = await getEmpleado();
            const aeropuerto = await getAeropuerto();
            setEmpleado(empleado);
            setAeropuerto(aeropuerto);
        };
        getData();
    }, []);


    const filterSubmit = async (data) => {
        try {
            console.log(data);
            const empleadosFiltrados = await getEmpleadoPorFiltro(data);
            setEmpleado(empleadosFiltrados);
        }
        catch (err) {
            console.error("Error obteniendo los empleados filtrados: ", err);
        }
    };

    const onRegistroEmpleado = () => {
        navigate("/empleados/nuevoEmpleado");
    }

    return (
        <>
            <main>
                <div className="container_app">
                    <div>
                        <h1>Consulta de Empleados</h1>
                        <button onClick={onRegistroEmpleado}>
                            Registrar Nuevo Empleado
                        </button>
                    </div>
                    <hr />
                    <div>
                        <h2>Filtrar Empleados</h2>
                        <form className="formulario" onSubmit={handleSubmit(filterSubmit)}>
                            <div>
                                <label htmlFor="nombre">Filtrar por nombre</label>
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
                    <TablaEmpleado empleados={empleado} />
                </div>
            </main>
        </>
    )
}
