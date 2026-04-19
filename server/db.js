const mysql = require('mysql2/promise');
require('dotenv').config();

let pool;

function getPool() {
  if (!pool) {
    pool = mysql.createPool({
      host: process.env.DB_HOST || 'localhost',
      port: process.env.DB_PORT || 3306,
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASS || '',
      database: process.env.DB_NAME || 'torrea',
      waitForConnections: true,
      connectionLimit: 10,
    });
  }
  return pool;
}

async function initDB() {
  const db = getPool();

  await db.query(`
    CREATE TABLE IF NOT EXISTS projects (
      id VARCHAR(36) PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      category VARCHAR(100) NOT NULL DEFAULT 'Residencial',
      description TEXT DEFAULT '',
      location VARCHAR(255) DEFAULT '',
      year VARCHAR(10) DEFAULT '',
      area VARCHAR(50) DEFAULT '',
      coverImage VARCHAR(500) DEFAULT '',
      images JSON,
      createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await db.query(`
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      username VARCHAR(100) NOT NULL UNIQUE,
      password_hash VARCHAR(255) NOT NULL,
      role ENUM('admin','editor') NOT NULL DEFAULT 'editor',
      createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Seed sample data if empty
  const [rows] = await db.query('SELECT COUNT(*) as c FROM projects');
  if (rows[0].c === 0) {
    const seed = [
      {
        id: '1', title: 'Casa Horizonte', category: 'Residencial',
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.\n\nDuis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
        location: 'Valle de Bravo, México', year: '2024', area: '380 m²',
        coverImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
        images: JSON.stringify(['https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80','https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80','https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80','https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=800&q=80'])
      },
      {
        id: '2', title: 'Torre Luminar', category: 'Corporativo',
        description: 'Praesent vitae eros eget tellus tristique viverra quis vel enim. Maecenas sed est auctor, dignissim nibh ac, semper nulla.\n\nNullam quis risus eget urna mollis ornare vel eu leo.',
        location: 'Ciudad de México', year: '2025', area: '12,400 m²',
        coverImage: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80',
        images: JSON.stringify(['https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80','https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80'])
      },
      {
        id: '3', title: 'Centro Cultural Raíces', category: 'Cultural',
        description: 'Curabitur feugiat metus sit amet libero accumsan dignissim. Vivamus hendrerit arcu sed erat molestie vehicula.\n\nDonec ullamcorper nulla non metus auctor fringilla.',
        location: 'Oaxaca, México', year: '2023', area: '2,800 m²',
        coverImage: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=800&q=80',
        images: JSON.stringify(['https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80','https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800&q=80'])
      },
      {
        id: '4', title: 'Boutique Hotel Arena', category: 'Comercial',
        description: 'Pellentesque in ipsum id orci porta dapibus. Curabitur arcu erat, accumsan id imperdiet et, porttitor at sem.\n\nVestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae.',
        location: 'Tulum, México', year: '2024', area: '5,200 m²',
        coverImage: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80',
        images: JSON.stringify(['https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80','https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80','https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80'])
      },
      {
        id: '5', title: 'Residencia Monolito', category: 'Residencial',
        description: 'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.\n\nNeque porro quisquam est, qui dolorem ipsum quia dolor sit amet.',
        location: 'Monterrey, México', year: '2025', area: '520 m²',
        coverImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
        images: JSON.stringify(['https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80','https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80'])
      },
      {
        id: '6', title: 'Pabellón Zenith', category: 'Cultural',
        description: 'Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam.\n\nBlanditiis praesentium voluptatum deleniti atque corrupti quos dolores.',
        location: 'Guadalajara, México', year: '2023', area: '1,600 m²',
        coverImage: 'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=800&q=80',
        images: JSON.stringify(['https://images.unsplash.com/photo-1493397212122-2b85dda8106b?w=800&q=80','https://images.unsplash.com/photo-1470723710355-95304d8aece4?w=800&q=80'])
      }
    ];

    for (const p of seed) {
      await db.query(
        'INSERT INTO projects (id, title, category, description, location, year, area, coverImage, images) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [p.id, p.title, p.category, p.description, p.location, p.year, p.area, p.coverImage, p.images]
      );
    }
  }
}

module.exports = { getPool, initDB };
