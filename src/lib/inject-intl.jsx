import {useIntl} from 'react-intl';
import React from 'react';

/**
 * HOC counterpart of `useIntl`.
 *
 * react-intl 12 removed the `injectIntl` export, but the editor's containers are
 * still class components and HOCs, so this file provides the same contract:
 * it passes the `intl` object down as a prop.
 */
const injectIntl = WrappedComponent => {
    const WithIntl = props => {
        const intl = useIntl();
        return <WrappedComponent
            {...props}
            intl={intl}
        />;
    };
    const name = WrappedComponent.displayName || WrappedComponent.name || 'Component';
    WithIntl.displayName = `injectIntl(${name})`;
    WithIntl.WrappedComponent = WrappedComponent;
    return WithIntl;
};

export {injectIntl};
export default injectIntl;
