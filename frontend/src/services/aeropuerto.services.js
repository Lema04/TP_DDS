import axios from 'axios';

const URL = "http://localhost:3001/aeropuertos";


export async function getAeropuerto() {
    const response = await axios.get(URL);
    return response.data;
}

export async function getAeropuertoPorId(id) {
    const response = await axios.get(`${URL}/${id}`);
    return response.data;
}

export async function getAeropuertoPorFiltro(filtro) {
    const params = {};

    if (filtro.nombre !== "") {
        params.nom = filtro.nombre;
    };
    
    const response = await axios.get(URL, { params });
    return response.data;
}

export async function nuevoAeropuerto(aeropuerto) {
    return await axios.post(URL, aeropuerto);
}

export async function modificarAeropuerto(id, aeropuerto) {
    return await axios.put(`${URL}/${id}`, aeropuerto);
}

export async function borrarAeropuerto(id) {
    return await axios.delete(`${URL}/${id}`);
}