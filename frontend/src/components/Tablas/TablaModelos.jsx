import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getModelosAvion, borrarModeloAvion } from "../../services/Aviones y Modelos/modelosAvionService";
import "../Inicio/styles.css"

const TablaModelos = ({modelos}) => {
    const navigate = useNavigate();
    const [modelosLocales, setModelosLocales] = useState([]);

    useEffect(() => {
        const loadData = async () => {
            setModelosLocales(modelos);
        }
        loadData();
    }, [modelos]);

    const modificar = (id) => {
        navigate(`/modelos/modificarModelo`, {state: {idModelo: id}});
    }

    const borrar = async (id) => {
        try {
            await borrarModeloAvion(id);
            const data = await getModelosAvion();
            setModelosLocales(data);
        }
        catch (err) {
            alert("Error al borrar el modelo")
        }
    }

    const formatFecha = (fecha) => {
        return new Date(fecha).toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit', year: 'numeric' });
      }

    return (
        <>
            <div className="container_app">
                <table className="table table-striped table-hover table-bordered table-dark my-3">
                    <thead>
                        <tr>
                            <th scope="col">Descripcion</th>
                            <th scope="col">Fecha lanzamiento</th>
                            <th scope="col">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {modelosLocales.map((modelo) => (
                            <tr key={modelo.idModelo}>
                                <td>{modelo.descripcion}</td>
                                <td>{formatFecha(modelo.fechaLanzamiento)}</td>
                                <td>
                                    <div className="btns">
                                        <button className="btn btn-primary btTabla"
                                            onClick={() => modificar(modelo.idModelo)}
                                        >
                                            <ion-icon name="create-outline"></ion-icon>
                                        </button>
                                        <button className="btn btn-danger btTabla"
                                            onClick={() => borrar(modelo.idModelo)}
                                        >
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

export default TablaModelos;