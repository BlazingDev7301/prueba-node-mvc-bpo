const request = require('supertest');
const app = require('../app');
const { sequelize } = require('../config/database');
const Gestion = require('../models/gestion.model');

beforeAll(async () => {
  await sequelize.sync({ force: true });
});

afterAll(async () => {
  await sequelize.close();
});

describe('Gestiones API', () => {
  let createdId = null;

  test('POST /gestiones → crear gestión', async () => {
    const res = await request(app)
      .post('/api/v1/gestiones')
      .send({
        clienteDocumento: "123",
        clienteNombre: "Juan Perez",
        asesorId: "A1",
        tipificacion: "Contacto Efectivo"
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.id).toBeDefined();
    createdId = res.body.id;
  });

  test('GET /gestiones → listar gestiones', async () => {
    const res = await request(app).get('/api/v1/gestiones');

    expect(res.statusCode).toBe(200);
    expect(res.body.data.length).toBeGreaterThan(0);
  });

  test('GET /gestiones/:id → obtener una gestión', async () => {
    const res = await request(app).get(`/api/v1/gestiones/${createdId}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.id).toBe(createdId);
  });

  test('GET /gestiones?q=Juan → filtro por texto', async () => {
    const res = await request(app).get('/api/v1/gestiones?q=Juan');

    expect(res.statusCode).toBe(200);
    expect(res.body.data.length).toBeGreaterThan(0);
  });
});
