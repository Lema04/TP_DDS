import { useEffect, useState } from "react";
import { useNavigate, useLocation, useSearchParams } from "react-router-dom";
import {
  getAvion,
  modificarAvion,
} from "../../../services/Aviones y Modelos/avionesService.js";
import { getModelosAvion } from "../../../services/Aviones y Modelos/modelosAvionService.js";
import FormularioAvion from "../../Formularios/FormularioAvion.jsx";
import "../../Inicio/styles.css";

const ModificarAvion = () => {
  const [modelos, setModelos] = useState([]);
  const [avion, setAvion] = useState(null);
  const navigate = useNavigate();
  const {} = useSearchParams();
  const { state } = useLocation();

  useEffect(() => {
    const getData = async () => {
      const avion = await getAvion(state.idAvion);
      setAvion(avion);

      const modelos = await getModelosAvion();
      setModelos(modelos);
    };
    getData();
  }, [state.idAvion]);

  const onRegistrarAvion = async (data) => {
    try {
      if (data.mantenimiento === "") {
        data.mantenimiento = "Sin mantenimiento registrado";
      }
      await modificarAvion(state.idAvion, data);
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
        <h2>Modificar Avion</h2>
        <FormularioAvion avion={avion} modelos={modelos} onSubmit={onRegistrarAvion} onCancel={onCancelar}/>
      </div>
    </>
  );
};

export default ModificarAvion;
