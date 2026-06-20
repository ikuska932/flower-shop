const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const app = express();
const PORT = 5000;
const SECRET_KEY = process.env.JWT_SECRET || 'super_secret_key_123';

app.use(cors());
app.use(express.json());

const db = new sqlite3.Database('./database.db');

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS flowers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      price INTEGER NOT NULL,
      image TEXT NOT NULL,
      description TEXT
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      customer_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      address TEXT NOT NULL,
      delivery_date TEXT,
      comment TEXT,
      items TEXT NOT NULL,
      total INTEGER NOT NULL,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id)
    )
  `);

  db.get(`SELECT COUNT(*) as count FROM flowers`, (err, row) => {
    if (err) {
      console.error(err.message);
      return;
    }

    if (row.count === 0) {
      const stmt = db.prepare(`
        INSERT INTO flowers (name, category, price, image, description)
        VALUES (?, ?, ?, ?, ?)
      `);

      const flowers = [
        ['Роза белая', 'Розы', 450, '/images/rose-white.png', 'Нежная белая роза'],
        ['Роза розовая', 'Розы', 450, '/images/rose-pink.png', 'Романтичная розовая роза'],
        ['Пион нежный', 'Пионы', 680, '/images/peony-soft.png', 'Пышный нежный пион'],
        ['Тюльпан кремовый', 'Тюльпаны', 320, '/images/tulip-cream.png', 'Изящный кремовый тюльпан'],
        ['Гортензия розовая', 'Гортензии', 890, '/images/hydrangea-pink.png', 'Объёмная гортензия'],
        ['Эвкалипт', 'Зелень', 180, '/images/eucalyptus.png', 'Декоративная зелень']
      ];

      flowers.forEach((flower) => stmt.run(flower));
      stmt.finalize();
      console.log('Цветы добавлены в базу');
    }
  });
});

// Проверка сервера
app.get('/', (req, res) => {
  res.json({ message: 'Server is running' });
});

// Регистрация
app.post('/api/auth/register', async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Заполните все поля' });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    db.run(
      `INSERT INTO users (name, email, password) VALUES (?, ?, ?)`,
      [name, email, hashedPassword],
      function (err) {
        if (err) {
          if (err.message.includes('UNIQUE')) {
            return res.status(400).json({ message: 'Пользователь с таким email уже существует' });
          }
          return res.status(500).json({ message: 'Ошибка сервера' });
        }

        const token = jwt.sign(
          { id: this.lastID, email },
          SECRET_KEY,
          { expiresIn: '7d' }
        );

        res.status(201).json({
          message: 'Регистрация успешна',
          token,
          user: {
            id: this.lastID,
            name,
            email
          }
        });
      }
    );
  } catch (error) {
    res.status(500).json({ message: 'Ошибка сервера' });
  }
});

// Вход
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Заполните все поля' });
  }

  db.get(
    `SELECT * FROM users WHERE email = ?`,
    [email],
    async (err, user) => {
      if (err) {
        return res.status(500).json({ message: 'Ошибка сервера' });
      }

      if (!user) {
        return res.status(400).json({ message: 'Неверный email или пароль' });
      }

      const isMatch = await bcrypt.compare(password, user.password);

      if (!isMatch) {
        return res.status(400).json({ message: 'Неверный email или пароль' });
      }

      const token = jwt.sign(
        { id: user.id, email: user.email },
        SECRET_KEY,
        { expiresIn: '7d' }
      );

      res.json({
        message: 'Вход выполнен',
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email
        }
      });
    }
  );
});

// Получить цветы
app.get('/api/flowers', (req, res) => {
  db.all(`SELECT * FROM flowers`, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ message: 'Ошибка сервера' });
    }

    res.json(rows);
  });
});

app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});

// Создать заказ
app.post('/api/orders', (req, res) => {
  const {
    user_id,
    customer_name,
    phone,
    address,
    delivery_date,
    comment,
    items,
    total
  } = req.body;

  if (!customer_name || !phone || !address || !items || !total) {
    return res.status(400).json({ message: 'Заполните обязательные поля' });
  }

  db.run(
    `INSERT INTO orders 
    (user_id, customer_name, phone, address, delivery_date, comment, items, total)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      user_id,
      customer_name,
      phone,
      address,
      delivery_date,
      comment,
      JSON.stringify(items),
      total
    ],
    function (err) {
      if (err) {
        return res.status(500).json({ message: 'Ошибка при создании заказа' });
      }

      res.json({
        message: 'Заказ успешно оформлен',
        orderId: this.lastID
      });
    }
  );
});

// Получить заказы пользователя
app.get('/api/orders/:userId', (req, res) => {
  const { userId } = req.params;

  db.all(
    `SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC`,
    [userId],
    (err, rows) => {
      if (err) {
        return res.status(500).json({ message: 'Ошибка сервера' });
      }

      // преобразуем items обратно из строки в массив
      const orders = rows.map(order => ({
        ...order,
        items: JSON.parse(order.items)
      }));

      res.json(orders);
    }
  );
});

const flowers = [
  ['Роза белая', 'Розы', 450, '/images/rose.jpg', 'Нежная белая роза'],
  ['Роза розовая', 'Розы', 450, '/images/rose-pink.jpg', 'Романтичная роза'],
  ['Пион нежный', 'Пионы', 680, '/images/peony.jpg', 'Пышный пион'],
  ['Тюльпан кремовый', 'Тюльпаны', 320, '/images/tulip.jpg', 'Весенний тюльпан'],
  ['Гортензия', 'Гортензии', 890, '/images/Hydrangea.jpg', 'Объёмная гортензия'],
  ['Эвкалипт', 'Зелень', 180, '/images/Eucalyptus.jpg', 'Декоративная зелень']
];

