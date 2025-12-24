# Government Portal

A full-stack government portal application providing citizen services and dashboards.

## Tech Stack

- **Frontend**: Next.js 14+ with React, TypeScript, and Tailwind CSS
- **Backend**: Node.js with Express and TypeScript
- **Database**: PostgreSQL
- **Authentication**: JWT with bcrypt password hashing
- **Containerization**: Docker & Docker Compose

## Project Structure

```
government-portal/
├── frontend/          # Next.js frontend application
├── backend/           # Express backend API
├── database/          # Database initialization scripts
├── docker-compose.yml # Docker orchestration
└── README.md
```

## Prerequisites

- Node.js 18+ and npm
- Docker and Docker Compose
- PostgreSQL (if running locally without Docker)

## Getting Started

### Option 1: Using Docker (Recommended)

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd government-portal
   ```

2. Start all services with Docker Compose:
   ```bash
   docker-compose up --build
   ```

3. Access the applications:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - PostgreSQL: localhost:5432

### Option 2: Local Development

#### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file from template:
   ```bash
   cp .env.example .env
   ```

4. Update the `.env` file with your database credentials.

5. Start the development server:
   ```bash
   npm run dev
   ```

The backend API will be available at http://localhost:5000

#### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env.local` file from template:
   ```bash
   cp .env.example .env.local
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

The frontend will be available at http://localhost:3000

#### Database Setup

1. Create a PostgreSQL database:
   ```bash
   createdb government_portal
   ```

2. Run the initialization script:
   ```bash
   psql -d government_portal -f database/init.sql
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and receive JWT token
- `POST /api/auth/refresh` - Refresh JWT token

### Services
- `GET /api/services` - Get all available services
- `GET /api/services/:id` - Get service details

### Applications
- `GET /api/applications` - Get user's applications (protected)
- `POST /api/applications` - Submit a new application (protected)
- `GET /api/applications/:id` - Get application details (protected)

### Health Check
- `GET /api/health` - Check API health status

## Environment Variables

### Backend (.env)
```
NODE_ENV=development
PORT=5000
DATABASE_URL=postgresql://user:password@localhost:5432/government_portal
JWT_SECRET=your-secret-key-here
JWT_EXPIRES_IN=24h
CORS_ORIGIN=http://localhost:3000
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:5000
```

## Development Scripts

### Backend
- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Default Users

When the database is initialized, a default admin user is created:
- Email: admin@gov.portal
- Password: Admin123!

## Features

### For Citizens
- User registration and authentication
- Browse available government services
- Submit service applications
- Track application status
- View personal dashboard

### Security
- JWT-based authentication
- Password hashing with bcrypt
- Protected API routes
- CORS configuration
- Input validation

### Accessibility
- WCAG 2.1 Level AA compliance
- Responsive design for all devices
- Semantic HTML
- Keyboard navigation support

## Contributing

1. Create a feature branch
2. Make your changes
3. Write or update tests as needed
4. Submit a pull request

## License

This project is licensed under the MIT License.
