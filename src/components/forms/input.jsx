import React from 'react';
import classNames from 'classnames';

import styles from './input.module.css';

const Input = props => {
    const {small, ...componentProps} = props;
    return (
        <input
            {...componentProps}
            className={classNames(
                styles.inputForm,
                props.className,
                {
                    [styles.inputSmall]: small
                }
            )}
        />
    );
};

Input.defaultProps = {
    small: false
};

export default Input;
