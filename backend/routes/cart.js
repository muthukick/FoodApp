const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');

// @route   GET /api/cart/:userId
router.get('/:userId', async (req, res) => {
  try {
    const cart = await Cart.findOne({ 
      userId: req.params.userId, 
      status: 'active' 
    });
    
    if (!cart) {
      return res.json({
        success: true,
        data: {
          userId: req.params.userId,
          items: [],
          totalAmount: 0,
          totalItems: 0
        }
      });
    }

    res.json({
      success: true,
      data: cart
    });
  } catch (error) {
    console.error('Error fetching cart:', error);
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
});

// @route   POST /api/cart/:userId
router.post('/:userId', async (req, res) => {
  try {
    const { items } = req.body;
    const userId = req.params.userId;

    // Find existing cart or create new one
    let cart = await Cart.findOne({ userId, status: 'active' });
    
    if (cart) {
      // Update existing cart
      cart.items = items;
    } else {
      // Create new cart
      cart = new Cart({
        userId,
        items
      });
    }

    const savedCart = await cart.save();
    
    res.json({
      success: true,
      data: savedCart
    });
  } catch (error) {
    console.error('Error saving cart:', error);
    res.status(400).json({
      success: false,
      message: 'Invalid cart data',
      error: error.message
    });
  }
});

// @route   POST /api/cart/:userId/add-item
router.post('/:userId/add-item', async (req, res) => {
  try {
    const { productId, name, price, quantity, image } = req.body;
    const userId = req.params.userId;

    let cart = await Cart.findOne({ userId, status: 'active' });
    
    if (!cart) {
      cart = new Cart({ userId, items: [] });
    }

    // Check if item already exists in cart
    const existingItemIndex = cart.items.findIndex(
      item => item.productId.toString() === productId
    );

    if (existingItemIndex > -1) {
      // Update quantity if item exists
      cart.items[existingItemIndex].quantity += quantity;
    } else {
      // Add new item to cart
      cart.items.push({
        productId,
        name,
        price,
        quantity,
        image
      });
    }

    const savedCart = await cart.save();
    
    res.json({
      success: true,
      data: savedCart
    });
  } catch (error) {
    console.error('Error adding item to cart:', error);
    res.status(400).json({
      success: false,
      message: 'Failed to add item to cart',
      error: error.message
    });
  }
});

// @route   PUT /api/cart/:userId/update-item/:itemId
router.put('/:userId/update-item/:itemId', async (req, res) => {
  try {
    const { quantity } = req.body;
    const userId = req.params.userId;
    const itemId = req.params.itemId;

    const cart = await Cart.findOne({ userId, status: 'active' });
    
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found'
      });
    }

    const item = cart.items.id(itemId);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found in cart'
      });
    }

    if (quantity <= 0) {
      cart.items.pull(itemId);
    } else {
      item.quantity = quantity;
    }

    const savedCart = await cart.save();
    
    res.json({
      success: true,
      data: savedCart
    });
  } catch (error) {
    console.error('Error updating cart item:', error);
    res.status(400).json({
      success: false,
      message: 'Failed to update cart item',
      error: error.message
    });
  }
});

// @route   DELETE /api/cart/:userId/remove-item/:itemId
router.delete('/:userId/remove-item/:itemId', async (req, res) => {
  try {
    const userId = req.params.userId;
    const itemId = req.params.itemId;

    const cart = await Cart.findOne({ userId, status: 'active' });
    
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found'
      });
    }

    cart.items.pull(itemId);
    const savedCart = await cart.save();
    
    res.json({
      success: true,
      data: savedCart
    });
  } catch (error) {
    console.error('Error removing cart item:', error);
    res.status(400).json({
      success: false,
      message: 'Failed to remove cart item',
      error: error.message
    });
  }
});

// @route   DELETE /api/cart/:userId/clear
router.delete('/:userId/clear', async (req, res) => {
  try {
    const userId = req.params.userId;

    const cart = await Cart.findOne({ userId, status: 'active' });
    
    if (!cart) {
      return res.json({
        success: true,
        message: 'Cart is already empty'
      });
    }

    cart.items = [];
    const savedCart = await cart.save();
    
    res.json({
      success: true,
      data: savedCart
    });
  } catch (error) {
    console.error('Error clearing cart:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to clear cart',
      error: error.message
    });
  }
});

module.exports = router;