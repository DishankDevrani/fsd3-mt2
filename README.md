# Campus Event Registration System

A full-stack MERN application for managing campus events and student registrations.

## Developer Details

- Name: Dishank Devrani
- Roll Number: 2500320100473
- Course: B.Tech CSE
- College: ABES Engineering College

## Features

- Dashboard displaying total events and registrations
- Create, view and delete campus events
- Student registration for available events
- Duplicate registration prevention
- Required field validation
- View registered students with event details
- Responsive user interface
- MongoDB database integration

## Technologies Used

- Frontend: React.js, Vite, React Router, CSS
- Backend: Node.js, Express.js
- Database: MongoDB Atlas
- ODM: Mongoose
- API Communication: Fetch API
- Version Control: Git and GitHub

## Database

Database Name: `CampusEventDB`

Collections:

- `events`
- `registrations`

## REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/events | Get all events |
| POST | /api/events | Create an event |
| DELETE | /api/events/:id | Delete an event |
| GET | /api/registrations | Get all registrations |
| POST | /api/registrations | Register a student |

## Installation and Setup

### Clone Repository

```bash
git clone https://github.com/DishankDevrani/fsd3-mt2.git
cd fsd3-mt2
```

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Ensure that the MongoDB connection string specifies the `CampusEventDB` database.

Start the backend:

```bash
npm run dev
```

### Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

## Deployment

- Platform: Render
- Frontend: https://fsd3-mt2-frontend-j9us.onrender.com
- Backend: https://fsd3-mt2-backend-fw8z.onrender.com

## Author

Dishank Devrani

Developed as part of the Full Stack Development MT-2 examination.