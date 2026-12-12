import classNames from 'classnames';
import React from 'react';
import Box from '../box/box.jsx';
import styles from './blocks.module.css';

const BlocksComponent = props => {
    const {
        containerRef,
        dragOver,
        ...componentProps
    } = props;
    return (
        <Box
            className={classNames(styles.blocks, {
                [styles.dragOver]: dragOver
            })}
            {...componentProps}
            componentRef={containerRef}
        />
    );
};
export default BlocksComponent;
