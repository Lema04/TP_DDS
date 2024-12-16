import axios from 'axios';

const URL = "http://localhost:3001/aviones";


export async function getAviones() {
    const response = await axios.get(URL);
    return response.data;
}

export async function getAvion(id) {
    const response = await axios.get(`${URL}/${id}`);
    return response.data;
}

export async function getAvionesPorFiltro(filtro) {
    const params = {};

    if (filtro.mantenimiento !== "") {
        params.mant = filtro.mantenimiento;
    }
    if (filtro.cantidadPasajeros !== "") {
        params.cantPas = filtro.cantidadPasajeros;
    };
    if (filtro.fechaInauguracion !== "") {
        params.fecha = filtro.fechaInauguracion;
    };
    if (filtro.modelo !== "0") {
        params.modelo = filtro.modelo;
    };
    const response = await axios.get(URL, { params });
    return response.data;
}

export async function nuevoAvion(avion) {
    return await axios.post(URL, avion);
}

export async function modificarAvion(id, avion) {
    return await axios.put(`${URL}/${id}`, avion);
}

export async function borrarAvion(id) {
    return await axios.delete(`${URL}/${id}`);
}