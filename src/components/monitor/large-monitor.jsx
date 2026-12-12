import React from 'react';
import styles from './monitor.module.css';

const LargeMonitor = ({categoryColor, value}) => (
    <div className={styles.largeMonitor}>
        <div
            className={styles.largeValue}
            style={{
                background: categoryColor.background,
                color: categoryColor.text
            }}
        >
            {value}
        </div>
    </div>
);

export default LargeMonitor;
