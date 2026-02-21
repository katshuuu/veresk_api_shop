const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

let products = [
  { id: 1, name: 'Кулон с цветами', price: 1500 },
  { id: 2, name: 'Серьги-капли', price: 2000 },
  { id: 3, name: 'Браслет с блёстками', price: 1800 },
  { id: 4, name: 'Кольцо с сухоцветами', price: 1200 },
  { id: 5, name: 'Подвеска "Море"', price: 2500 }
];

app.get('/', (req, res) => {
  res.send('Приветствую в API магазина! Доступные маршруты: /products');
});

app.get('/products', (req, res) => {
  res.json(products);
});

app.get('/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).json({ message: 'Товар не найден' });
  }

  res.json(product);
});

app.post('/products', (req, res) => {
  const { name, price } = req.body;

  if (!name || price === undefined) {
    return res.status(400).json({ message: 'Поля name и price обязательны' });
  }

  const newProduct = {
    id: Date.now(),
    name: name,
    price: price
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
});

app.patch('/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).json({ message: 'Товар не найден' });
  }

  const { name, price } = req.body;

  if (name !== undefined) product.name = name;
  if (price !== undefined) product.price = price;

  res.json(product);
});

app.delete('/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const productIndex = products.findIndex(p => p.id === id);

  if (productIndex === -1) {
    return res.status(404).json({ message: 'Товар не найден' });
  }

  products.splice(productIndex, 1);
  res.json({ message: 'Товар успешно удалён' });
});

app.listen(port, () => {
  console.log(`Сервер запущен на http://localhost:${port}`);
});