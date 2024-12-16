import request from 'supertest';
import app from '../app.js';

let newAeropuerto = null;

describe("Aeropuertos Endpoints", () => {
  // Test para el endpoint GET /modelos
  describe("GET /aeropuertos", () => {
    it("should return all aeropuertos", async () => {
      const res = await request(app).get('/aeropuertos');
      expect(res.status).toBe(200);
      expect(res.body).toHaveLength(12);
    });
  });

  // Test para el endpoint GET /modelos/:id
  describe("GET /aeropuertos/:id", () => {
    it("should return a plane by ID", async () => {
      const res = await request(app).get('/aeropuertos/1');
      if (res.status === 200) {
        expect(res.body).toHaveProperty('idAeropuerto', 1);
      } else {
        expect(res.status).toBe(404);
      }
    });
  });

  // Test para el endpoint GET /modelos?query
  describe("GET /aeropuertos?query", () => {
    it("should return aeropuerto filtered by query", async () => {
      const query = { nombre: "Milingimbi Airport" };
      const res = await request(app).get('/aeropuertos').query(query);
      expect(res.status).toBe(200);
      expect(res.body.length).toBeGreaterThanOrEqual(1);
    });
  });

  // Test para el endpoint POST /modelos
  describe("POST /aeropuertos", () => {
    it("should create a new aeropuerto", async () => {
      newAeropuerto = {nombre: "texto prueba", fechaInauguracion: "2024-01-01", ciudad: "Mendoza" };
      const res = await request(app).post('/aeropuertos').send(newAeropuerto);
      newAeropuerto = res.body;
      expect(res.status).toBe(201);
      expect(res.body).toHaveProperty('idAeropuerto');
    });
  });

  // Test para el endpoint PUT /aeropuertos/:id
  describe("PUT /aeropuertos/:id", () => {
    it("should update a aeropuerto", async () => {
      const existingAeropuertoId = newAeropuerto.idAeropuerto;
      const updatedAeropuerto = { fechaInauguracion: "2025-01-01" };
      const res = await request(app).put(`/aeropuertos/${existingAeropuertoId}`).send(updatedAeropuerto);
      expect(res.status).toBe(204);
    });
  });

  // Test para el endpoint DELETE /aeropuertos/:id
  describe("DELETE /aeropuertos/:id", () => {
    it("should delete a aeropuerto", async () => {
      const existingAeropuertoId = newAeropuerto.idAeropuerto;
      const res = await request(app).delete(`/aeropuertos/${existingAeropuertoId}`);
      expect(res.status).toBe(204);
    });
  });
});
