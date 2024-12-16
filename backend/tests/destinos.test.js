import request from "supertest";
import app from "../app.js";

let newDestino = null;

describe("Destinos", () => {
  describe("POST /destinos", () => {
    it("should create a new destino", async () => {
      newDestino = {
        ciudad: "PruebaDestino",
        pais: "Argentina",
        fechaIntroduccion: "2024-12-10",
        cantidadMinima: 150,
      };
      const res = await request(app).post("/destinos").send(newDestino);
      newDestino = res.body;
      expect(res.status).toBe(201);
      expect(res.body).toHaveProperty("idDestino");
    });
  });

  describe("GET /destinos", () => {
    it("should return all destinos", async () => {
      const res = await request(app).get("/destinos");
      expect(res.status).toBe(200);
      expect(res.body.length).toBeGreaterThanOrEqual(5);
    });
  });

  describe("GET /destinos/:id", () => {
    it("should get a destino by id", async () => {
      const existingDestino = 2;
      const res = await request(app).get(`/destinos/${existingDestino}`);
      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty("idDestino", existingDestino);
    });

    it("should return 404 if destino does not exist", async () => {
      const nonExistingDestinoId = 9999;
      const res = await request(app).get(`/destinos/${nonExistingDestinoId}`);
      expect(res.status).toBe(404);
    });
  });

  describe("DELETE /destinos/:id", () => {
    it("should delete a specific destino", async () => {
      const existingDestinoId = newDestino.idDestino;
      console.log(newDestino);
      const res = await request(app).delete(`/destinos/${existingDestinoId}`);
      expect(res.status).toBe(204);
    });
  });

  describe("PUT /destinos/:id", () => {
    it("should update a specific destino", async () => {
      const existingDestinoId = newDestino.idDestino;
      const res = await request(app)
        .put(`/destinos/${existingDestinoId}`)
        .send({ ciudad: "Madrid" });
      expect(res.status).toBe(204);
    });
  });

  describe("GET /destinos/?query", () => {
    it("debería devolver los destinos filtrados por el query", async () => {
      // Un ejemplo de ID que quieres probar
      const query = "Madrid"; // El filtro que quieres aplicar
      const res = await request(app)
        .get(`/tarifas/?query=${query}`)
        expect(res.status).toBe(200);
    });
  });
});
