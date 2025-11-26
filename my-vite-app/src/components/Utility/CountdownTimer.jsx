// src/components/Utility/CountdownTimer.js
import React, { useState, useEffect } from 'react';
import styles from './CountdownTimer.module.css';

// Calculates time remaining in days, hours, minutes, seconds
const calculateTimeRemaining = (targetDate) => {
    const total = targetDate.getTime() - new Date().getTime();
    if (total <= 0) return { hours: 0, minutes: 0, seconds: 0 };

    const seconds = Math.floor((total / 1000) % 60);
    const minutes = Math.floor((total / 1000 / 60) % 60);
    const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
    const days = Math.floor(total / (1000 * 60 * 60 * 24)); // Not needed based on design but useful

    return { total, hours, minutes, seconds };
};

const CountdownTimer = ({ targetDate }) => {
    const [time, setTime] = useState(calculateTimeRemaining(targetDate));

    useEffect(() => {
        const timer = setInterval(() => {
            setTime(calculateTimeRemaining(targetDate));
        }, 1000);

        return () => clearInterval(timer);
    }, [targetDate]);

    // Format time components to ensure two digits
    const formatTime = (value) => String(value).padStart(2, '0');

    return (
        <div className={styles.timerContainer}>
            <div className={styles.timeGroup}>
                <span className={styles.timeLabel}>Hours</span>
                <span className={styles.timeValue}>{formatTime(time.hours)}</span>
            </div>
            <span className={styles.separator}>:</span>
            <div className={styles.timeGroup}>
                <span className={styles.timeLabel}>Minutes</span>
                <span className={styles.timeValue}>{formatTime(time.minutes)}</span>
            </div>
            <span className={styles.separator}>:</span>
            <div className={styles.timeGroup}>
                <span className={styles.timeLabel}>Seconds</span>
                <span className={styles.timeValue}>{formatTime(time.seconds)}</span>
            </div>
        </div>
    );
};

export default CountdownTimer;