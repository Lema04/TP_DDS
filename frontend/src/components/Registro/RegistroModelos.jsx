import { nuevoModeloAvion } from "../../services/Aviones y Modelos/modelosAvionService";
import { useNavigate } from "react-router-dom";
import FormularioModelos from "../Formularios/FormularioModelos";
import "../Inicio/styles.css";

const RegistrarModeloAvion = () => {
  const navigate = useNavigate();

  const onRegistrarModelo = async (data) => {
    try {
      await nuevoModeloAvion(data);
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
        <h2>Registrar un nuevo Modelo de avión</h2>
        <FormularioModelos modelo={null} onSubmit={onRegistrarModelo} onCancel={onCancelar} />
      </div>
    </>
  );
};

export default RegistrarModeloAvion;
