const Product = require('../models/Product');

// @desc    Get all products with searching, filtering, and sorting
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res, next) => {
  try {
    const { search, category, minPrice, maxPrice, rating, sort } = req.query;

    let query = {};

    // Searching by keyword
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    // Filter by Category
    if (category && category !== 'All') {
      query.category = category;
    }

    // Filter by Price range
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    // Filter by Rating
    if (rating) {
      query['rating.rate'] = { $gte: Number(rating) };
    }

    // Build the query and sorting
    let apiQuery = Product.find(query);

    if (sort) {
      switch (sort) {
        case 'priceAsc':
          apiQuery = apiQuery.sort({ price: 1 });
          break;
        case 'priceDesc':
          apiQuery = apiQuery.sort({ price: -1 });
          break;
        case 'topRated':
          apiQuery = apiQuery.sort({ 'rating.rate': -1 });
          break;
        case 'newest':
          apiQuery = apiQuery.sort({ createdAt: -1 });
          break;
        default:
          apiQuery = apiQuery.sort({ createdAt: -1 });
      }
    } else {
      apiQuery = apiQuery.sort({ createdAt: -1 }); // Default is newest first
    }

    const products = await apiQuery;

    // Get unique categories for convenience
    const categories = await Product.distinct('category');

    res.json({
      success: true,
      count: products.length,
      categories: ['All', ...categories],
      products
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get product by ID
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      res.json({ success: true, product });
    } else {
      res.status(404);
      throw new Error('Product not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Admin
const createProduct = async (req, res, next) => {
  try {
    const { name, price, description, image, category, stock } = req.body;

    if (!name || !price || !description || !image || !category || stock === undefined) {
      res.status(400);
      throw new Error('Please fill in all fields');
    }

    const product = await Product.create({
      name,
      price,
      description,
      image,
      category,
      stock,
      rating: { rate: 4.5, count: 1 } // Seed standard rating for new products
    });

    res.status(201).json({ success: true, product });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Admin
const updateProduct = async (req, res, next) => {
  try {
    const { name, price, description, image, category, stock } = req.body;

    const product = await Product.findById(req.params.id);

    if (product) {
      product.name = name || product.name;
      product.price = price !== undefined ? price : product.price;
      product.description = description || product.description;
      product.image = image || product.image;
      product.category = category || product.category;
      product.stock = stock !== undefined ? stock : product.stock;

      const updatedProduct = await product.save();
      res.json({ success: true, product: updatedProduct });
    } else {
      res.status(404);
      throw new Error('Product not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      await product.deleteOne();
      res.json({ success: true, message: 'Product removed successfully' });
    } else {
      res.status(404);
      throw new Error('Product not found');
    }
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
};
