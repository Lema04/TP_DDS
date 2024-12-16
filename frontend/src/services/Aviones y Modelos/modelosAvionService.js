import axios from 'axios';

const URL = "http://localhost:3001/modelos";


export async function getModelosAvion() {
    const response = await axios.get(URL);
    return response.data;
}

export async function getModeloAvion(id) {
    const response = await axios.get(`${URL}/${id}`);
    return response.data;
}

export async function getModeloPorFiltro(filtro) {
    const params = {};

    if (filtro.descripcion !== "") {
        params.desc = filtro.descripcion;
    }
    if (filtro.fechaLanzamiento !== "") {
        params.fecha = filtro.fechaLanzamiento;
    };

    const response = await axios.get(URL, { params });
    return response.data;
}

export async function nuevoModeloAvion(modelo) {
    return await axios.post(URL, modelo);
}

export async function modificarModeloAvion(id, modelo) {
    return await axios.put(`${URL}/${id}`, modelo);
}

export async function borrarModeloAvion(id) {
    return await axios.delete(`${URL}/${id}`);
}