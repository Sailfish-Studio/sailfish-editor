import React from 'react';
import styles from './cloud-variable-badge.module.css';
import bindAll from '../../lib/bind-all';
import classNames from 'classnames';

class CloudServerButton extends React.Component {
    constructor (props) {
        super(props);
        bindAll(this, [
            'handleClick'
        ]);
    }

    handleClick () {
        this.props.onClick(this.props.cloudHost);
    }

    render () {
        return (
            <button
                className={classNames(styles.server, {[styles.selected]: this.props.selected})}
                onClick={this.handleClick}
                title={this.props.cloudHost}
            >
                {this.props.name}
            </button>
        );
    }
}

export default CloudServerButton;
