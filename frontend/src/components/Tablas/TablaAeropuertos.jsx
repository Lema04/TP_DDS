import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getAeropuerto, borrarAeropuerto } from "../../services/aeropuerto.services";
import "../Inicio/styles.css"

const TablaAeropuertos = ({aeropuerto}) => {
    const navigate = useNavigate();
    const [aeropuertoLocales, setAeropuertoLocales] = useState([]);

    useEffect(() => {
        const loadData = async () => {
            setAeropuertoLocales(aeropuerto);
        }
        loadData();
    }, [aeropuerto]);

    const modificar = (id) => {
        navigate(`/aeropuertos/modificarAeropuerto`, {state: {idAeropuerto: id}});
    }

    const borrar = async (id) => {
        try {
            await borrarAeropuerto(id);
            const data = await getAeropuerto();
            setAeropuertoLocales(data);
        }
        catch (err) {
            alert("Error al borrar el aeropuerto")
        }
    }


    return (
        <>
            <div className="container_app">
                <table className="table table-striped table-hover table-bordered table-dark my-3">
                    <thead>
                        <tr>
                            <th>Id Aeropuerto</th>
                            <th>Nombre</th>
                            <th>Fecha Inauguracion</th>
                            <th>Ciudad</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {aeropuertoLocales.map((e) => (
                            <tr key={e.idAeropuerto}>
                                <td>{e.idAeropuerto}</td>
                                <td>{e.nombre}</td>
                                <td>{e.fechaInauguracion}</td>
                                <td>{e.ciudad}</td>
                                <td>
                                    <button className="btn btn-primary btTabla"
                                        onClick={() => modificar(e.idAeropuerto)}
                                    >
                                        Modificar
                                    </button>
                                    <button className="btn btn-danger btTabla"
                                        onClick={() => borrar(e.idAeropuerto)}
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

export default TablaAeropuertos;
