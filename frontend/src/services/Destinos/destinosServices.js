import axios from 'axios';
const URL = 'http://localhost:3001/destinos';

export const getDestinos = async () => {
    const response = await axios.get(URL);
    return response.data;
}

export const getDestinoxId = async (id) => {
    const response = await axios.get(`${URL}/${id}`);
    return response.data;
}

export const postDestinos = async (data) => {
    await axios.post(`${URL}`, JSON.stringify(data), {headers: {'Content-Type': 'application/json'}});
}

export const deleteDestinos = async (destino) => {
    await axios.delete(`${URL}/${destino}`);
}

export const updateDestino = async (id, data) => {
    await axios.put(`${URL}/${id}`, data);
}