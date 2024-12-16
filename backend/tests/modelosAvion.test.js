import request from 'supertest';
import app from '../app.js';

let newModel = null;

describe("Modelos Avion Endpoints", () => {
  // Test para el endpoint GET /modelos
  describe("GET /modelos", () => {
    it("should return all planes", async () => {
      const res = await request(app).get('/modelos');
      expect(res.status).toBe(200);
      expect(res.body.length).toBeGreaterThanOrEqual(1);
    });
  });

  // Test para el endpoint GET /modelos/:id
  describe("GET /modelos/:id", () => {
    it("should return a plane by ID", async () => {
      const res = await request(app).get('/modelos/1');
      if (res.status === 200) {
        expect(res.body).toHaveProperty('idModelo', 1);
      } else {
        expect(res.status).toBe(404);
      }
    });
  });

  // Test para el endpoint GET /modelos?query
  describe("GET /modelos?query", () => {
    it("should return planes filtered by query", async () => {
      const query = { idModelo: 1 };
      const res = await request(app).get('/modelos').query(query);
      expect(res.status).toBe(200);
      expect(res.body.length).toBeGreaterThanOrEqual(1);
    });
  });

  // Test para el endpoint POST /modelos
  describe("POST /modelos", () => {
    it("should create a new plane", async () => {
      newModel = { descripcion: "texto prueba", fechaLanzamiento: "2024-01-01" };
      const res = await request(app).post('/modelos').send(newModel);
      newModel = res.body;
      expect(res.status).toBe(201);
      expect(res.body).toHaveProperty('idModelo');
    });
  });

  // Test para el endpoint PUT /modelos/:id
  describe("PUT /modelos/:id", () => {
    it("should update a plane", async () => {
      const existingModeloId = newModel.idModelo;
      const updatedPlane = { descripcion: "texto prueba 2", fechaLanzamiento: "2024-03-01" };
      const res = await request(app).put(`/modelos/${existingModeloId}`).send(updatedPlane);
      expect(res.status).toBe(204);
    });
  });

  // Test para el endpoint DELETE /modelos/:id
  describe("DELETE /modelos/:id", () => {
    it("should delete a plane", async () => {
      const existingModeloId = newModel.idModelo;
      const res = await request(app).delete(`/modelos/${existingModeloId}`);
      expect(res.status).toBe(204);
    });
  });
});