const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Customer = require('../models/Customer');
const { isAuthenticated } = require('../middleware/auth');

// Create a new order
router.post('/', isAuthenticated, async (req, res) => {
  try {
    const { customer, amount, items, status, orderDate } = req.body;
    if (!customer || !amount || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'Customer, amount, and items are required' });
    }
    // Check customer exists
    const customerObj = await Customer.findById(customer);
    if (!customerObj) {
      return res.status(404).json({ message: 'Customer not found' });
    }
    const order = new Order({ customer, amount, items, status, orderDate });
    const savedOrder = await order.save();
    res.status(201).json(savedOrder);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// List all orders
router.get('/', isAuthenticated, async (req, res) => {
  try {
    const orders = await Order.find({}).populate('customer');
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get order by ID
router.get('/:id', isAuthenticated, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('customer');
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router; 