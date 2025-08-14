"use client"
import React, { useState, useEffect } from "react";
import './ThemeToggle.css';

const ThemeToggle = () => {
    const [isDarkMode, setDarkMode] = useState(false);

    // Load theme preference from localStorage on component mount
    useEffect(() => {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            setDarkMode(true);
        }
    }, []);

    const toggleTheme = () => {
        const newMode = !isDarkMode;
        setDarkMode(newMode);
        // Save theme preference to localStorage
        localStorage.setItem('theme', newMode ? 'dark' : 'light');
    }

    return (
        <>
            <div className={`app ${isDarkMode ? 'dark' : 'light'}`}>
                <div className='container'>
                    <h1>Theme Toggle</h1>
                    
                    <div className='toggle-container'>
                        <div className='togglebutton' onClick={toggleTheme}>
                            <div className={`toggle-Slider ${isDarkMode ? 'dark' : 'light'}`}>
                                <div className='toggle-circle'>
                                    {isDarkMode ? '🌙' : '☀️'}
                                </div>
                            </div>
                        </div>
                        <span className='toggle-label'>
                            {isDarkMode ? 'Dark Mode' : 'Light Mode'}
                        </span>
                    </div>
                </div>
                <p>Content goes here</p>
            </div>
        </>
    )
}

export default ThemeToggle
