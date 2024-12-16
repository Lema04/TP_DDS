import axios from 'axios';
const URL = 'http://localhost:3001/api/matriculas';

export const getMatriculas = async () => {
    const response = await axios.get(URL);
    return response.data;
}

export const getMatriculasxId = async (id) => {
    const response = await axios.get(`${URL}/${id}`);
    return response.data;
}

export const postMatriculas = async (data) => {
    await axios.post(`${URL}`, JSON.stringify(data), {headers: {'Content-Type': 'application/json'}});
}

export const deleteMatriculas = async (matricula) => {
    await axios.delete(`${URL}/${matricula}`);
}

export const updateMatriculas = async (id, data) => {
    await axios.put(`${URL}/${id}`, data);
}