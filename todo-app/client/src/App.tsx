import { useState, useEffect } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import { getTodos, createTodo, deleteTodo, type Todo } from './services/api'

function App() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [date, setDate] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Fetch todos on component mount
  useEffect(() => {
    fetchTodos()
  }, [])

  const fetchTodos = async () => {
    try {
      setLoading(true)
      setError('')
      const fetchedTodos = await getTodos()
      setTodos(fetchedTodos.map(todo => ({ ...todo, completed: false })))
    } catch (err) {
      setError('Failed to load todos. Make sure the backend server is running.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleAddTodo = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (title.trim() === '') {
      alert('Please enter a todo title')
      return
    }

    try {
      setLoading(true)
      setError('')
      const newTodo = await createTodo({
        title: title,
        description: description,
        date: date,
        completed: false
      })
      setTodos([...todos, { ...newTodo, completed: false }])
      setTitle('')
      setDescription('')
      setDate('')
    } catch (err) {
      setError('Failed to create todo')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleToggleTodo = (id: number) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const handleDeleteTodo = async (id: number) => {
    try {
      setLoading(true)
      setError('')
      await deleteTodo(id)
      setTodos(todos.filter(todo => todo.id !== id))
    } catch (err) {
      setError('Failed to delete todo')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Navbar />

      {/* Main Content */}
      <div className="container-fluid px-4 mt-4">
        <div className="row justify-content-center">
          <div className="col-md-8 mt-3">
            <div className="card shadow-lg">
              <div className="card-header  text-dark">
                <h1 className="h3 mb-0 ">Manage Your Todos</h1>
              </div>
              <div className="card-body p-4">
                {/* Error Message */}
                {error && (
                  <div className="alert alert-danger alert-dismissible fade show" role="alert">
                    <i className="bi bi-exclamation-triangle me-2"></i>
                    {error}
                    <button 
                      type="button" 
                      className="btn-close" 
                      onClick={() => setError('')}
                    ></button>
                  </div>
                )}

                {/* Loading Indicator */}
                {loading && (
                  <div className="text-center mb-3">
                    <div className="spinner-border text-primary" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </div>
                  </div>
                )}
                {/* Form */}
                <form onSubmit={handleAddTodo} className="mb-4">
                  <div className="mb-3">
                    <label htmlFor="todoTitle" className="form-label fw-bold">
                      Todo Title <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="todoTitle"
                      placeholder="Enter todo title..."
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="todoDescription" className="form-label fw-bold">
                      Description
                    </label>
                    <textarea
                      className="form-control"
                      id="todoDescription"
                      rows={3}
                      placeholder="Enter todo description..."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="todoDate" className="form-label fw-bold">
                      Due Date
                    </label>
                    <input
                      type="date"
                      className="form-control"
                      id="todoDate"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                    />
                  </div>

                  <div>
                    <button 
                      type="submit" 
                      className="btn btn-dark"
                      disabled={loading}
                    >
                      <i className="bi bi-plus-circle me-2"></i>
                      {loading ? 'Adding...' : 'Add Todo'}
                    </button>
                  </div>
                </form>

                <hr />

                {/* Todo List */}
                <div>
                  <h5 className="mb-3">Your Todos</h5>
                  {todos.length === 0 ? (
                    <div className="alert text-center" role="alert">
                      <i className="bi bi-info-circle me-2"></i>
                      No todos yet. Add one above to get started!
                    </div>
                  ) : (
                    <div className="list-group">
                      {todos.map((todo) => (
                        <div
                          key={todo.id}
                          className="list-group-item"
                        >
                          <div className="d-flex justify-content-between align-items-start">
                            <div className="form-check flex-grow-1">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                checked={todo.completed}
                                onChange={() => handleToggleTodo(todo.id)}
                                id={`todo-${todo.id}`}
                              />
                              <label
                                className="form-check-label"
                                htmlFor={`todo-${todo.id}`}
                              >
                                <h6 className={`mb-1 ${
                                  todo.completed ? 'text-decoration-line-through text-muted' : ''
                                }`}>
                                  {todo.title}
                                </h6>
                                {todo.description && (
                                  <p className={`mb-1 small ${
                                    todo.completed ? 'text-decoration-line-through text-muted' : 'text-secondary'
                                  }`}>
                                    {todo.description}
                                  </p>
                                )}
                                {todo.date && (
                                  <small className={`${
                                    todo.completed ? 'text-muted' : 'text-danger'
                                  }`}>
                                    <i className="bi bi-calendar-event me-1"></i>
                                    Due: {new Date(todo.date).toLocaleDateString('en-US', {
                                      year: 'numeric',
                                      month: 'long',
                                      day: 'numeric'
                                    })}
                                  </small>
                                )}
                              </label>
                            </div>
                            <button
                              className="btn btn-danger btn-sm ms-3"
                              onClick={() => handleDeleteTodo(todo.id)}
                              disabled={loading}
                            >
                              <i className="bi bi-trash me-1"></i>
                              Delete
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Todo Counter */}
                {todos.length > 0 && (
                  <div className="mt-4 p-3 bg-light rounded">
                    <div className="row text-center">
                      <div className="col-md-4">
                        <h6 className="text-muted mb-1">Total</h6>
                        <h4 className="mb-0">{todos.length}</h4>
                      </div>
                      <div className="col-md-4">
                        <h6 className="text-muted mb-1">Completed</h6>
                        <h4 className="mb-0 text-success">
                          {todos.filter(t => t.completed).length}
                        </h4>
                      </div>
                      <div className="col-md-4">
                        <h6 className="text-muted mb-1">Pending</h6>
                        <h4 className="mb-0 text-warning">
                          {todos.filter(t => !t.completed).length}
                        </h4>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
