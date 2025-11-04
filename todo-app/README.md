# Todo Application

A full-stack Todo application built with React (Vite + TypeScript) frontend and Node.js (Express) backend.

## Features

- ✨ Create, Read, Update, and Delete todos
- 💾 Persistent storage using JSON file database
- 🎨 Beautiful UI with Bootstrap 5
- 📱 Responsive design
- ⚡ Fast development with Vite
- 🔒 CORS enabled for cross-origin requests

## Tech Stack

### Frontend
- React 19
- TypeScript
- Vite
- Bootstrap 5
- Bootstrap Icons

### Backend
- Node.js
- Express 5
- CORS
- File-based JSON storage

## Project Structure

```
todo-app/
├── client/              # React frontend
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── services/    # API service
│   │   └── App.tsx      # Main app component
│   ├── index.html
│   └── package.json
├── routes/              # Express routes
│   └── todo-routes.js
├── database/            # JSON file storage
│   └── task.json
├── app.js              # Express server
└── package.json        # Backend dependencies
```

## Installation

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Setup

1. **Install backend dependencies**
```bash
npm install
```

2. **Install frontend dependencies**
```bash
cd client
npm install
cd ..
```

## Running the Application

### Option 1: Run separately (Recommended for development)

1. **Start the backend server** (Terminal 1):
```bash
npm start
```
The backend will run on http://localhost:3000

2. **Start the frontend dev server** (Terminal 2):
```bash
cd client
npm run dev
```
The frontend will run on http://localhost:5173

### Option 2: Run from root

From the root directory:
```bash
# Terminal 1 - Backend
npm start

# Terminal 2 - Frontend
cd client && npm run dev
```

## API Endpoints

The backend exposes the following REST API endpoints:

### Standard CRUD Endpoints
- `GET /todos` - Get all todos
- `POST /todos` - Create a new todo
- `PUT /todos/:id` - Update a todo
- `DELETE /todos/:id` - Delete a todo

### AI-Powered Endpoint 🤖
- `POST /todos/v2` - Create a todo using AI (parses natural language text)

**Example AI Usage:**
```bash
curl -X POST http://localhost:3000/todos/v2 \
  -H "Content-Type: application/json" \
  -d '{"text": "Buy groceries tomorrow including milk and eggs"}'
```

See [AI_ENDPOINT.md](./AI_ENDPOINT.md) for detailed AI endpoint documentation.

### Example API Request

**Create a Todo:**
```bash
curl -X POST http://localhost:3000/todos \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Buy groceries",
    "description": "Milk, eggs, bread",
    "date": "2025-11-05"
  }'
```

## Environment Variables

### Backend (.env in root folder)
```env
GEMINI_API_KEY=your_gemini_api_key_here
```

Get your Gemini API key from: https://aistudio.google.com/app/apikey

### Frontend (.env in client folder)
```env
VITE_API_URL=http://localhost:3000
```

## Development

### Frontend Development
```bash
cd client
npm run dev      # Start dev server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

### Backend Development
```bash
npm start        # Start backend server
npm run dev      # Start with nodemon (auto-restart)
```

## Data Storage

Todos are stored in `database/task.json` as a JSON array. The file is automatically created if it doesn't exist.

Example structure:
```json
[
  {
    "id": 1730736000000,
    "title": "Buy groceries",
    "description": "Milk, eggs, bread",
    "date": "2025-11-05"
  }
]
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

### CORS Errors
If you see CORS errors, make sure:
1. The backend server is running on port 3000
2. The frontend is running on port 5173
3. CORS is enabled in `app.js`

### Cannot Connect to Backend
If the frontend can't connect to the backend:
1. Verify the backend is running: `curl http://localhost:3000/todos`
2. Check the API URL in the frontend console
3. Make sure no other service is using port 3000

### Port Already in Use
If ports are already in use:
- Backend: Change the port in `app.js`
- Frontend: Change the port in `client/vite.config.ts`

## License

ISC

## Author

amin

