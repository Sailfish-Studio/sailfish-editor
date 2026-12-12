import React from 'react';
import {FormattedMessage} from 'react-intl';

import BalancedText from './balanced-text.jsx';

const BalancedFormattedMessage = props => {
    const {className, resize, style, ...otherProps} = props;
    const balancedTextProps = {className, resize, style};
    return (<FormattedMessage {...otherProps}>
        {(...children) => <BalancedText {...balancedTextProps}>{children}</BalancedText>}
    </FormattedMessage>);
};

export default BalancedFormattedMessage;
