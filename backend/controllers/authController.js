const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Cart = require('../models/Cart');
const Wishlist = require('../models/Wishlist');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'shopzy_jwt_secret_key_123', {
    expiresIn: '30d',
  });
};

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      res.status(400);
      throw new Error('Please fill in all fields');
    }

    const userExists = await User.findOne({ email });

    if (userExists) {
      res.status(400);
      throw new Error('User already exists');
    }

    // Create user
    const user = await User.create({
      name,
      email,
      password,
      role: email.toLowerCase() === 'admin@shopzy.com' ? 'admin' : 'user'
    });

    if (user) {
      // Create empty Cart and Wishlist for this user
      await Cart.create({ user: user._id, items: [] });
      await Wishlist.create({ user: user._id, products: [] });

      res.status(201).json({
        success: true,
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
      });
    } else {
      res.status(400);
      throw new Error('Invalid user data');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400);
      throw new Error('Please provide email and password');
    }

    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
      // Ensure Cart and Wishlist exist (in case of legacy/seeded users)
      let cart = await Cart.findOne({ user: user._id });
      if (!cart) await Cart.create({ user: user._id, items: [] });

      let wishlist = await Wishlist.findOne({ user: user._id });
      if (!wishlist) await Wishlist.create({ user: user._id, products: [] });

      res.json({
        success: true,
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        addresses: user.addresses || [],
        token: generateToken(user._id),
      });
    } else {
      res.status(401);
      throw new Error('Invalid email or password');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Get user profile
// @route   GET /api/auth/profile
// @access  Private
const getUserProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);

    if (user) {
      res.json({
        success: true,
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        addresses: user.addresses || [],
      });
    } else {
      res.status(404);
      throw new Error('User not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Add or Update Address
// @route   POST /api/auth/address
// @access  Private
const saveAddress = async (req, res, next) => {
  try {
    const { street, city, state, zip, country, isDefault } = req.body;

    if (!street || !city || !state || !zip || !country) {
      res.status(400);
      throw new Error('Please fill all address fields');
    }

    const user = await User.findById(req.user._id);

    if (user) {
      if (isDefault) {
        user.addresses.forEach(addr => addr.isDefault = false);
      }

      user.addresses.push({ street, city, state, zip, country, isDefault: isDefault || false });
      await user.save();

      res.status(201).json({
        success: true,
        message: 'Address added successfully',
        addresses: user.addresses
      });
    } else {
      res.status(404);
      throw new Error('User not found');
    }
  } catch (error) {
    next(error);
  }
};

module.exports = {
  registerUser,
  loginUser,
  getUserProfile,
  saveAddress
};
