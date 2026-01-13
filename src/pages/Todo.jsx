import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { todoAPI } from '../utils/api';
import ImportanceSelector from '../components/ImportanceSelector';
import TodoItem from '../components/TodoItem';
import EditModal from '../components/EditModal';

const Todo = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const selectedDate = searchParams.get('date') || getTodayDate();

    const [currentUser, setCurrentUser] = useState(null);
    const [todos, setTodos] = useState([]);
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [importance, setImportance] = useState(1);
    const [editingTodo, setEditingTodo] = useState(null);
    const [statusMessage, setStatusMessage] = useState('Connecting to DB...');
    const [statusStyle, setStatusStyle] = useState({ backgroundColor: '#ffd700', color: '#000' });
    const [showStatus, setShowStatus] = useState(true);

    useEffect(() => {
        // Check if user is logged in
        const userSession = sessionStorage.getItem('currentUser');
        if (userSession) {
            setCurrentUser(JSON.parse(userSession));
        } else {
            alert('로그인이 필요합니다.');
            navigate('/login');
        }
    }, [navigate]);

    useEffect(() => {
        if (currentUser) {
            fetchTodos();
        }
    }, [currentUser, selectedDate]);

    function getTodayDate() {
        const today = new Date();
        return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(
            today.getDate()
        ).padStart(2, '0')}`;
    }

    function getDayMessage(date) {
        const days = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];
        const today = new Date();
        const isToday = date.toDateString() === today.toDateString();
        if (isToday) {
            return `오늘 ${days[date.getDay()]}! 화이팅! 💪`;
        }
        return `${days[date.getDay()]} 할일 목록`;
    }

    const fetchTodos = async () => {
        try {
            setStatusMessage('Connecting to DB...');
            setStatusStyle({ backgroundColor: '#ffd700', color: '#000' });
            setShowStatus(true);

            const data = await todoAPI.getAll(currentUser.userid, selectedDate);
            const mappedTodos = data.map((todo) => ({
                id: todo._id,
                title: todo.title || '',
                content: todo.content || '',
                importance: todo.importance || 1,
                completed: todo.completed || false,
                createdAt: todo.createdAt,
                authorId: todo.authorId,
                authorName: todo.authorName,
            }));

            setTodos(mappedTodos);
            setStatusMessage('MongoDB Connected!');
            setStatusStyle({ backgroundColor: '#d4edda', color: '#155724' });

            setTimeout(() => {
                setShowStatus(false);
            }, 3000);
        } catch (error) {
            console.error('Database Error: ', error);
            setStatusMessage('Error: ' + error.message);
            setStatusStyle({ backgroundColor: '#f8d7da', color: '#721c24' });
            alert(
                'Database Error: ' +
                error.message +
                '\n\n백엔드 서버(localhost:5000)가 실행 중인지 확인해주세요.'
            );
        }
    };

    const handleAddTodo = async () => {
        if (!title && !content) {
            alert('Please enter a title or content.');
            return;
        }

        try {
            await todoAPI.create({
                title,
                content,
                importance,
                completed: false,
                authorId: currentUser.userid,
                authorName: currentUser.name,
                dueDate: selectedDate,
            });

            setTitle('');
            setContent('');
            setImportance(1);
            await fetchTodos();
        } catch (error) {
            console.error('Error adding todo:', error);
            alert('Failed to add todo: ' + error.message);
        }
    };

    const handleToggleComplete = async (id) => {
        try {
            await todoAPI.toggleComplete(id);
            await fetchTodos();
        } catch (error) {
            console.error('Error updating todo:', error);
            alert('Failed to update: ' + error.message);
        }
    };

    const handleEditTodo = (todo) => {
        setEditingTodo(todo);
    };

    const handleSaveEdit = async (updates) => {
        try {
            await todoAPI.update(editingTodo.id, updates);
            setEditingTodo(null);
            await fetchTodos();
        } catch (error) {
            console.error('Error updating todo:', error);
            alert('Failed to save: ' + error.message);
        }
    };

    const handleDeleteTodo = async (id) => {
        if (!window.confirm('정말 삭제하시겠습니까?')) return;

        try {
            await todoAPI.delete(id);
            await fetchTodos();
        } catch (error) {
            console.error('Error deleting todo:', error);
            alert('Failed to delete: ' + error.message);
        }
    };

    const handleLogout = () => {
        sessionStorage.removeItem('currentUser');
        alert('로그아웃 되었습니다.');
        navigate('/login');
    };

    const renderTodos = () => {
        if (todos.length === 0) {
            return (
                <div style={{ textAlign: 'center', padding: '2rem', color: '#999' }}>
                    <p style={{ fontSize: '1.5rem' }}>📝</p>
                    <p>이 날의 할일이 없습니다.</p>
                    <p style={{ fontSize: '0.9rem' }}>위에서 새 할일을 추가해보세요!</p>
                </div>
            );
        }

        // Sorting: Completed last, Importance High->Low, CreatedAt New->Old
        const sortedTodos = [...todos].sort((a, b) => {
            if (a.completed !== b.completed) return a.completed ? 1 : -1;
            if (b.importance !== a.importance) return (b.importance || 1) - (a.importance || 1);

            const timeA = new Date(a.createdAt).getTime() || Date.now();
            const timeB = new Date(b.createdAt).getTime() || Date.now();
            return timeB - timeA;
        });

        return sortedTodos.map((todo) => (
            <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={handleToggleComplete}
                onEdit={handleEditTodo}
                onDelete={handleDeleteTodo}
            />
        ));
    };

    if (!currentUser) {
        return null;
    }

    const dateObj = new Date(selectedDate);
    const formattedDate = `${dateObj.getFullYear()}년 ${dateObj.getMonth() + 1
        }월 ${dateObj.getDate()}일`;

    return (
        <div className="main-container">
            {showStatus && (
                <div id="connection-status" style={statusStyle}>
                    {statusMessage}
                </div>
            )}
            <div className="paper-sheet">
                <div className="paper-header">
                    <div
                        style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                        }}
                    >
                        <Link
                            to="/"
                            className="btn-doodle"
                            style={{
                                textDecoration: 'none',
                                fontSize: '1rem',
                                padding: '0.3rem 1rem',
                            }}
                        >
                            ◀ 달력
                        </Link>
                        <p className="cheer-text" style={{ margin: 0 }}>
                            {currentUser.name} 님
                        </p>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button
                                className="btn-doodle"
                                style={{ fontSize: '1rem', padding: '0.3rem 1rem' }}
                                onClick={handleLogout}
                            >
                                Logout
                            </button>
                        </div>
                    </div>
                    <h2>📝 {formattedDate}</h2>
                    <p className="cheer-text">{getDayMessage(dateObj)}</p>
                </div>

                <section className="input-section">
                    <div className="input-group">
                        <input
                            type="text"
                            placeholder="Title..."
                            autoComplete="off"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />
                        <ImportanceSelector value={importance} onChange={setImportance} />
                        <button className="btn-doodle" onClick={handleAddTodo}>
                            Add
                        </button>
                    </div>
                    <textarea
                        placeholder="Write something..."
                        rows="2"
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                    ></textarea>
                </section>

                <section className="memo-list">{renderTodos()}</section>

                <div className="doodles-footer">
                    <div className="cat-doodle">(&gt;^.^&lt;)</div>
                    <div className="blocks-doodle">□ △ ○</div>
                    <div className="brand-text">standingchu</div>
                </div>
            </div>

            <EditModal
                todo={editingTodo}
                onClose={() => setEditingTodo(null)}
                onSave={handleSaveEdit}
            />
        </div>
    );
};

export default Todo;
