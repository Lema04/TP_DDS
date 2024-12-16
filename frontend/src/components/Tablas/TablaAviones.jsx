import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getAviones, borrarAvion } from "../../services/Aviones y Modelos/avionesService.js";
import "../Inicio/styles.css"

const TablaAviones = ({aviones}) => {
    const navigate = useNavigate();
    const [avionesLocales, setAvionesLocales] = useState([]);
    
    useEffect(() => {
        const loadData = async () => {
            setAvionesLocales(aviones);
        }
        loadData();
    }, [aviones]);

    const modificar = (id) => {
        navigate(`/aviones/modificarAvion`, {state: {idAvion: id}});
    }

    const borrar = async (id) => {
        try {
            await borrarAvion(id);
            const data = await getAviones();
            setAvionesLocales(data);
        }
        catch (err) {
            alert("Error al borrar el avion")
        }
    }

    const formatFecha = (fecha) => {
        return new Date(fecha).toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric' })
    }

    return (
        <>
            <div className="container_app">
                <table className="table table-striped table-hover table-bordered table-dark my-3">
                    <thead>
                        <tr>
                            <th scope="col">Id Avion</th>
                            <th scope="col">Modelo</th>
                            <th scope="col">Cantidad máxima de Pasajeros</th>
                            <th scope="col">Fecha Inauguración</th>
                            <th scope="col">Reporte Mantenimiento</th>
                            <th scope="col">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {avionesLocales.map((avion) => (
                            <tr key={avion.idAvion}>
                                <td>{avion.idAvion}</td>
                                <td>{avion.modelo.descripcion}</td>
                                <td>{avion.cantidadPasajeros}</td>
                                <td>{formatFecha(avion.fechaInauguracion)}</td>
                                <td>{avion.mantenimiento}</td>
                                <td>
                                    <div className="btns">
                                        <button className="btn btn-primary btTabla"
                                            onClick={() => modificar(avion.idAvion)}>
                                            <ion-icon name="create-outline"></ion-icon>
                                        </button>
                                        <button className="btn btn-danger btTabla"
                                            onClick={() => borrar(avion.idAvion)}>
                                            <ion-icon name="trash-outline"></ion-icon>
                                        </button>
                                    </div>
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

export default TablaAviones;