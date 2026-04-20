const Contact = require('./models/Contact');
const sequelize = require('./config/database');
const User = require('./models/User');

async function test() {
  await sequelize.sync({ force: true });
  try {
    const contact = await Contact.create({ userId: 1, name: 'Test', phone: '123', email: 'test@example.com' });
    console.log('Success:', contact.toJSON());
  } catch (err) {
    console.error('Error:', err.message);
  }
}
test();
