const { MongoClient } = require('mongodb');

const uri = 'mongodb://localhost:27017';
const client = new MongoClient(uri);

async function initDatabase() {
  try {
    await client.connect();
    console.log('Connected to MongoDB');

    const db = client.db('plantstore');

    // Create collections
    await db.createCollection('users');
    await db.createCollection('plants');
    await db.createCollection('orders');

    // Insert sample plants
    const plants = [
      {
        name: "Rose",
        image: "https://nurserylive.com/cdn/shop/products/nurserylive-plants-rose-red-plant-16969265807500_600x600.jpg?v=1674656824",
        description: "Beautiful red rose with a sweet fragrance.",
        price: 300,
        category: "Flowering",
        care: "Water daily, needs sunlight 6-8 hours"
      },
      {
        name: "Tulip",
        image: "https://m.media-amazon.com/images/I/71sQOlkixLL.jpg",
        description: "Colorful and vibrant tulips that bloom in the spring.",
        price: 200,
        category: "Flowering",
        care: "Water when soil is dry, cool temperature"
      },
      {
        name: "Sunflower",
        image: "https://images.unsplash.com/photo-1597848212624-e6ec2d17d05a?w=400",
        description: "Bright and cheerful sunflowers.",
        price: 180,
        category: "Flowering",
        care: "Water daily, full sun, support tall stems"
      }
    ];

    await db.collection('plants').insertMany(plants);

    // Insert sample user
    const bcrypt = require('bcryptjs');
    const hashedPassword = await bcrypt.hash('admin123', 10);
    
    await db.collection('users').insertOne({
      name: "Admin User",
      email: "admin@plantstore.com",
      password: hashedPassword,
      createdAt: new Date()
    });

    // Insert sample orders
    const orders = [
      {
        customerName: "John Doe",
        email: "john@example.com",
        phone: "9876543210",
        address: "123 Garden Street, Mumbai",
        plantName: "Rose",
        quantity: 2,
        totalPrice: 600,
        status: "Pending",
        createdAt: new Date()
      }
    ];

    await db.collection('orders').insertMany(orders);

    console.log('Database initialized successfully!');
    console.log('Collections created: users, plants, orders');
    console.log('Sample data inserted');
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await client.close();
  }
}

initDatabase();