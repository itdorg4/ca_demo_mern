import React from 'react';

const TodoList = ({ todos, deleteTodo, toggleComplete, setEditingTodo }) => {
  return (
    <div className="mt-4">
      <h3>Your Todos</h3>
      {todos.length === 0 ? (
        <p className="text-muted">No todos yet. Add one above!</p>
      ) : (
        <div className="list-group">
          {todos.map(todo => (
            <div key={todo._id} className={`list-group-item todo-item ${todo.completed ? 'completed' : ''}`}>
              <div className="d-flex justify-content-between align-items-center">
                <div className="flex-grow-1">
                  <h5 className="mb-1">{todo.title}</h5>
                  {todo.description && <p className="mb-1">{todo.description}</p>}
                  <small className="text-muted">
                    Created: {new Date(todo.createdAt).toLocaleDateString()}
                  </small>
                </div>
                <div>
                  <button
                    className={`btn btn-sm me-2 ${todo.completed ? 'btn-success' : 'btn-outline-success'}`}
                    onClick={() => toggleComplete(todo._id)}
                  >
                    {todo.completed ? '✓' : '○'}
                  </button>
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => setEditingTodo(todo)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => {
                      if (window.confirm('Are you sure you want to delete this todo?')) {
                        deleteTodo(todo._id);
                      }
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TodoList;