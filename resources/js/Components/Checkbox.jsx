import React from 'react';

export default function Checkbox({ name, value, handleChange }) {
    return (
        <input
            type="checkbox"
            name={name}
            value={value}
            className="rounded-sm border-primary-300 text-secondary-600 shadow-xs focus:border-secondary-300 focus:ring-3 focus:ring-secondary-200/50"
            onChange={(e) => handleChange(e)}
        />
    );
}
