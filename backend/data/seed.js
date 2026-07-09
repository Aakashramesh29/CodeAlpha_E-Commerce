const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Product = require('../models/Product');
const Cart = require('../models/Cart');
const Wishlist = require('../models/Wishlist');
const Order = require('../models/Order');

dotenv.config();

const sampleProducts = [
  {
    name: 'Wireless Headphones (Pro ANC)',
    description: 'Immerse yourself in pure acoustic details. Experience class-leading active noise cancellation, deep natural acoustics, and plush premium memory-foam leather cups designed for up to 45 hours of immersive playtime.',
    price: 169.00,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=600&auto=format&fit=crop',
    stock: 25,
    rating: { rate: 4.8, count: 128 }
  },
  {
    name: 'Shopzy Active Smart Watch',
    description: 'Track your health, receive push notifications, and elevate your fitness goals with this luxury smart timepiece. Features a premium curved AMOLED glass display, dynamic heart rate sensors, and a lightweight metallic outer frame.',
    price: 129.00,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=600&auto=format&fit=crop',
    stock: 14,
    rating: { rate: 4.6, count: 95 }
  },
  {
    name: 'Minimalist Canvas Backpack',
    description: 'A stylish, rugged canvas companion designed for daily urban commutes and casual weekend travels. Highlights a padded notebook sleeve, dynamic leather strapping, and modular water-resistant quick-access zipper pockets.',
    price: 49.00,
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=600&auto=format&fit=crop',
    stock: 40,
    rating: { rate: 4.5, count: 62 }
  },
  {
    name: 'Retro Premium Sneakers',
    description: 'Crafted with premium full-grain leather, vulcanized outer soles, and cushioned inner liners. Enjoy walking with supreme comfort and a timeless silhouette designed to pair flawlessly with denim or summer dress wear.',
    price: 89.00,
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop',
    stock: 18,
    rating: { rate: 4.7, count: 210 }
  },
  {
    name: 'Ergonomic Premium Office Chair',
    description: 'Transform your workspaces. Features fully adjustable lumbar back support, breathable mesh structures, multi-directional 3D armrests, and dynamic tension reclining controllers perfect for heavy workload hours.',
    price: 249.00,
    category: 'Home & Living',
    image: 'https://images.unsplash.com/photo-1505797149-43b0069ec26b?q=80&w=600&auto=format&fit=crop',
    stock: 8,
    rating: { rate: 4.9, count: 47 }
  },
  {
    name: 'Ceramic Stoneware Mug Set',
    description: 'A collection of four masterfully handcrafted ceramic mugs featuring a matte volcanic earthy texture. Microwavable, dishwasher safe, and individually glazed, making each mug entirely unique.',
    price: 39.00,
    category: 'Home & Living',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600&auto=format&fit=crop',
    stock: 30,
    rating: { rate: 4.4, count: 33 }
  },
  {
    name: 'Organic Hydrating Serum',
    description: 'Infused with organic botanical extracts, high-concentration hyaluronic acids, and Vitamin C. Replenish your skin texture, lock in glowing moisture, and battle fine wrinkles with our dermatologically tested formula.',
    price: 29.00,
    category: 'Beauty',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=600&auto=format&fit=crop',
    stock: 50,
    rating: { rate: 4.7, count: 88 }
  },
  {
    name: 'Ultra Matte Lipstick Duo',
    description: 'A matching pair of hydrating, intensely pigmented long-wear matte lip colors. Formulated with lightweight moisturizing oils to ensure your lips feel comfortable and saturated all day.',
    price: 34.00,
    category: 'Beauty',
    image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=600&auto=format&fit=crop',
    stock: 35,
    rating: { rate: 4.5, count: 76 }
  },
  {
    name: 'Non-Slip Performance Yoga Mat',
    description: 'Engineered with eco-friendly natural rubbers for supreme stability and cushioned floor protection. Offers etched linear body alignments to assist posing transitions during intensive hot yoga routines.',
    price: 45.00,
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1592432678016-e910b452f9a2?q=80&w=600&auto=format&fit=crop',
    stock: 22,
    rating: { rate: 4.8, count: 54 }
  },
  {
    name: 'Double-Walled Steel Bottle',
    description: 'Keep your sports hydration icy cold for 24 hours or steaming hot for 12 hours. Made with premium BPA-free kitchen-grade stainless steel featuring a durable textured powder-coated sweat-proof exterior finish.',
    price: 24.00,
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?q=80&w=600&auto=format&fit=crop',
    stock: 45,
    rating: { rate: 4.6, count: 112 }
  }
];

const seedData = async () => {
  try {
    // Connect to database
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/shopzy');
    console.log('Connected to DB for seeding...');

    // Clean existing records
    await User.deleteMany();
    await Product.deleteMany();
    await Cart.deleteMany();
    await Wishlist.deleteMany();
    await Order.deleteMany();
    console.log('Cleared existing collections successfully.');

    // Seed premium products
    const seededProducts = await Product.insertMany(sampleProducts);
    console.log(`Seeded ${seededProducts.length} premium products.`);

    // Seed users
    const adminUser = await User.create({
      name: 'Shopzy Administrator',
      email: 'admin@shopzy.com',
      password: 'admin123',
      role: 'admin',
      addresses: [
        {
          street: '100 Admin HQ Blvd',
          city: 'Tech City',
          state: 'California',
          zip: '94016',
          country: 'USA',
          isDefault: true
        }
      ]
    });

    const standardUser = await User.create({
      name: 'Alex Johnson',
      email: 'user@shopzy.com',
      password: 'user123',
      role: 'user',
      addresses: [
        {
          street: '456 Cozy Meadow Lane',
          city: 'Austin',
          state: 'Texas',
          zip: '73301',
          country: 'USA',
          isDefault: true
        }
      ]
    });

    console.log('Seeded User accounts:');
    console.log(`- Admin: ${adminUser.email} (pass: admin123)`);
    console.log(`- Regular: ${standardUser.email} (pass: user123)`);

    // Create blank Cart & Wishlist records for users
    await Cart.create({ user: adminUser._id, items: [] });
    await Wishlist.create({ user: adminUser._id, products: [] });

    await Cart.create({ user: standardUser._id, items: [] });
    await Wishlist.create({ user: standardUser._id, products: [] });
    console.log('Pre-built empty carts & wishlists for user sessions.');

    console.log('Database seeding process completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error(`Seeding failure: ${error.message}`);
    process.exit(1);
  }
};

seedData();
