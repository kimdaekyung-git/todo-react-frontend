import React from 'react';

const TodoItem = ({ todo, onToggle, onEdit, onDelete }) => {
    const starsDisplay = '★'.repeat(todo.importance || 1);

    return (
        <div
            className={`memo-item importance-${todo.importance || 1} ${todo.completed ? 'completed' : ''
                }`}
        >
            <div
                className={`memo-checkbox-look ${todo.completed ? 'checked' : ''}`}
                onClick={() => onToggle(todo.id)}
            ></div>
            <div className="memo-text-group">
                <span className="memo-title-text">
                    {todo.title}
                    <span className="memo-stars">{starsDisplay}</span>
                </span>
                <span className="memo-content-text">{todo.content}</span>
            </div>
            <div className="memo-actions">
                <span className="action-icon" onClick={() => onEdit(todo)}>
                    ✎
                </span>
                <span className="action-icon" onClick={() => onDelete(todo.id)}>
                    ×
                </span>
            </div>
        </div>
    );
};

export default TodoItem;
