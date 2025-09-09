

// const mongoose = require('mongoose');

// // Connect to MongoDB
// mongoose.connect('mongodb://localhost:27017/my_api_back', {
//   useNewUrlParser: true,
//   useUnifiedTopology: true,
// });

// // Define a User schema

// // Define the Customer schema
// const customerSchema = new mongoose.Schema({
//   username: { type: String, required: true, unique: true },
//   email: { type: String, required: true, unique: true },
//   phoneNumber: { type: String },
//   createdAt: { type: Date, default: Date.now },
// }, { timestamps: true });


// // Define the Product schema
// const productSchema = new mongoose.Schema({
//   productName: { type: String, required: true },
//   price: { type: mongoose.Decimal128, required: true },
//   stockQuantity: { type: Number, required: true },
// }, { timestamps: true });


// // Define the Order schema
// const orderSchema = new mongoose.Schema({
//   customer: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true },
//   orderDate: { type: Date, default: Date.now },
//   totalAmount: { type: mongoose.Decimal128, required: true },
// }, { timestamps: true });


// // Define the OrderDetail schema
// const orderDetailSchema = new mongoose.Schema({
//   order: { type: mongoose.Schema.Types.ObjectId, ref: 'Order', required: true },
//   product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
//   quantity: { type: Number, required: true },
//   unitPrice: { type: mongoose.Decimal128, required: true },
// }, { timestamps: true });



// const receiptSchema = new mongoose.Schema({
//   userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
//   orderDetails: [
//     {
//       productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
//       quantity: { type: Number, required: true },
//       unitPrice: { type: Number, required: true },
//     }
//   ],
//   totalAmount: { type: Number, required: true },
//   orderDate: { type: Date, default: Date.now },
//   paymentStatus: { type: String, enum: ['pending', 'paid', 'failed'], default: 'pending' },
// });

// // Cart Schema
// const cartSchema = new mongoose.Schema({
//   userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
//   items: [
//     {
//       productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
//       quantity: { type: Number, default: 1 },
//     }
//   ],
//   updatedAt: { type: Date, default: Date.now },
// });



// const Customer = mongoose.model('Customer', customerSchema);
// const Product = mongoose.model('Product', productSchema);
// const Order = mongoose.model('Order', orderSchema);
// const OrderDetail = mongoose.model('OrderDetail', orderDetailSchema);
// const Receipt = mongoose.model('Receipt', receiptSchema);
// const Cart = mongoose.model('Cart', cartSchema);


// module.exports = { Receipt, Cart, OrderDetail, Order, Product, Customer };
// // // Example: Create a new user
// // async function createUser() {
// //   const newUser = new User({ username: 'johndoe', email: 'john@example.com' });
// //   await newUser.save();
// //   console.log('User saved:', newUser);
// // }

// // createUser().catch(console.error);



const mongoose = require('mongoose');

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/my_api_back', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Define the User schema
const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ['customer', 'admin', 'vendor'], default: 'customer' },
  lastLogin: { type: Date },
  sessionToken: { type: String },
}, { timestamps: true });

// Define the Customer schema
const customerSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  username: { type: String, required: true, unique: true },
  phoneNumber: { type: String },
}, { timestamps: true });

// Define the Address schema
const addressSchema = new mongoose.Schema({
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true },
  street: { type: String, required: true },
  city: { type: String, required: true },
  state: { type: String },
  postalCode: { type: String, required: true },
  country: { type: String, required: true },
}, { timestamps: true });

// Define the Product schema
const productSchema = new mongoose.Schema({
  productName: { type: String, required: true },
  price: { type: mongoose.Decimal128, required: true },
  stockQuantity: { type: Number, required: true },
}, { timestamps: true });

// Define the Order schema
const orderSchema = new mongoose.Schema({
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true },
  addressId: { type: mongoose.Schema.Types.ObjectId, ref: 'Address', required: true },
  orderDate: { type: Date, default: Date.now },
  totalAmount: { type: mongoose.Decimal128, required: true },
  status: { type: String, enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'], default: 'pending' },
}, { timestamps: true });

// Define the OrderDetail schema
const orderDetailSchema = new mongoose.Schema({
  orderId: { type: mongoose.Schema.Types.ObjectId, ref: 'Order', required: true },
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  quantity: { type: Number, required: true },
  unitPrice: { type: mongoose.Decimal128, required: true },
}, { timestamps: true });

// Define the Receipt schema
const receiptSchema = new mongoose.Schema({
  orderId: { type: mongoose.Schema.Types.ObjectId, ref: 'Order', required: true },
  paymentMethod: { type: String, required: true }, // e.g., 'credit_card', 'paypal'
  transactionId: { type: String },
  paymentStatus: { type: String, enum: ['pending', 'paid', 'failed', 'refunded'], default: 'pending' },
  paymentDate: { type: Date, default: Date.now },
}, { timestamps: true });

// Define the Cart schema
const cartSchema = new mongoose.Schema({
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true, unique: true },
  items: [
    {
      productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
      quantity: { type: Number, default: 1 },
    },
  ],
  updatedAt: { type: Date, default: Date.now },
}, { timestamps: true });

// Define the Session schema
const sessionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  sessionToken: { type: String, required: true },
  expiresAt: { type: Date, required: true },
}, { timestamps: true });

// Create Mongoose models
const User = mongoose.model('User', userSchema);
const Customer = mongoose.model('Customer', customerSchema);
const Address = mongoose.model('Address', addressSchema);
const Product = mongoose.model('Product', productSchema);
const Order = mongoose.model('Order', orderSchema);
const OrderDetail = mongoose.model('OrderDetail', orderDetailSchema);
const Receipt = mongoose.model('Receipt', receiptSchema);
const Cart = mongoose.model('Cart', cartSchema);
const Session = mongoose.model('Session', sessionSchema);

// Export models
module.exports = { User, Customer, Address, Product, Order, OrderDetail, Receipt, Cart, Session };

// Example: Create a new user and customer
// async function createUserAndCustomer() {
//   const newUser = new User({ 
//     email: 'john@example.com', 
//     passwordHash: 'hashed_password', 
//     role: 'customer' 
//   });
//   await newUser.save();
//   
//   const newCustomer = new Customer({ 
//     userId: newUser._id, 
//     username: 'johndoe', 
//     phoneNumber: '1234567890' 
//   });
//   await newCustomer.save();
//   console.log('User and Customer saved:', newUser, newCustomer);
// }

// createUserAndCustomer().catch(console.error);