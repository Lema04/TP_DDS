import { useState, useEffect } from "react";
import { getAvion, nuevoAvion } from "../../services/Aviones y Modelos/avionesService.js";
import { getModelosAvion } from "../../services/Aviones y Modelos/modelosAvionService.js";
import { useNavigate } from "react-router-dom";
import FormularioAvion from "../Formularios/FormularioAvion.jsx";
import "../Inicio/styles.css";

const RegistrarAvion = () => {
  const [modelos, setModelos] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const getData = async () => {
      const modelos = await getModelosAvion();
      setModelos(modelos);
    };
    getData();
  }, []);

  const verificarMatricula = async (matricula) => {
    try {
      const response = await getAvion(matricula);
      if (response) {
        return { exists: true };
      } else {
        return { exists: false };
      }
    } catch (error) {
      return { exists: false };
    }
  };

  const onRegistrarAvion = async (data) => {
    try {
      const newPlane = data
      if (newPlane.mantenimiento === "") {
        newPlane.mantenimiento = "Sin mantenimiento registrado";
      }
      await nuevoAvion(newPlane);
      navigate("/aviones");
    } catch (err) {
      console.error("Error al registrar el avion: ", err);
    }
  };

  const onCancelar = () => {
    navigate("/aviones");
  };

  return (
    <>
      <div className="container_app">
        <h2>Registrar un nuevo Avion</h2>
        <FormularioAvion avion={null} modelos={modelos} onSubmit={onRegistrarAvion} onCancel={onCancelar} verificarMatricula={verificarMatricula}/>
      </div>
    </>
  );
};

export default RegistrarAvion;
