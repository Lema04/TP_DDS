import React from "react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { TablaDestinos } from "../../Tablas/TablasDestinos";
import { getTarifas } from "../../../services/Tarifas/tarifasServices";
import { getDestinos, deleteDestinos} from "../../../services/Destinos/destinosServices";
import "../../Inicio/styles.css";


export const ConsultaDestinos = () => {
    const [rows,setRows] = useState([]);
    const [filteredRows,setFilteredRows] = useState([]);
    const [searchTerm,setSearchTerm] = useState("");
    const navigate = useNavigate();
    const [buttonText, setButtonText] = useState("");

     useEffect(() => {
         const loadData = async () => {
             const resp = await getDestinos();
             setRows(resp);
             setFilteredRows(resp);
         };
         loadData();
     }, []);
     const handleSearch = (event) => {
         setSearchTerm(event.target.value);
     }
     const filterRows = () => {
         const term = searchTerm.toLowerCase();
         let filtered = rows.filter((row) => {
             const claseMatches = row.ciudad.toLowerCase().includes(term);
             return claseMatches;
         });
         setFilteredRows(filtered);
     }
      const borrar = async (destino) => {
          try{
              await deleteDestinos(destino);
              const res = await getDestinos();
              setRows(res);
              setFilteredRows(res);
          }
          catch(error){
              console.log(error);
              alert("No se puede eliminar destino con tarifa asociada")
          }
      }
     const modificar = (id) => {
         navigate(`/destinos/modificar`, {state: {idDestino: id}});
     }


    return(
        <div className="container_app">
            <h1 className="my-3"><strong>Consultar Destinos</strong></h1>
            <hr />
            <div className="filtro">
            <input
            type="text"
            placeholder="Buscar por ciudad"
            value={searchTerm}
            onChange={handleSearch}
            onKeyDown={(event) => {
                if (event.key === "Enter") {
                  filterRows();
                }
              }}
            className="form-control"
            />
            <div className="btn-group">
            <button onClick={filterRows} className="btn btn-primary btnFiltrar mx-3">Filtrar por Ciudad</button>
            <button onMouseEnter={() => setButtonText("Agregar Destino")} onMouseLeave={() => setButtonText("")} onClick={() => navigate("/destinos/registrar")} className="btn btn-primary btnFiltrar">
                <div className="icon-text-container">
                <ion-icon name="add-circle" className={buttonText === "Agregar Destino" ? "hidden" : ""}></ion-icon>
                {buttonText === "Agregar Destino" && <span>Agregar Destino</span>}
                </div>
            </button>
            </div>
        </div>
            <TablaDestinos rows={filteredRows} onBorrar={borrar} onModificar={modificar} ></TablaDestinos>
        </div>
    )
}