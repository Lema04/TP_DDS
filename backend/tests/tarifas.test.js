import request from "supertest";
import app from "../app.js";

let newTarifa = null;

describe("Tarifas", () => {
  // describe("POST /tarifas", () => {
  //   it("should create a new tarifa", async () => {
  //     newTarifa = {
  //       idTarifa:1,
  //       clase: "Nuevo Tarifa",
  //       origen: "Madrid",
  //       idDestino: 1,
  //       precio: 100,
  //       fechaFinTarifa: "2022-12-31",
  //      };
  //     const res = await request(app).post("/tarifas").send(newTarifa);
  //     newTarifa = res.body;
  //     expect(res.status).toBe(201);
  //     expect(res.body).toHaveProperty("idDestino");
  //   });
  // });

  describe("POST /Tarifas", () => {
    it("should create a new Tarifas", async () => {
      newTarifa = {
        clase: "texto prueba",
        origen: "Madrid",
        idDestino: 2,
        precio: 100,
        fechaFinTarifa: "2022-12-31",
      };
      const res = await request(app).post("/tarifas").send(newTarifa);
      newTarifa = res.body;
      expect(res.status).toBe(201);
      expect(res.body).toHaveProperty("idDestino");
    });
  });

  describe("GET /tarifas/:id", () => {
    it("should get a tarifa by id", async () => {
      const existingTarifa = 2;
      const res = await request(app).get(`/tarifas/${existingTarifa}`);
      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty("idTarifa", existingTarifa);
    });

    it("should return 404 if tarifa does not exist", async () => {
      const nonExistingTarifaId = 9999;
      const res = await request(app).get(`/tarifas/${nonExistingTarifaId}`);
      expect(res.status).toBe(404);
    });
  });


  describe("GET /tarifas", () => {
    it("should return all tarifas", async () => {
      const res = await request(app).get("/tarifas");
      expect(res.status).toBe(200);
      expect(res.body.length).toBeGreaterThanOrEqual(6);
    });
  });

  describe("PUT /tarifas/:id", () => {
    it("should update a specific tarifa", async () => {
      const existingTarifaId = newTarifa.idTarifa;
      const res = await request(app)
        .put(`/destinos/${existingTarifaId}`)
        .send({ clase: "Business" });
      expect(res.status).toBe(204);
    });
  });

  describe("GET /tarifas/?query", () => {
    it("debería devolver las tarifas filtradas por el query", async () => {
      // Un ejemplo de ID que quieres probar
      const query = "Turista"; // El filtro que quieres aplicar

      const res = await request(app)
        .get(`/tarifas/?query=${query}`)
        expect(res.status).toBe(200);
    });
  });
  describe("DELETE /tarifas/:id", () => {
    it("should delete a specific tarifa", async () => {
      const existingTarifaId = newTarifa.idTarifa;
      console.log(newTarifa);
      const res = await request(app).delete(`/tarifas/${existingTarifaId}`);
      expect(res.status).toBe(204);
    });
  });
});
