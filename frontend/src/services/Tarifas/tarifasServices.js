import axios from "axios";
const URL = 'http://localhost:3001/tarifas'
export const getTarifas = async () => {
    const resp = await axios.get(URL)
    return resp.data
}

export const getTarifaxId = async (id) => {
    const resp = await axios.get(`${URL}/${id}`)
    return resp.data
}

export const postTarifa = async (data) => {
    await axios.post(`${URL}`,JSON.stringify(data), {headers: {'Content-Type': 'application/json'}})
}

export const deleteTarifa = async (tarifa) => {
    await axios.delete(`${URL}/${tarifa}`)
}

export const updateTarifa = async (id, data) => {
    await axios.put(`${URL}/${id}`, data)
}