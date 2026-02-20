import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [todos, setTodos] = useState([])
  const [description, setDescription] = useState('')

  const fetchTodos = async () => {
    try {
      const response = await fetch('http://localhost:5001/api/todos')
      const data = await response.json()
      setTodos(data)
    } catch (error) {
      console.error('Error fetching todos:', error)
    }
  }

  useEffect(() => {
    fetchTodos()
  }, [])

  const addTodo = async (e) => {
    e.preventDefault()
    if (!description.trim()) return

    try {
      const response = await fetch('http://localhost:5001/api/todos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ description, status: 'ongoing' }),
      })
      if (response.ok) {
        setDescription('')
        fetchTodos()
      }
    } catch (error) {
      console.error('Error adding todo:', error)
    }
  }

  const toggleStatus = async (id, currentStatus) => {
    const newStatus = currentStatus === 'completed' ? 'ongoing' : 'completed'
    try {
      const response = await fetch(`http://localhost:5000/api/todos/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: newStatus }),
      })
      if (response.ok) {
        fetchTodos()
      }
    } catch (error) {
      console.error('Error updating todo:', error)
    }
  }

  const deleteTodo = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/api/todos/${id}`, {
        method: 'DELETE',
      })
      if (response.ok) {
        fetchTodos()
      }
    } catch (error) {
      console.error('Error deleting todo:', error)
    }
  }

  return (
    <div className="app-container">
      {/* Background bubbles */}
      <div className="bubbles">
        {[...Array(15)].map((_, i) => (
          <div key={i} className="bubble"></div>
        ))}
      </div>

      <div className="dashboard">
        <h1 className="title">ToDo List</h1>

        <form className="add-todo-form" onSubmit={addTodo}>
          <input
            type="text"
            className="todo-input"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add a new task..."
          />
          <button type="submit" className="add-btn">Add Task</button>
        </form>

        <ul className="todo-list">
          {todos.map((todo) => (
            <li key={todo._id} className={`todo-item ${todo.status}`}>
              <div className="todo-content">
                <input
                  type="checkbox"
                  className="todo-checkbox"
                  checked={todo.status === 'completed'}
                  onChange={() => toggleStatus(todo._id, todo.status)}
                />
                <span className="todo-desc">
                  {todo.description}
                </span>
                <span className="todo-status-tag">
                  {todo.status}
                </span>
              </div>
              <button
                className="delete-btn"
                onClick={() => deleteTodo(todo._id)}
              >
                Delete
              </button>
            </li>
          ))}
          {todos.length === 0 && (
            <p className="empty-message">No tasks yet. Add one above!</p>
          )}
        </ul>
      </div>
    </div>
  )
}

export default App
