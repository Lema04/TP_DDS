import axios from 'axios';

const URL = "http://localhost:3001/empleados";


export async function getEmpleado() {
    const response = await axios.get(URL);
    return response.data;
}

export async function getEmpleadoPorId(id) {
    const response = await axios.get(`${URL}/${id}`);
    return response.data;
}

export async function getEmpleadoPorFiltro(filtro) {
    const params = {};
    if (filtro.nombre !== "") {
        params.nom = filtro.nombre;
    };

    const response = await axios.get(URL, { params });
    return response.data;
}

export async function nuevoEmpleado(empleado) {
    return await axios.post(URL, empleado);
}

export async function modificarEmpleado(id, empleado) {
    return await axios.put(`${URL}/${id}`, empleado);
}

export async function borrarEmpleado(id) {
    return await axios.delete(`${URL}/${id}`);
}