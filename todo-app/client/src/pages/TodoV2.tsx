import { useState, useEffect } from 'react'
import { getTodos, createTodoWithAI, deleteTodo, type Todo } from '../services/api'
import ReactMarkdown from 'react-markdown'

function TodoV2() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [text, setText] = useState('')
  const [tier, setTier] = useState<'go' | 'plus' | 'pro'>('go')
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
    
    if (text.trim() === '') {
      alert('Please enter your todo')
      return
    }

    try {
      setLoading(true)
      setError('')
      const newTodo = await createTodoWithAI(text, tier)
      setTodos([...todos, { ...newTodo, completed: false }])
      setText('')
    } catch (err) {
      setError('Failed to create todo with AI')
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

  const exampleTodos = [
    "Buy groceries tomorrow",
    "Call dentist next Monday",
    "Team meeting Friday at 2pm",
    "Finish project report by end of week"
  ]

  return (
    <div className="container-fluid px-4 mt-4">
      <div className="row justify-content-center">
        <div className="col-md-8 mt-3">
          <div className="card shadow-lg">
            <div className="card-header text-dark bg-gradient">
              <h1 className="h3 mb-0">
                <i className="bi bi-magic me-2"></i>
                AI-Powered Todo (V2)
              </h1>
              <small className="text-muted">Just type naturally - AI will extract title, description, and date!</small>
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
                    <span className="visually-hidden">Processing with AI...</span>
                  </div>
                  <p className="text-muted mt-2">AI is processing your todo...</p>
                </div>
              )}

              {/* AI Input Form */}
              <form onSubmit={handleAddTodo} className="mb-4">
                {/* AI Tier Selection */}
                <div className="mb-3">
                  <label className="form-label fw-bold">
                    <i className="bi bi-stars me-2"></i>
                    AI Power Level
                  </label>
                  <div className="btn-group w-100" role="group">
                    <input
                      type="radio"
                      className="btn-check"
                      name="tier"
                      id="tierGo"
                      checked={tier === 'go'}
                      onChange={() => setTier('go')}
                    />
                    <label className="btn btn-outline-primary" htmlFor="tierGo">
                      <i className="bi bi-lightning me-1"></i>
                      GO
                      <small className="d-block" style={{ fontSize: '0.7rem' }}>Simple & Fast</small>
                    </label>

                    <input
                      type="radio"
                      className="btn-check"
                      name="tier"
                      id="tierPlus"
                      checked={tier === 'plus'}
                      onChange={() => setTier('plus')}
                    />
                    <label className="btn btn-outline-primary" htmlFor="tierPlus">
                      <i className="bi bi-plus-circle me-1"></i>
                      PLUS
                      <small className="d-block" style={{ fontSize: '0.7rem' }}>Optimized</small>
                    </label>

                    <input
                      type="radio"
                      className="btn-check"
                      name="tier"
                      id="tierPro"
                      checked={tier === 'pro'}
                      onChange={() => setTier('pro')}
                    />
                    <label className="btn btn-outline-primary" htmlFor="tierPro">
                      <i className="bi bi-star me-1"></i>
                      PRO
                      <small className="d-block" style={{ fontSize: '0.7rem' }}>Expert + Roadmap</small>
                    </label>
                  </div>
                  <small className="text-muted d-block mt-2">
                    {tier === 'go' && '⚡ Quick extraction of title, description, and date'}
                    {tier === 'plus' && '✨ Optimized titles and structured descriptions'}
                    {tier === 'pro' && '🌟 Expert suggestions with actionable mini roadmap'}
                  </small>
                </div>

                <div className="mb-3">
                  <label htmlFor="todoText" className="form-label fw-bold">
                    <i className="bi bi-chat-dots me-2"></i>
                    What do you need to do?
                  </label>
                  <div className="input-group input-group-lg">
                    <input
                      type="text"
                      className="form-control"
                      id="todoText"
                      placeholder="e.g., Buy groceries tomorrow with milk and eggs"
                      value={text}
                      onChange={(e) => setText(e.target.value)}
                      disabled={loading}
                    />
                    <button 
                      type="submit" 
                      className="btn btn-primary"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2"></span>
                          Processing...
                        </>
                      ) : (
                        <>
                          <i className="bi bi-plus-circle me-2"></i>
                          Add Todo
                        </>
                      )}
                    </button>
                  </div>
                  <small className="text-muted mt-2 d-block">
                    <i className="bi bi-lightbulb me-1"></i>
                    Tip: Include dates like "tomorrow", "next Monday", or specific dates. AI will understand!
                  </small>
                </div>

                {/* Example Buttons */}
                <div>
                  <small className="text-muted d-block mb-2">Quick examples:</small>
                  <div className="d-flex flex-wrap gap-2">
                    {exampleTodos.map((example, idx) => (
                      <button
                        key={idx}
                        type="button"
                        className="btn btn-sm btn-outline-secondary"
                        onClick={() => setText(example)}
                        disabled={loading}
                      >
                        {example}
                      </button>
                    ))}
                  </div>
                </div>
              </form>

              <hr />

              {/* Todo List */}
              <div>
                <h5 className="mb-3">Your Todos</h5>
                {todos.length === 0 ? (
                  <div className="alert text-center" role="alert">
                    <i className="bi bi-info-circle me-2"></i>
                    No todos yet. Type your todo above and let AI do the magic!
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
                                <div className={`mb-1 small todo-description ${
                                  todo.completed ? 'text-decoration-line-through text-muted' : 'text-secondary'
                                }`}>
                                  <ReactMarkdown>{todo.description}</ReactMarkdown>
                                </div>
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
  )
}

export default TodoV2

