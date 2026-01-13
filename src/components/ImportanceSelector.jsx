import React from 'react';

const ImportanceSelector = ({ value, onChange }) => {
    const handleStarClick = (starValue) => {
        onChange(starValue);
    };

    return (
        <div className="importance-selector">
            {[1, 2, 3].map((starValue) => (
                <span
                    key={starValue}
                    className={`star-option ${starValue <= value ? 'active' : ''}`}
                    data-value={starValue}
                    onClick={() => handleStarClick(starValue)}
                >
                    ★
                </span>
            ))}
        </div>
    );
};

export default ImportanceSelector;
