import axios from 'axios';
const URL = 'http://localhost:3001/api/pilotos';

export const getPilotos = async () => {
    const response = await axios.get(URL);
    return response.data;
}

export const getPilotosxId = async (id) => {
    const response = await axios.get(`${URL}/${id}`);
    return response.data;
}

export const postPilotos = async (data) => {
    await axios.post(`${URL}`, JSON.stringify(data), {headers: {'Content-Type': 'application/json'}});
}

export const deletePilotos = async (destino) => {
    await axios.delete(`${URL}/${destino}`);
}

export const updatePilotos = async (id, data) => {
    await axios.put(`${URL}/${id}`, data);
}