# Quick Start Guide

## 🚀 Get Started in 3 Steps

### Step 1: Start the Backend Server

Open a terminal and run:
```bash
npm start
```

You should see:
```
Server is running on port 3000
```

### Step 2: Start the Frontend

Open a **new terminal** and run:
```bash
cd client
npm run dev
```

You should see:
```
  VITE v7.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
```

### Step 3: Open Your Browser

Go to: **http://localhost:5173/**

## ✅ You're Ready!

Now you can:
- ✨ Create new todos
- 📝 View all your todos
- ✅ Mark todos as complete
- 🗑️ Delete todos

All todos are saved to `database/task.json` automatically!

## 🔍 Test the API

You can test the backend API directly:

```bash
# Get all todos
curl http://localhost:3000/todos

# Create a todo
curl -X POST http://localhost:3000/todos \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Todo",
    "description": "This is a test",
    "date": "2025-11-05"
  }'
```

## 🛠️ Troubleshooting

**Backend won't start?**
- Make sure port 3000 is not in use
- Run `npm install` first

**Frontend won't start?**
- Make sure you're in the `client` folder
- Run `npm install` first

**Can't connect to backend?**
- Make sure both servers are running
- Check that backend shows "Server is running on port 3000"

## 📱 What You'll See

The app includes:
- A beautiful navbar
- A form to add new todos
- A list of all your todos
- Statistics showing total, completed, and pending todos
- Loading indicators during API calls
- Error messages if something goes wrong

Happy coding! 🎉

