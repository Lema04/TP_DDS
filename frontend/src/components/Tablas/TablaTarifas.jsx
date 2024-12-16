import "../Inicio/styles.css";
import { useNavigate } from "react-router-dom";
import { getTarifas, deleteTarifa } from "../../services/Tarifas/tarifasServices";
import { useState } from "react";
export const TablaTarifas = ({rows, onBorrar, onModificar},) => {
    const navigate = useNavigate();


    return(
        <div className="container_app">
            <table className="table table-striped table-dark table-hover table-bordered table-light my-3">
            <thead>
                <tr>
                <th scope="col">#</th>
                <th scope="col">Clase</th>
                <th scope="col">Origen</th>
                <th scope="col">Destino</th>
                <th scope="col">Precio</th>
                <th scope="col">Fecha Fin Tarifa</th>
                <th scope="col">Acciones</th>
                </tr>
            </thead>
            <tbody>
            {rows && rows.map((row) => (
                <tr key={row.idTarifa}>
                <th scope="row">{row.idTarifa}</th>
                <td>{row.clase}</td>
                <td>{row.origen}</td>
                <td>{row.destino}</td>
                <td>{row.precio}</td>
                <td>{row.fechaFinTarifa}</td>
                <td>
                    <div className="btns">
                    <button onClick={() => onBorrar(row.idTarifa)} className="btn btn-danger btTabla">
                    <ion-icon name="trash-outline"></ion-icon>
                </button>
                <button onClick={() => onModificar(row.idTarifa)} className="btn btn-primary btTabla"> 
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