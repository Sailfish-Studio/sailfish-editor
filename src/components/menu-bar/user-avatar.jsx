import classNames from 'classnames';
import React from 'react';

import styles from './user-avatar.module.css';

const UserAvatar = ({
    className,
    imageUrl
}) => (
    <img
        className={classNames(
            className,
            styles.userThumbnail
        )}
        src={imageUrl}
        draggable={false}
    />
);

export default UserAvatar;
