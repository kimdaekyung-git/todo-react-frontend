import React from 'react';
import ImportanceSelector from './ImportanceSelector';

const EditModal = ({ todo, onClose, onSave }) => {
    const [title, setTitle] = React.useState(todo?.title || '');
    const [content, setContent] = React.useState(todo?.content || '');
    const [importance, setImportance] = React.useState(todo?.importance || 1);

    React.useEffect(() => {
        if (todo) {
            setTitle(todo.title || '');
            setContent(todo.content || '');
            setImportance(todo.importance || 1);
        }
    }, [todo]);

    const handleSave = () => {
        if (!title && !content) {
            alert('Cannot be empty!');
            return;
        }
        onSave({ title, content, importance });
    };

    if (!todo) return null;

    return (
        <div className="modal" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <span className="close-modal" onClick={onClose}>
                    &times;
                </span>
                <h2>Edit Memo</h2>
                <input
                    type="text"
                    id="edit-title"
                    placeholder="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <ImportanceSelector value={importance} onChange={setImportance} />
                <textarea
                    id="edit-content"
                    rows="5"
                    placeholder="Content"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                ></textarea>
                <div className="modal-actions">
                    <button className="btn-doodle" onClick={handleSave}>
                        Edit Complete
                    </button>
                </div>
            </div>
        </div>
    );
};

export default EditModal;
