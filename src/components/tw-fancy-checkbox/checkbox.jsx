import React from 'react';
import styles from './checkbox.module.css';
import classNames from 'classnames';

const FancyCheckbox = props => (
    <input
        {...props}
        type="checkbox"
        className={classNames(props.className, styles.checkbox)}
    />
);

export default FancyCheckbox;
