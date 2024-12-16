import React from "react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { TablaTarifas } from "../../Tablas/TablaTarifas";
import {
  getTarifas,
  deleteTarifa
} from "../../../services/Tarifas/tarifasServices";

import "../../Inicio/styles.css";
export const ConsultaTarifas = () => {
  const [rows, setRows] = useState([]);
  const [filteredRows, setFilteredRows] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();
  const [buttonText, setButtonText] = useState("");
  
  useEffect(() => {
    const loadData = async () => {
      const resp = await getTarifas();
      setRows(resp);
      setFilteredRows(resp);
      //aca van las filtradas
    };
    loadData();
  }, []);
  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
  }
  const filterRows = () => {
    const term = searchTerm.toLowerCase();
    let filtered = rows.filter((row) => {
        const claseMatches = row.clase.toLowerCase().includes(term);
        return claseMatches ;
      });

    setFilteredRows(filtered);}

  const borrar = async (tarifa) => {
    try{
      await deleteTarifa(tarifa);
      const res= await getTarifas();
      setRows(res);
      setFilteredRows(res);
    }
    catch(error){
      console.log(error);
    }
  };

  const modificar = (id) => {
    navigate(`/tarifas/modificar`, {state: {idTarifa: id}});
  }

  return (
    <div className="container_app"> 
        <h1 className="my-3"><strong>Consultar Tarifas</strong></h1>
        <hr />
        <div className="filtro">
            <input
            type="text"
            placeholder="Buscar por clase"
            value={searchTerm}
            onChange={handleSearch}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                filterRows();
              }
            }}
            className="form-control "
            />
            <div className="btn-group">
              <button onClick={filterRows} className="btn btn-primary btnFiltrar mx-3">Filtrar por clase</button>
              <button onMouseEnter={() => setButtonText("Agregar tarifa")} onMouseLeave={() => setButtonText("")} onClick={() => navigate("/tarifas/registrar")} className="btn btn-primary btnFiltrar">
                <div className="icon-text-container">
                  <ion-icon name="add-circle" className={buttonText === "Agregar tarifa" ? "hidden" : ""}></ion-icon>
                  {buttonText === "Agregar tarifa" && <span>Agregar tarifa</span>}
                </div>
              </button>
            </div>
        </div>
        <TablaTarifas rows={filteredRows} onBorrar={borrar} onModificar={modificar} />
    </div>
  )
};
