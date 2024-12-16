import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getMatriculas, deleteMatriculas } from "../../../services/PilotosMatriculas/matriculaService";
import "../../Inicio/styles.css"

const TablaMatriculas = ({matriculas,onBorrar,onModificar}) => {
    return (
        <>
            <div className="container_app">
                <table className="table table-striped table-hover table-bordered table-dark my-3">
                    <thead>
                        <tr>
                            <th>Id</th>
                            <th>Nombre</th>
                            <th>Fecha Expiracion</th>
                            <th>Rango</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {matriculas.map((matricula) => (
                            <tr key={matricula.idmatricula}>
                                <td>{matricula.idmatricula}</td>
                                <td>{matricula.nombre}</td>
                                <td>{matricula.fechaexpiracion}</td>
                                <td>{matricula.rango}</td>
                                <td>
                                    <button className="btn btTabla btn-primary"
                                        onClick={() => onModificar(matricula.idmatricula)}
                                    >
                                        Modificar
                                    </button>
                                    <button className="btn btTabla btn-danger"
                                        onClick={() => onBorrar(matricula.idmatricula)}
                                    >
                                        Borrar
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    )
}

export default TablaMatriculas;