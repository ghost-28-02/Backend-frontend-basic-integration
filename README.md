# Backend-Frontend Basic Integration

A full-stack application demonstrating basic integration between a Node.js/Express backend and a Next.js frontend.

## 🚀 Project Overview

This project showcases a simple full-stack architecture with: 
- **Backend**: RESTful API built with Node.js, Express, and MongoDB
- **Frontend**: Modern React application using Next.js 16 with Tailwind CSS
- **Integration**:  CORS-enabled communication between frontend and backend

## 📁 Project Structure

```
Backend-frontend-basic-integration/
├── backend/
│   ├── config/          # Database configuration
│   ├── controller/      # Request handlers
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API routes
│   ├── server.js        # Express server setup
│   └── package.json     # Backend dependencies
│
├── frontend/
│   ├── src/             # Next.js source files
│   ├── public/          # Static assets
│   ├── package.json     # Frontend dependencies
│   └── next.config.mjs  # Next.js configuration
│
└── . gitignore
```

## 🛠️ Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express** (v5.2.1) - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** (v9.0.2) - MongoDB ODM
- **CORS** (v2.8.5) - Cross-origin resource sharing
- **Nodemon** (v3.1.11) - Development auto-reload

### Frontend
- **Next. js** (v16.1.0) - React framework
- **React** (v19.2.3) - UI library
- **Tailwind CSS** (v4) - Utility-first CSS framework

## 📋 Prerequisites

Before you begin, ensure you have the following installed: 
- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or cloud instance)

## ⚙️ Installation

### 1. Clone the Repository
```bash
git clone https://github.com/ghost-28-02/Backend-frontend-basic-integration.git
cd Backend-frontend-basic-integration
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:
```env
PORT=5000
MONGODB_URL=your_mongodb_connection_string
```

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

## 🚀 Running the Application

### Start Backend Server

```bash
cd backend
npm run dev    # Development mode with nodemon
# or
npm start      # Production mode
```

The backend server will run on `http://localhost:5000`

### Start Frontend Application

```bash
cd frontend
npm run dev    # Development mode
# or
npm run build && npm start  # Production mode
```

The frontend application will run on `http://localhost:3000`

## 🔌 API Endpoints

The backend provides the following API routes under `/api/v1`:

- User-related endpoints (defined in `backend/routes/user.js`)

## 🔒 CORS Configuration

The backend is configured to accept requests from: 
- `http://localhost:3000` (Frontend development server)
- Credentials are enabled for cookie-based authentication

## 📝 Development Notes

### Backend Features
- MVC architecture pattern
- MongoDB database integration
- Environment variable configuration
- CORS-enabled for frontend communication

### Frontend Features
- Next.js App Router
- Tailwind CSS for styling
- TypeScript-ready configuration
- Optimized for production builds

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 👤 Author

**ghost-28-02**
- GitHub: [@ghost-28-02](https://github.com/ghost-28-02)

## 🙏 Acknowledgments

- Express.js team for the excellent web framework
- Next.js team for the amazing React framework
- MongoDB team for the database solution
```
