import request from 'supertest';
import app from '../app.js';

describe('Pilotos API', () => {
  it('GET /pilotos should return all planes', async () => {
    const res = await request(app).get('/api/pilotos');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBeTruthy();
  });

  it('GET /pilotos/:id should return a plane by ID', async () => {
    const res = await request(app).get('/api/pilotos/15');
    if (res.status === 200) {
      expect(res.body).toHaveProperty('idpiloto', 15);
    } else {
      expect(res.status).toBe(404);
    }
  });

  it('POST /pilotos should create a new plane', async () => {
    const newPlane = { idpiloto:1, nombre : 'santiago',apellido: 'varas', fechanacimiento: '09/09/2001', idmatricula: 3};
    const res = await request(app).post('/api/pilotos').send(newPlane);
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('idpiloto', 1);
  });

  it('PUT /pilotos/:id should update a plane', async () => {
    const updatedPlane = { nombre : 'santiago',apellido: 'varas', fechanacimiento: '09/09/2001', idmatricula: 3 };
    const res = await request(app).put('/api/pilotos/1').send(updatedPlane);
    expect(res.status).toBe(204);
  });

  it('DELETE /pilotos/:id should delete a plane', async () => {
    const res = await request(app).delete('/api/pilotos/1');
    expect(res.status).toBe(204);
  });
});
