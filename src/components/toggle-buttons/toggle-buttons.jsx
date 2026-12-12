import React from 'react';
import classNames from 'classnames';

import TWRenderRecoloredImage from '../../lib/tw-recolor/render.jsx';
import styles from './toggle-buttons.module.css';

const ToggleButtons = ({buttons, className, disabled}) => (
    <div
        className={classNames(
            className,
            styles.row,
            {
                [styles.disabled]: disabled
            }
        )}
    >
        {buttons.map((button, index) => (
            <button
                key={`toggle-${index}`}
                className={styles.button}
                title={button.title}
                aria-label={button.title}
                aria-pressed={button.isSelected}
                onClick={button.handleClick}
                disabled={disabled}
            >
                <TWRenderRecoloredImage
                    src={button.icon}
                    aria-hidden="true"
                    className={button.iconClassName}
                    draggable={false}
                />
            </button>
        ))}
    </div>
);

ToggleButtons.defaultProps = {
    disabled: false
};

export default ToggleButtons;
