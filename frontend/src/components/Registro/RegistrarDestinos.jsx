import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { getDestinos, postDestinos } from "../../services/Destinos/destinosServices"
import "../Inicio/styles.css"
import { useForm } from "react-hook-form"

export const RegistrarDestinos = () => {
    const navigate = useNavigate()
    const { register, handleSubmit, formState: { errors } } = useForm()
    const [destinos, setDestinos] = useState([])

    useEffect(() => {
        const getData = async () => {
            const destino = await getDestinos()
            setDestinos(destino)
        }
        getData()
    }, [])
    const onSubmit = async (data) => {
        // capaz falta lo de idDestino
        try{
            await postDestinos(data)
            navigate("/destinos/consultar")
        }
        catch(error){
            console.log(error)
        }
    }
    return (
        <div className="container_app">
        <h2>
          <strong>Registro de Destinos</strong>
        </h2>
        <hr />
        <form onSubmit={handleSubmit(onSubmit)} className="formulario">
   
          <div className="mb-3">
            <label htmlFor="ciudad" className="form-label">
              Ciudad
            </label>
            <input
              type="text"
              className="form-control select"
              id="ciudad"
              {...register("ciudad", { 
                required: "Este campo es requerido", 
                pattern: {
                    value: /^[a-zA-Z]+(?: [a-zA-Z]+)*$/,
                    message: "Solo se aceptan letras y espacios"
                },
                validate:{
                  unique: (value) => {
                    if (destinos.find((destino) => destino.ciudad === value)){
                      return "El destino ya existe"
                    }
                }
                }
            })}
            />
            {errors.ciudad && <p>{errors.ciudad.message}</p>}
          </div>
          <div className="mb-3">
            <label htmlFor="pais" className="form-label">
              Pais
            </label>
            <input
              type="text"
              className="form-control select"
              id="pais"
              {...register("pais", { 
                required: "Este campo es requerido", 
                pattern: {
                    value: /^[a-zA-Z]+(?: [a-zA-Z]+)*$/,
                    message: "Solo se aceptan letras y espacios"
                }
            })}
            />
            {errors.pais && <p>{errors.pais.message}</p>}
          </div>
          <div className="mb-3">
            <label htmlFor="fechaIntroduccion" className="form-label">
              Fecha de Introduccion
            </label>
            <input
              type="date"
              className="form-control select"
              id="fechaIntroduccion"
              {...register("fechaIntroduccion", {
                required: true,
                pattern: {
                  value: /^\d{4}-\d{2}-\d{2}$/,
                  message: "Debe ser una fecha válida"
                },
                validate: {
                  fechaNoMayor: (value) => {
                    const today = new Date();
                    const inputDate = new Date(value);
                    return inputDate <= today || "La fecha no puede ser mayor a la actual";
                  }
                }
              })}
            />
            {errors.fechaIntroduccion && <p>{errors.fechaIntroduccion.message}</p>}
          </div>
          <div className="mb-3">
            <label htmlFor="cantidadMinima" className="form-label">
              Cantidad Minima Pasajeros
            </label>
            <input
              type="number"
              className="form-control select"
              id="cantidadMinima"
              placeholder="La cantidad debe estar entre 1 y 500"
              {...register("cantidadMinima", {
                required: "Este campo es requerido",
                min: {
                    value: 1,
                    message: "La cantidad minima no puede ser negativa ni 0",
                }
                ,
              max: {
                value:500,
                message: "La cantidad minima no puede ser mayor a 500",
              },
            })}
            />
            {errors.cantidadMinima && <p>{errors.cantidadMinima.message}</p>}
          </div>
          <button type="submit" className="btn btn-success">
            Crear Destino
          </button>
          <button type="button" className="btn btn-danger mx-3" onClick={() => navigate("/")}>Cancelar</button>
        </form>
      </div>
    )

}