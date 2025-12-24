const request = require('supertest');
const { Staff } = require('../../models/staff');
const { Category } = require('../../models/category');

let server;

describe('auth middleware', () => {
  beforeEach(() => {
    server = require('../../index');
  });

  afterEach(async () => {
    await Category.deleteMany({});
    await new Promise(resolve => server.close(resolve));
  });

  let token;

  const exec = () => {
    return request(server)
      .post('/api/categories')
      .set('x-auth-token', token)
      .send({ name: 'category1' });
  };

  beforeEach(() => {
    token = new Staff().generateAuthToken();
  });

  it('should return 401 if no token is provided', async () => {
    token = '';
    const res = await exec();
    expect(res.status).toBe(401);
  });

  it('should return 400 if token is invalid', async () => {
    token = 'a';
    const res = await exec();
    expect(res.status).toBe(400);
  });

  it('should return 200 if token is valid', async () => {
    const res = await exec();
    expect(res.status).toBe(200);
  });
});
