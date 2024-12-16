import React from "react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import  TablaPiloto  from "../../Tablas/TablaPilotoMatricula/TablaPilotos";
import {
    getPilotos,
    deletePilotos
} from "../../../services/PilotosMatriculas/pilotosService";

import "../../Inicio/styles.css";
export const ConsultarPilotos = () => {
  const [rows, setRows] = useState([]);
  const [filteredRows, setFilteredRows] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const loadData = async () => {
      const resp = await getPilotos();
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
        const nombreMatches = row.nombre.toLowerCase().includes(term);
        return nombreMatches ;
      });

    setFilteredRows(filtered);}

  const borrar = async (pilotos) => {
    try{
      await deletePilotos(pilotos);
      const res= await getPilotos();
      setRows(res);
      setFilteredRows(res);
    }
    catch(error){
      console.log(error);
    }
  };

  const modificar = (id) => {
    navigate('/pilotos/modificar', {state: {idpiloto: id}});
  }

  return (
    <div className="container_app"> 
        <h1 className="my-3"><strong>Consultar Pilotos</strong></h1>
        <div className="filtro">
            <input
            type="text"
            placeholder="Buscar por nombre"
            value={searchTerm}
            onChange={handleSearch}
            className="form-control "
            />
            <button onClick={filterRows} className="btn btn-primary btTabla mx-3">Filtrar por nombre</button>
            <button onClick={() => navigate("/pilotos/registrar")} className="btn btn-primary btTabla">Agregar Piloto</button>
        </div>
        <TablaPiloto pilotos={filteredRows} onBorrar={borrar} onModificar={modificar} />
    </div>
  )
};