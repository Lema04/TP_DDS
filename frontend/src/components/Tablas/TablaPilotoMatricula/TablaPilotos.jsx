import "../../Inicio/styles.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getPilotos, deletePilotos } from "../../../services/PilotosMatriculas/pilotosService";
import { getMatriculas } from "../../../services/PilotosMatriculas/matriculaService";

const TablaPiloto = ({ pilotos,onBorrar,onModificar }) => {
    const navigate = useNavigate();
    const [matriculas, setMatriculas] = useState([]);

    useEffect(() => {
        const loadData = async () => {
            const matriculasData = await getMatriculas();
            setMatriculas(matriculasData);
            
        }
        loadData();
    },[]);

    return (
        <>
            <div className="container_app">
                <table className="table table-striped table-hover table-bordered table-dark my-3">
                    <thead>
                        <tr>
                            <th>Id Piloto</th>
                            <th>Nombre</th>
                            <th>Apellido</th>
                            <th>Fecha Nacimiento</th>
                            <th>Matricula</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {pilotos.map((p) => {
                            const matricula = matriculas.find(m => m.idmatricula === p.idmatricula);
                            return (
                                <tr key={p.idpiloto}>
                                    <td>{p.idpiloto}</td>
                                    <td>{p.nombre}</td>
                                    <td>{p.apellido}</td>
                                    <td>{p.fechanacimiento}</td>
                                    <td>{matricula ? matricula.nombre : 'Desconocido'}</td>
                                    <td>
                                        <button className="btn btTabla btn-primary"
                                            onClick={() => onModificar(p.idpiloto)}
                                        >
                                            Modificar
                                        </button>
                                        <button className="btn btTabla btn-danger"
                                            onClick={() => onBorrar(p.idpiloto)}
                                        >
                                            Borrar
                                        </button>
                                    </td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
            </div>
        </>
    )
}

export default TablaPiloto;