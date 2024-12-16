import { useEffect, useState } from "react";
import { useNavigate, useLocation, useSearchParams } from "react-router-dom";
import {
  getModeloAvion,
  modificarModeloAvion,
} from "../../services/Aviones y Modelos/modelosAvionService";
import FormularioModelos from "../Formularios/FormularioModelos";
import "../Inicio/styles.css";

const ModificarModelo = () => {
  const [modelos, setModelos] = useState([]);
  const navigate = useNavigate();
  const {} = useSearchParams();
  const { state } = useLocation();

  useEffect(() => {
    const getData = async () => {
      const modelo = await getModeloAvion(state.idModelo);
      setModelos(modelo);
    };
    getData();
  }, [state.idModelo]);

  const onRegistrarModelo = async (data) => {
    try {
      await modificarModeloAvion(state.idModelo, data);
      navigate("/modelos");
    } catch (err) {
      console.error("Error al registrar el modelo: ", err);
    }
  };

  const onCancelar = () => {
    navigate("/modelos");
  };

  return (
    <>
      <div className="container_app">
        <h2>Modificar Modelo de Avion</h2>
        <FormularioModelos modelo={modelos} onSubmit={onRegistrarModelo} onCancel={onCancelar} />
      </div>
    </>
  );
};

export default ModificarModelo;
