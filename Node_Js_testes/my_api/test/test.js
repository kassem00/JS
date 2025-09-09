import mongoose from '../mongoose';
import bcrypt from '../bcrypt';
import { User, Customer, Address, Product, Order, OrderDetail, Receipt, Cart, Session } from '../mongodb.js';
// Sample data for five customers
const usersData = [
  { email: 'user1@example.com', password: 'password1', role: 'customer' },
  { email: 'user2@example.com', password: 'password2', role: 'customer' },
  { email: 'user3@example.com', password: 'password3', role: 'customer' },
  { email: 'user4@example.com', password: 'password4', role: 'customer' },
  { email: 'user5@example.com', password: 'password5', role: 'customer' },
];

const customersData = [
  { username: 'john_doe', phoneNumber: '1234567890' },
  { username: 'jane_smith', phoneNumber: '0987654321' },
  { username: 'alice_jones', phoneNumber: '5555555555' },
  { username: 'bob_brown', phoneNumber: '4444444444' },
  { username: 'emma_wilson', phoneNumber: '3333333333' },
];

const addressesData = [
  { street: '123 Main St', city: 'New York', state: 'NY', postalCode: '10001', country: 'USA' },
  { street: '456 Oak Ave', city: 'Los Angeles', state: 'CA', postalCode: '90001', country: 'USA' },
  { street: '789 Pine Rd', city: 'Chicago', state: 'IL', postalCode: '60601', country: 'USA' },
  { street: '101 Maple Dr', city: 'Houston', state: 'TX', postalCode: '77001', country: 'USA' },
  { street: '202 Birch Ln', city: 'Miami', state: 'FL', postalCode: '33101', country: 'USA' },
];

const productsData = [
  { productName: 'Laptop', price: '999.99', stockQuantity: 10 },
  { productName: 'Phone', price: '499.99', stockQuantity: 20 },
];

async function seedDatabase() {
  try {
    // Clear existing data
    await Promise.all([
      User.deleteMany({}),
      Customer.deleteMany({}),
      Address.deleteMany({}),
      Product.deleteMany({}),
      Order.deleteMany({}),
      OrderDetail.deleteMany({}),
      Receipt.deleteMany({}),
      Cart.deleteMany({}),
      Session.deleteMany({}),
    ]);

    // Create users with hashed passwords
    const users = await Promise.all(usersData.map(async (user) => {
      const passwordHash = await bcrypt.hash(user.password, 10);
      return await User.create({ ...user, passwordHash });
    }));

    // Create customers
    const customers = await Promise.all(customersData.map(async (customer, index) => {
      return await Customer.create({ ...customer, userId: users[index]._id });
    }));

    // Create addresses
    const addresses = await Promise.all(addressesData.map(async (address, index) => {
      return await Address.create({ ...address, customerId: customers[index]._id });
    }));

    // Create products
    const products = await Product.create(productsData);

    // Create orders, order details, receipts, carts, and sessions for each customer
    for (let i = 0; i < 5; i++) {
      // Create order
      const order = await Order.create({
        customerId: customers[i]._id,
        addressId: addresses[i]._id,
        totalAmount: '1499.98',
        status: 'pending',
      });

      // Create order details
      await OrderDetail.create([
        {
          orderId: order._id,
          productId: products[0]._id,
          quantity: 1,
          unitPrice: '999.99',
        },
        {
          orderId: order._id,
          productId: products[1]._id,
          quantity: 1,
          unitPrice: '499.99',
        },
      ]);

      // Create receipt
      await Receipt.create({
        orderId: order._id,
        paymentMethod: 'credit_card',
        transactionId: `TX${i + 1}`,
        paymentStatus: 'paid',
      });

      // Create cart
      await Cart.create({
        customerId: customers[i]._id,
        items: [
          { productId: products[0]._id, quantity: 2 },
          { productId: products[1]._id, quantity: 1 },
        ],
      });

      // Create session
      await Session.create({
        userId: users[i]._id,
        sessionToken: `token_${i + 1}`,
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // 1 day expiry
      });
    }

    console.log('Database seeded successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    mongoose.connection.close();
  }
}

seedDatabase();