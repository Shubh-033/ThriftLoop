# ThriftLoop - Sustainable Fashion Marketplace

ThriftLoop is a modern, responsive web application for buying and selling pre-loved fashion items. Built with React, TypeScript, Node.js, Express, and MongoDB, it provides a complete marketplace experience with user authentication, product management, and real-time features.

## Features

### 🛍️ **Shopping Experience**
- Browse products with advanced filtering (category, condition, size, price)
- Search functionality with text-based queries
- Detailed product pages with image galleries
- Responsive design for all devices
- Wishlist functionality for saving favorite items

### 👤 **User Management**
- User registration and authentication with JWT
- Comprehensive user profiles with bio and ratings
- Profile picture upload support
- Secure password hashing with bcrypt

### 📦 **Seller Features**
- Easy product listing with drag-and-drop image upload
- Product management (edit, delete, status updates)
- Seller ratings and reviews system
- Product status tracking (active, sold, pending)

### 🎨 **Modern UI/UX**
- Clean, modern design with Tailwind CSS
- Framer Motion animations
- Responsive mobile-first design
- Intuitive navigation with sticky header
- Toast notifications for user feedback

### 🔧 **Technical Features**
- RESTful API with Express.js
- MongoDB with Mongoose ODM
- JWT authentication
- File upload with Cloudinary integration
- Real-time features ready (chat system prepared)
- Comprehensive error handling

## Tech Stack

### Frontend
- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Smooth animations
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **React Hot Toast** - Notifications
- **Heroicons** - Beautiful icons
- **React Dropzone** - File upload interface

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **Cloudinary** - Image storage and optimization
- **Multer** - File upload handling
- **CORS** - Cross-origin resource sharing

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd thriftloop
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Set up environment variables**
   
   Create a `.env` file in the backend directory:
   ```env
   NODE_ENV=development
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/thriftloop
   JWT_SECRET=your_super_secret_jwt_key_here_change_in_production
   CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
   CLOUDINARY_API_KEY=your_cloudinary_api_key
   CLOUDINARY_API_SECRET=your_cloudinary_api_secret
   ```

5. **Start MongoDB**
   ```bash
   # If using local MongoDB
   mongod
   
   # Or use MongoDB Atlas (update MONGODB_URI in .env)
   ```

6. **Start the backend server**
   ```bash
   cd backend
   npm run dev
   ```

7. **Start the frontend development server**
   ```bash
   cd frontend
   npm run dev
   ```

8. **Open your browser**
   Navigate to `http://localhost:5173` to see the application.

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update user profile

### Products
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create new product (auth required)
- `PUT /api/products/:id` - Update product (auth required)
- `DELETE /api/products/:id` - Delete product (auth required)
- `GET /api/products/search/:query` - Search products

### Wishlist
- `GET /api/wishlist` - Get user wishlist (auth required)
- `POST /api/wishlist/:productId` - Add to wishlist (auth required)
- `DELETE /api/wishlist/:productId` - Remove from wishlist (auth required)

### Reviews
- `POST /api/reviews` - Create review (auth required)
- `GET /api/reviews/user/:userId` - Get user reviews
- `GET /api/reviews/user/:userId/summary` - Get review summary

## Project Structure

```
thriftloop/
├── backend/
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Review.js
│   │   ├── Wishlist.js
│   │   └── Chat.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── products.js
│   │   ├── reviews.js
│   │   └── wishlist.js
│   ├── .env
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout.tsx
│   │   │   ├── ProductCard.tsx
│   │   │   └── RatingDisplay.tsx
│   │   ├── contexts/
│   │   │   └── AuthContext.tsx
│   │   ├── pages/
│   │   │   ├── Home.tsx
│   │   │   ├── Shop.tsx
│   │   │   ├── ProductDetails.tsx
│   │   │   ├── Profile.tsx
│   │   │   ├── AddProductPage.tsx
│   │   │   ├── Login.tsx
│   │   │   ├── Register.tsx
│   │   │   └── Cart.tsx
│   │   ├── utils/
│   │   │   └── format.ts
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   └── vite.config.ts
└── README.md
```

## Features in Detail

### User Authentication
- Secure JWT-based authentication
- Password hashing with bcrypt
- Protected routes for authenticated users
- Persistent login state

### Product Management
- Create listings with multiple images
- Rich product information (title, description, price, category, size, condition)
- Product status management (active, sold, pending)
- Advanced filtering and search capabilities

### User Profiles
- Comprehensive user profiles with ratings
- Listing management (view, edit, delete)
- Wishlist functionality
- Profile editing capabilities

### Responsive Design
- Mobile-first approach
- Responsive grid layouts
- Touch-friendly interfaces
- Optimized for all screen sizes

## Quick Start Scripts

Create a `start.sh` file in the project root for easy development:

```bash
#!/bin/bash
echo "Starting ThriftLoop Development Environment..."

# Start MongoDB (if local)
# mongod &

# Start backend
cd backend
npm run dev &
BACKEND_PID=$!

# Start frontend
cd ../frontend
npm run dev &
FRONTEND_PID=$!

echo "Backend PID: $BACKEND_PID"
echo "Frontend PID: $FRONTEND_PID"
echo "Backend running on http://localhost:5000"
echo "Frontend running on http://localhost:5173"
echo "Press Ctrl+C to stop both servers"

# Wait for user interrupt
trap "kill $BACKEND_PID $FRONTEND_PID" INT
wait
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Environment Variables

### Backend (.env)
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/thriftloop
JWT_SECRET=your_jwt_secret_key
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_API_SECRET=your_cloudinary_secret
```

## Deployment

### Backend Deployment
1. Set up MongoDB Atlas or your preferred database
2. Configure environment variables for production
3. Deploy to Heroku, Railway, or your preferred platform

### Frontend Deployment
1. Build the frontend: `npm run build`
2. Deploy the `dist` folder to Netlify, Vercel, or your preferred platform
3. Update API base URL for production

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, email support@thriftloop.com or create an issue in the GitHub repository.

---

**ThriftLoop** - Making sustainable fashion accessible to everyone! 🌱👗