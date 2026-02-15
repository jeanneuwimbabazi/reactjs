require('dotenv').config();
const bcrypt = require('bcryptjs');
const { pool, initDatabase } = require('./config/database');

const seedAdmin = async () => {
  try {
    await initDatabase();
    console.log('Database initialized');

    // Check if admin already exists
    const [existingAdmin] = await pool.query('SELECT id FROM users WHERE email = ?', ['admin@jeanne.com']);
    
    if (existingAdmin.length > 0) {
      console.log('Admin user already exists');
      process.exit(0);
    }

    // Create admin user
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('admin123', salt);

    await pool.query(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      ['Administrator', 'admin@jeanne.com', hashedPassword, 'admin']
    );

    console.log('Admin user created successfully!');
    console.log('Email: admin@jeanne.com');
    console.log('Password: admin123');
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding admin:', error);
    process.exit(1);
  }
};

seedAdmin();
