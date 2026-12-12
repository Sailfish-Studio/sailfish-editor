import React from 'react';
import bindAll from '../../lib/bind-all';
import styles from './fonts-modal.module.css';

class FontDropdownItem extends React.Component {
    constructor (props) {
        super(props);
        bindAll(this, [
            'handleSelect'
        ]);
    }

    handleSelect () {
        this.props.onSelect(this.props.family);
    }

    render () {
        return (
            <div
                className={styles.fontDropdownItem}
                title={this.props.family}
                style={{
                    fontFamily: this.props.family
                }}
                onMouseDown={this.handleSelect}
            >
                {this.props.family}
            </div>
        );
    }
}

export default FontDropdownItem;
