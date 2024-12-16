import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getEmpleado, borrarEmpleado } from "../../services/empleados.services";
import "../Inicio/styles.css"

const TablaEmpleados = ({empleados}) => {
    const navigate = useNavigate();
    const [empleadosLocales, setEmpleadosLocales] = useState([]);

    useEffect(() => {
        const loadData = async () => {
            setEmpleadosLocales(empleados);
        }
        loadData();
    }, [empleados]);

    const modificar = (id) => {
        navigate(`/empleados/modificarEmpleado`, {state: {id: id}});
    }

    const borrar = async (id) => {
        try {
            await borrarEmpleado(id);
            const data = await getEmpleado();
            setEmpleadosLocales(data);
        }
        catch (err) {
            alert("Error al borrar el empleado")
        }
    }

    return (
        <>
            <div className="container_app">
                <table className="table table-striped table-hover table-bordered table-dark my-3">
                    <thead>
                        <tr>
                            <th>Id</th>
                            <th>Nombre</th>
                            <th>Fecha Nacimiento</th>
                            <th>Aeropuerto</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {empleadosLocales.map((e) => (
                            <tr key={e.id}>
                                <td>{e.id}</td>
                                <td>{e.nombre}</td>
                                <td>{e.fecha}</td>
                                <td>{e.nombreAeropuerto}</td>
                                <td>
                                    <button className="btn btn-primary btTabla"
                                        onClick={() => modificar(e.id)}
                                    >
                                        Modificar
                                    </button>
                                    <button className="btn btn-danger btTabla"
                                        onClick={() => borrar(e.id)}
                                    >
                                        Borrar
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div>
                    <button onClick={() => navigate("/")} className="btn btn-danger">Volver</button>
                </div>
            </div>
        </>
    )
}

export default TablaEmpleados;