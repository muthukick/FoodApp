# FoodApp Backend API Setup


## API Endpoints

### Products
- `GET /api/products` - Get all products (with optional filters)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create new product

### Cart
- `GET /api/cart/:userId` - Get user's cart
- `POST /api/cart/:userId` - Save/Update user's cart
- `POST /api/cart/:userId/add-item` - Add item to cart
- `PUT /api/cart/:userId/update-item/:itemId` - Update item quantity
- `DELETE /api/cart/:userId/remove-item/:itemId` - Remove item from cart
- `DELETE /api/cart/:userId/clear` - Clear cart

### Other
- `GET /` - API information
- `GET /health` - Health check

## Installation & Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Setup Environment Variables**
   - Copy `.env` file and update MongoDB connection string
   - Default MongoDB URI: `mongodb://localhost:27017/foodapp`

3. **Start MongoDB**
   - Make sure MongoDB is running on your system
   - Or use MongoDB Atlas cloud database

4. **Seed Database** (Optional)
   ```bash
   node seedData.js
   ```

5. **Start Server**
   ```bash
   # Development mode with nodemon
   npm run dev

   # Production mode
   npm start
   ```


## Environment Variables
```env
MONGODB_URI=mongodb://localhost:27017/foodapp
PORT=3001
NODE_ENV=development
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:19006
```
