import PropTypes from 'prop-types';
import React from 'react';

import styles from './watermark.module.css';

const Watermark = props => {
    // @why 选中目标还没有造型（刚打开项目/异步加载中）时不要渲染 <img>：
    // src 为空会显示浏览器的裂图图标，而且会常驻。
    if (!props.costumeURL) {
        return null;
    }
    return (
        <img
            className={styles.spriteImage}
            loading="lazy"
            src={props.costumeURL}
            draggable={false}
        />
    );
};

Watermark.propTypes = {
    costumeURL: PropTypes.string
};

export default Watermark;
