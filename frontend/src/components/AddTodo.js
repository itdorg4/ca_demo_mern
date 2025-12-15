import React, { useState, useEffect } from 'react';

const AddTodo = ({ addTodo, editingTodo, updateTodo, setEditingTodo }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (editingTodo) {
      setTitle(editingTodo.title);
      setDescription(editingTodo.description || '');
    } else {
      setTitle('');
      setDescription('');
    }
  }, [editingTodo]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    if (editingTodo) {
      updateTodo(editingTodo._id, { title: title.trim(), description: description.trim() });
    } else {
      addTodo({ title: title.trim(), description: description.trim() });
    }

    setTitle('');
    setDescription('');
  };

  const handleCancel = () => {
    setEditingTodo(null);
    setTitle('');
    setDescription('');
  };

  return (
    <div className="card mb-4">
      <div className="card-body">
        <h4>{editingTodo ? 'Edit Todo' : 'Add New Todo'}</h4>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="title" className="form-label">Title *</label>
            <input
              type="text"
              className="form-control"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter todo title"
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="description" className="form-label">Description</label>
            <textarea
              className="form-control"
              id="description"
              rows="3"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter todo description (optional)"
            ></textarea>
          </div>
          <div className="d-flex gap-2">
            <button type="submit" className="btn btn-primary">
              {editingTodo ? 'Update Todo' : 'Add Todo'}
            </button>
            {editingTodo && (
              <button type="button" className="btn btn-secondary" onClick={handleCancel}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTodo;