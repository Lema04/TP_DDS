import request from 'supertest';
import app from '../app.js';

let newEmpleado = null;

describe("Empleados Endpoints", () => {
  // Test para el endpoint GET /aviones
  describe("GET /empleados", () => {
    it("should return all empleados", async () => {
      const res = await request(app).get('/empleados');
      expect(res.status).toBe(200);
      expect(res.body.length).toBeGreaterThanOrEqual(10);
    });
  });

  // Test para el endpoint GET /empleados/:id
  describe("GET /empleados/:id", () => {
    it("should return a empleado by ID", async () => {
      const res = await request(app).get('/empleados/1');
      if (res.status === 200) {
        expect(res.body).toHaveProperty('idEmpleado', 1);
      } else {
        expect(res.status).toBe(404);
      }
    });
  });

  // Test para el endpoint GET /empleado?query
  describe("GET /empleados?query", () => {
    it("should return empleado filtered by query", async () => {
      const query = { nombre: 'Marcel' };
      const res = await request(app).get('/empleados').query(query);
      expect(res.status).toBe(200);
      expect(res.body.length).toBeGreaterThanOrEqual(1);
    });
  });

  // Test para el endpoint POST /aviones
  describe("POST /empleados", () => {
    it("should create a new empleado", async () => {
      newEmpleado = {nombre: "Pedro", fechaNacimiento: "2024-01-01", idAeropuerto: 8 };
      const res = await request(app).post('/empleados').send(newEmpleado);
      newEmpleado = res.body;
      expect(res.status).toBe(201);
      expect(res.body).toHaveProperty('idEmpleado');
    });
  });

  // Test para el endpoint PUT /empleados/:id
  describe("PUT /empleados/:id", () => {
    it("should update a empleado", async () => {
      const existingEmpleadoId = newEmpleado.idEmpleado;
      const updatedEmpleado = { fechaNacimiento: "2025-01-01" };
      const res = await request(app).put(`/empleados/${existingEmpleadoId}`).send(updatedEmpleado);
      expect(res.status).toBe(204);
    });
  });

  // Test para el endpoint DELETE /empleados/:id
  describe("DELETE /empleados/:id", () => {
    it("should delete a empleado", async () => {
      const existingEmpleadoId = newEmpleado.idEmpleado;
      const res = await request(app).delete(`/empleados/${existingEmpleadoId}`);
      expect(res.status).toBe(204);
    });
  });
});

