# Online Exam System - React + Node.js

A full-stack online examination platform built with React, Node.js/Express, and MySQL.

## Features

- **User Authentication**: Secure login/registration for admin and students
- **Admin Panel**: Create and manage exams, questions, and view student results
- **Student Dashboard**: Take exams, view results, and track progress
- **Question Management**: Multiple choice questions with answer validation
- **Result Tracking**: Automatic score calculation and result generation
- **Role-based Access**: Different interfaces for admin and students

## Project Structure

```
OnlineExamWithReactAndNode/
├── backend/                 # Node.js Express API
│   ├── src/
│   │   ├── config/         # Database configuration
│   │   ├── controllers/    # Route controllers
│   │   ├── middleware/     # Auth middleware
│   │   ├── models/         # Database models
│   │   ├── routes/         # API routes
│   │   └── server.js       # Main server file
│   ├── package.json
│   └── .env.example
├── frontend/               # React TypeScript App
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API services
│   │   ├── context/       # Context providers
│   │   ├── App.tsx
│   │   └── index.tsx
│   ├── public/
│   ├── package.json
│   └── tsconfig.json
└── database.sql           # MySQL schema

```

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MySQL Server
- npm or yarn

### Backend Setup

1. Navigate to the backend folder:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file (copy from `.env.example`):
   ```bash
   cp .env.example .env
   ```

4. Update `.env` with your database credentials:
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=online_exam
   JWT_SECRET=your_secret_key
   ```

5. Run the development server:
   ```bash
   npm run dev
   ```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend folder:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

The frontend will run on `http://localhost:3000`

### Database Setup

1. Create a MySQL database:
   ```sql
   CREATE DATABASE online_exam;
   ```

2. Import the schema:
   ```bash
   mysql -u root -p online_exam < database.sql
   ```

3. Create test users (optional):
   ```sql
   INSERT INTO users (name, email, password, role) VALUES
   ('Admin User', 'admin@test.com', bcryptPassword, 'admin'),
   ('Test Student', 'student@test.com', bcryptPassword, 'student');
   ```

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Exams
- `GET /api/exams` - Get all exams
- `GET /api/exams/:id` - Get exam by ID
- `POST /api/exams` - Create exam (admin only)
- `PUT /api/exams/:id` - Update exam (admin only)
- `DELETE /api/exams/:id` - Delete exam (admin only)

### Questions
- `GET /api/questions/:examId` - Get questions for exam
- `POST /api/questions` - Create question (admin only)

## Technologies Used

### Backend
- Node.js
- Express.js
- MySQL
- JWT Authentication
- Bcrypt

### Frontend
- React 18
- TypeScript
- React Router
- Axios
- Bootstrap 5
- React Bootstrap

## Environment Variables

### Backend (.env)
```
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=online_exam
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:3000
```

## Running the Application

### Development

Terminal 1 - Backend:
```bash
cd backend
npm run dev
```

Terminal 2 - Frontend:
```bash
cd frontend
npm start
```

### Production Build

Backend (already Node.js):
```bash
npm start
```

Frontend:
```bash
npm run build
```

## Future Enhancements

- Timer for exam duration
- Question shuffling
- Negative marking
- Certificate generation
- Email notifications
- Question bank management
- Analytics and reporting
- Mobile app support

## License

ISC

## Support

For issues and questions, please contact the development team.
