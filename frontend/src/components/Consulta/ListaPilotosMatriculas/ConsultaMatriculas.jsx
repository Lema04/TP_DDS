import React from "react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import  TablaMatriculas  from "../../Tablas/TablaPilotoMatricula/TablaMatriculas";
import {
  getMatriculas,
  deleteMatriculas
} from "../../../services/PilotosMatriculas/matriculaService";

import "../../Inicio/styles.css";
export const ConsultaMatriculas = () => {
  const [rows, setRows] = useState([]);
  const [filteredRows, setFilteredRows] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const loadData = async () => {
      const resp = await getMatriculas();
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

  const borrar = async (matricula) => {
    try{
      await deleteMatriculas(matricula);
      const res= await getMatriculas();
      setRows(res);
      setFilteredRows(res);
    }
    catch(error){
      console.log(error);
    }
  };

  const modificar = (id) => {
    navigate('/matriculas/modificar', {state: {idmatricula: id}});
  }

  return (
    <div className="container_app"> 
        <h1 className="my-3"><strong>Consultar Matriculas</strong></h1>
        <div className="filtro">
            <input
            type="text"
            placeholder="Buscar por nombre"
            value={searchTerm}
            onChange={handleSearch}
            className="form-control "
            />
            <button onClick={filterRows} className="btn btn-primary btTabla mx-3">Filtrar por nombre</button>
            <button onClick={() => navigate("/matriculas/registrar")} className="btn btn-primary btTabla">Agregar Matricula</button>
        </div>
        <TablaMatriculas matriculas={filteredRows} onBorrar={borrar} onModificar={modificar} />
    </div>
  )
};