import "../Inicio/styles.css"
import { useNavigate } from "react-router-dom"

export const TablaDestinos = ({rows, onBorrar, onModificar}) =>{
    const navigate = useNavigate();

    return(
        <div className="container_app">
        <table className="table table-striped table-dark table-hover table-bordered table-light my-3">
        <thead>
            <tr>
            <th scope="col">#</th>
            <th scope="col">Ciudad</th>
            <th scope="col">Pais</th>
            <th scope="col">Fecha Introduccion</th>
            <th scope="col">Cantidad Minima Pasajeros</th>
            <th scope="col">Acciones</th>
            </tr>
        </thead>
        <tbody>
        {rows && rows.map((row) => (
            <tr key={row.idDestino}>
            <th scope="row">{row.idDestino}</th>
            <td>{row.ciudad}</td>
            <td>{row.pais}</td>
            <td>{row.fechaIntroduccion}</td>
            <td>{row.cantidadMinima}</td>
             <td>
             <div className="btns">
            <button onClick={() => onBorrar(row.idDestino)} className="btn btn-danger btTabla">
            <ion-icon name="trash-outline"></ion-icon>
            </button>
            <button onClick={() => onModificar(row.idDestino)} className="btn btn-primary btTabla"> 
                <ion-icon name="create-outline"></ion-icon>
                </button> 
                </div>
            </td>
            </tr>
        ))}

        </tbody>
        </table>
        <div>
            <button onClick={() => navigate("/")} className="btn btn-primary">Volver</button>
        </div>
    </div>
    )

}