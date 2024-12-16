import request from 'supertest';
import app from '../app.js';

describe('Matriculas API', () => {
  it('GET /matriculas should return all plane models', async () => {
    const res = await request(app).get('/api/matriculas');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBeTruthy();
  });

  it('GET /matriculas/:id should return a plane model by ID', async () => {
    const res = await request(app).get('/api/matriculas/1');
    if (res.status === 200) {
      expect(res.body).toHaveProperty('idmatricula', 1);
    } else {
      expect(res.status).toBe(404);
    }
  });

  it('POST /matriculas should create a new plane model', async () => {
    const newModel = { idmatricula: 16, nombre: 'santiago', fechaexpiracion: '09/09/2001', rango: 'primer'};
    const res = await request(app).post('/api/matriculas').send(newModel);
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('idmatricula', 16);
  });

  it('PUT /matriculas/:id should update a plane model', async () => {
    const updatedModel = { nombre: 'santiago', fechaexpiracion: '09/09/2001', rango: 'primer' };
    const res = await request(app).put('/api/matriculas/16').send(updatedModel);
    expect(res.status).toBe(204);
  });

  it('DELETE /matriculas/:id should delete a plane model', async () => {
    const res = await request(app).delete('/api/matriculas/16');
    expect(res.status).toBe(204);
  });
});
