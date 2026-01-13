import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { todoAPI } from '../utils/api';

const Calendar = () => {
    const [currentUser, setCurrentUser] = useState(null);
    const [currentDate, setCurrentDate] = useState(new Date());
    const [todoCountsByDate, setTodoCountsByDate] = useState({});
    const navigate = useNavigate();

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
            fetchTodoCounts();
        }
    }, [currentUser, currentDate]);

    const fetchTodoCounts = async () => {
        if (!currentUser) return;

        const year = currentDate.getFullYear();
        const month = String(currentDate.getMonth() + 1).padStart(2, '0');

        try {
            const data = await todoAPI.getCounts(currentUser.userid, `${year}-${month}`);
            setTodoCountsByDate(data);
        } catch (error) {
            console.error('Error fetching todo counts:', error);
        }
    };

    const handleLogout = () => {
        sessionStorage.removeItem('currentUser');
        alert('로그아웃 되었습니다.');
        navigate('/login');
    };

    const handlePrevMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    };

    const handleNextMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    };

    const handleDateClick = (dateStr) => {
        navigate(`/todo?date=${dateStr}`);
    };

    const renderCalendar = () => {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();

        const monthNames = [
            '1월',
            '2월',
            '3월',
            '4월',
            '5월',
            '6월',
            '7월',
            '8월',
            '9월',
            '10월',
            '11월',
            '12월',
        ];
        const weekdays = ['일', '월', '화', '수', '목', '금', '토'];

        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const startDayOfWeek = firstDay.getDay();
        const totalDays = lastDay.getDate();

        const today = new Date();
        const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(
            2,
            '0'
        )}-${String(today.getDate()).padStart(2, '0')}`;

        const days = [];

        // Previous month days
        const prevMonthLastDay = new Date(year, month, 0).getDate();
        for (let i = startDayOfWeek - 1; i >= 0; i--) {
            days.push(
                <div key={`prev-${i}`} className="calendar-day other-month">
                    {prevMonthLastDay - i}
                </div>
            );
        }

        // Current month days
        for (let day = 1; day <= totalDays; day++) {
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(
                2,
                '0'
            )}`;
            const dayOfWeek = new Date(year, month, day).getDay();
            const isToday = dateStr === todayStr;
            const isSunday = dayOfWeek === 0;
            const isSaturday = dayOfWeek === 6;

            let classes = 'calendar-day';
            if (isToday) classes += ' today';
            if (isSunday) classes += ' sunday';
            if (isSaturday) classes += ' saturday';

            const count = todoCountsByDate[dateStr] || 0;

            days.push(
                <div
                    key={dateStr}
                    className={classes}
                    data-date={dateStr}
                    onClick={() => handleDateClick(dateStr)}
                >
                    {day}
                    {count > 0 && <span className="todo-count">{count}</span>}
                </div>
            );
        }

        // Next month days
        const remainingCells = 42 - (startDayOfWeek + totalDays);
        for (let day = 1; day <= remainingCells && remainingCells < 7; day++) {
            days.push(
                <div key={`next-${day}`} className="calendar-day other-month">
                    {day}
                </div>
            );
        }

        return (
            <div className="calendar-container">
                <div className="calendar-header">
                    <button className="calendar-nav-btn" onClick={handlePrevMonth}>
                        ◀
                    </button>
                    <span className="calendar-month-year">
                        {year}년 {monthNames[month]}
                    </span>
                    <button className="calendar-nav-btn" onClick={handleNextMonth}>
                        ▶
                    </button>
                </div>
                <div className="calendar-weekdays">
                    {weekdays.map((day, i) => (
                        <div key={i} className="weekday">
                            {day}
                        </div>
                    ))}
                </div>
                <div className="calendar-days">{days}</div>
            </div>
        );
    };

    if (!currentUser) {
        return null;
    }

    return (
        <div className="main-container">
            <div className="paper-sheet">
                <div className="paper-header">
                    <div
                        style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                        }}
                    >
                        <p className="cheer-text" style={{ margin: 0 }}>
                            {currentUser.name} 님 환영합니다!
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
                    <h2>📅 My Calendar</h2>
                    <p className="cheer-text">날짜를 선택하여 할일을 관리하세요!</p>
                </div>

                {renderCalendar()}

                <div className="doodles-footer">
                    <div className="cat-doodle">(&gt;^.^&lt;)</div>
                    <div className="blocks-doodle">□ △ ○</div>
                    <div className="brand-text">standingchu</div>
                </div>
            </div>
        </div>
    );
};

export default Calendar;
