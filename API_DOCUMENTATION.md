# E-Commerce API Documentation

This document outlines all available endpoints in the backend application, including their methods, paths, required authentication, and request structures.

All routes are prefixed with `/api`.

## Authentication

Endpoints marked with **🔒 Auth Required** must include a Supabase Auth `access_token` in the headers:
```json
{
  "Authorization": "Bearer <YOUR_SUPABASE_JWT>"
}
```

---

## 1. Users (`/api/users`)

### Register User
- **Method**: `POST`
- **Endpoint**: `/api/users/register`
- **Auth Required**: No
- **Request Body**:
  ```json
  {
    "name": "John Doe",
    "email": "user@example.com",
    "password": "securepassword123",
    "phone": "01000000000" // Optional
  }
  ```

### Login User
- **Method**: `POST`
- **Endpoint**: `/api/users/login`
- **Auth Required**: No
- **Request Body**:
  ```json
  {
    "email": "user@example.com",
    "password": "securepassword123"
  }
  ```

### Get Current User Profile
- **Method**: `GET`
- **Endpoint**: `/api/users/me`
- **Auth Required**: **🔒 Yes**

---

## 2. Products (`/api/products`)

### Get All Products
- **Method**: `GET`
- **Endpoint**: `/api/products`
- **Auth Required**: No

### Get Products by Category
- **Method**: `GET`
- **Endpoint**: `/api/products/category/:categoryId`
- **Auth Required**: No

### Get Product by ID
- **Method**: `GET`
- **Endpoint**: `/api/products/:id`
- **Auth Required**: No

### Create Product
- **Method**: `POST`
- **Endpoint**: `/api/products`
- **Auth Required**: **🔒 Yes** (Admin action)
- **Request Body**:
  ```json
  {
    "name": "Product Name",
    "description": "Product descriptions and details",
    "price": 99.99,
    "image": "https://example.com/image.png",
    "stock": 100,
    "category_id": 1
  }
  ```

### Update Product
- **Method**: `PUT`
- **Endpoint**: `/api/products/:id`
- **Auth Required**: **🔒 Yes** (Admin action)
- **Request Body**: 
  *(Same structure as Create Product)*

### Delete Product
- **Method**: `DELETE`
- **Endpoint**: `/api/products/:id`
- **Auth Required**: **🔒 Yes** (Admin action)

---

## 3. Categories (`/api/categories`)

### Get All Categories
- **Method**: `GET`
- **Endpoint**: `/api/categories`
- **Auth Required**: No

### Get Category by ID
- **Method**: `GET`
- **Endpoint**: `/api/categories/:id`
- **Auth Required**: No

---

## 4. Shopping Cart (`/api/cart`)
*All Cart routes require Authentication.*

### Get User Cart
- **Method**: `GET`
- **Endpoint**: `/api/cart`
- **Auth Required**: **🔒 Yes**

### Add Item to Cart
- **Method**: `POST`
- **Endpoint**: `/api/cart/add`
- **Auth Required**: **🔒 Yes**
- **Request Body**:
  ```json
  {
    "productId": 5,
    "quantity": 2
  }
  ```

### Update Cart Item Quantity
- **Method**: `PUT`
- **Endpoint**: `/api/cart/update`
- **Auth Required**: **🔒 Yes**
- **Request Body**:
  ```json
  {
    "productId": 5,
    "quantity": 3
  }
  ```

### Remove Item from Cart
- **Method**: `DELETE`
- **Endpoint**: `/api/cart/remove/:productId`
- **Auth Required**: **🔒 Yes**

### Clear Cart
- **Method**: `DELETE`
- **Endpoint**: `/api/cart/clear`
- **Auth Required**: **🔒 Yes**

---

## 5. Orders (`/api/orders`)
*All Order routes require Authentication.*

### Create Order (Checkout)
- **Method**: `POST`
- **Endpoint**: `/api/orders`
- **Auth Required**: **🔒 Yes**
- **Action**: Converts the items currently in your cart into an Order, processes the total price, updates product stock, and clears the cart automatically.

### Get User Orders
- **Method**: `GET`
- **Endpoint**: `/api/orders`
- **Auth Required**: **🔒 Yes**

### Get Order by ID
- **Method**: `GET`
- **Endpoint**: `/api/orders/:id`
- **Auth Required**: **🔒 Yes**

---

## 6. Contacts (`/api/contacts`)

### Submit Contact Message
- **Method**: `POST`
- **Endpoint**: `/api/contacts`
- **Auth Required**: No (Optional, token is checked if provided)
- **Request Body**:
  ```json
  {
    "name": "Jane Doe",
    "email": "jane@example.com",
    "message": "Hello, I have a question regarding..."
  }
  ```

### Get All Contact Messages
- **Method**: `GET`
- **Endpoint**: `/api/contacts`
- **Auth Required**: **🔒 Yes** (Admin action)
