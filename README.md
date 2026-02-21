# API для магазина украшений 

## Описание проекта
REST API для управления списком товаров (украшения из эпоксидной смолы). Реализованы все CRUD операции.

## Технологии
- Node.js
- Express.js

## Установка и запуск

```bash
# Клонировать репозиторий
git clone https://github.com/katshuuu/veresk_api_shop.git

# Перейти в папку проекта
cd veresk_api_shop

# Установить зависимости
npm install

# Запустить сервер
node app.js
```

Сервер запустится на `http://localhost:3000`

## Эндпоинты (маршруты)

| Метод | Маршрут | Описание |
|-------|---------|----------|
| GET | `/` | Главная страница |
| GET | `/products` | Получить все товары |
| GET | `/products/:id` | Получить товар по ID |
| POST | `/products` | Добавить новый товар |
| PATCH | `/products/:id` | Обновить товар |
| DELETE | `/products/:id` | Удалить товар |

## Примеры запросов

**Получить все товары**
```
GET http://localhost:3000/products
```

**Добавить товар**
```
POST http://localhost:3000/products
Content-Type: application/json

{
  "name": "Кулон с янтарем",
  "price": 3000
}
```

## Структура товара
```javascript
{
  id: number,        // уникальный идентификатор
  name: string,      // название украшения
  price: number      // цена
}
```# veresk_api_shop
