const moment = require('moment');
const request = require('supertest');
const { Rental } = require('../../models/rental');
const { Staff } = require('../../models/staff');
const { Item } = require('../../models/item');
const { Category } = require('../../models/category');
const mongoose = require('mongoose');

let server;

describe('/api/returns', () => {
  let clientId;
  let itemId;
  let rental;
  let item;
  let category;
  let token;

  const exec = () => {
    return request(server)
      .post('/api/returns')
      .set('x-auth-token', token)
      .send({ clientId, itemId });
  };

  beforeEach(async () => {
    server = require('../../index');

    clientId = new mongoose.Types.ObjectId();
    itemId = new mongoose.Types.ObjectId();
    token = new Staff().generateAuthToken();

    // ساخت Category برای Item
    category = new Category({ name: 'Drama' });
    await category.save();

    // ساخت Item
    item = new Item({
      _id: itemId,
      name: 'Little Women',
      category: {
        _id: category._id,
        name: category.name
      },
      stockCount: 10,
      dailyRate: 2
    });
    await item.save();

    // ساخت Rental
    rental = new Rental({
      client: {
        _id: clientId,
        name: 'John Doe',
        phone: '12345'
      },
      item: {
        _id: itemId,
        name: 'Little Women',
        dailyRate: 2
      }
    });
    await rental.save();
  });

  afterEach(async () => {
    await Rental.deleteMany({});
    await Item.deleteMany({});
    await Category.deleteMany({});
    await new Promise(resolve => server.close(resolve));
  });

  it('should return 401 if staff is not logged in', async () => {
    token = '';
    const res = await exec();
    expect(res.status).toBe(401);
  });

  it('should set rentalFee if input is valid', async () => {
    rental.dateOut = moment().add(-7, 'days').toDate();
    await rental.save();

    await exec();

    const rentalInDb = await Rental.findById(rental._id);
    expect(rentalInDb.rentalFee).toBe(14);
  });

  it('should increase the item stock if input is valid', async () => {
    await exec();

    const itemInDb = await Item.findById(itemId);
    expect(itemInDb.stockCount).toBe(11);
  });

  it('should return the rental if input is valid', async () => {
    const res = await exec();

    expect(Object.keys(res.body)).toEqual(
      expect.arrayContaining(['dateOut','dateReturned','rentalFee','client','item'])
    );
  });
});
