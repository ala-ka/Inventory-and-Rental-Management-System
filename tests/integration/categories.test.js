const request = require('supertest');
const { Category } = require('../../models/category');
const { Staff } = require('../../models/staff');
const mongoose = require('mongoose');

let server;

describe('/api/categories', () => {
  beforeAll(() => {
    server = require('../../index');
  });

  afterAll(async () => {
    await server.close();
    await mongoose.connection.close();
  });

  afterEach(async () => {
    await Category.deleteMany({});
  });

  describe('GET /', () => {
    it('should return all categories', async () => {
      await Category.collection.insertMany([
        { name: 'category1' },
        { name: 'category2' }
      ]);

      const res = await request(server).get('/api/categories');

      expect(res.status).toBe(200);
      expect(res.body.length).toBe(2);
    });
  });

  describe('POST /', () => {
    let token;
    let name;

    const exec = () => {
      return request(server)
        .post('/api/categories')
        .set('x-auth-token', token)
        .send({ name });
    };

    beforeEach(() => {
      token = new Staff().generateAuthToken();
      name = 'category1';
    });

    it('should return 401 if client is not logged in', async () => {
      token = '';
      const res = await exec();
      expect(res.status).toBe(401);
    });

    it('should save the category if it is valid', async () => {
      await exec();
      const category = await Category.findOne({ name: 'category1' });
      expect(category).not.toBeNull();
    });
  });
});
