import request from 'supertest';
import app from '../app.js';

let newPlane = null;

describe("Aviones Endpoints", () => {
  // Test para el endpoint GET /aviones
  describe("GET /aviones", () => {
    it("should return all planes", async () => {
      const res = await request(app).get('/aviones');
      expect(res.status).toBe(200);
      expect(res.body.length).toBeGreaterThanOrEqual(1);
    });
  });

  // Test para el endpoint GET /aviones/:id
  describe("GET /aviones/:id", () => {
    it("should return a plane by ID", async () => {
      const res = await request(app).get('/aviones/1');
      if (res.status === 200) {
        expect(res.body).toHaveProperty('idAvion', 1);
      } else {
        expect(res.status).toBe(404);
      }
    });
  });

  // Test para el endpoint GET /aviones?query
  describe("GET /aviones?query", () => {
    it("should return planes filtered by query", async () => {
      const query = { idModelo: 1 };
      const res = await request(app).get('/aviones').query(query);
      expect(res.status).toBe(200);
      expect(res.body.length).toBeGreaterThanOrEqual(1);
    });
  });

  // Test para el endpoint POST /aviones
  describe("POST /aviones", () => {
    it("should create a new plane", async () => {
      newPlane = { idAvion: "REG-000", idModelo: 1, cantidadPasajeros: 500, fechaInauguracion: "2024-01-01", mantenimiento: "Prueba" };
      const res = await request(app).post('/aviones').send(newPlane);
      newPlane = res.body;
      expect(res.status).toBe(201);
      expect(res.body).toHaveProperty('idAvion');
    });
  });

  // Test para el endpoint PUT /aviones/:id
  describe("PUT /aviones/:id", () => {
    it("should update a plane", async () => {
      const existingPlaneId = newPlane.idAvion;
      const updatedPlane = { fechaInauguracion: "2022-01-01" };
      const res = await request(app).put(`/aviones/${existingPlaneId}`).send(updatedPlane);
      expect(res.status).toBe(204);
    });
  });

  // Test para el endpoint DELETE /aviones/:id
  describe("DELETE /aviones/:id", () => {
    it("should delete a plane", async () => {
      const existingPlaneId = newPlane.idAvion;
      const res = await request(app).delete(`/aviones/${existingPlaneId}`);
      expect(res.status).toBe(204);
    });
  });
});
