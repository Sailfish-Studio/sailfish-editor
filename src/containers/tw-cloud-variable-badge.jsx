import React from 'react';
import {connect} from 'react-redux';
import {setCloudHost} from '../reducers/tw';
import CloudVariableBadge from '../components/tw-cloud-variable-badge/cloud-variable-badge.jsx';
import bindAll from '../lib/bind-all';
import {openUsernameModal} from '../reducers/modals';

class TWCloudVariableBadge extends React.Component {
    constructor (props) {
        super(props);
        bindAll(this, [
            'handleChangeCloudHost'
        ]);
    }

    handleChangeCloudHost (cloudHost) {
        this.props.onSetCloudHost(cloudHost);
    }

    render () {
        return (
            <CloudVariableBadge
                cloudHost={this.props.cloudHost}
                onSetCloudHost={this.handleChangeCloudHost}
                onOpenChangeUsername={this.props.onOpenChangeUsername}
            />
        );
    }
}

const mapStateToProps = state => ({
    cloudHost: state.scratchGui.tw.cloudHost
});

const mapDispatchToProps = dispatch => ({
    onSetCloudHost: cloudHost => dispatch(setCloudHost(cloudHost)),
    onOpenChangeUsername: () => dispatch(openUsernameModal())
});

export default connect(
    mapStateToProps,
    mapDispatchToProps
)(TWCloudVariableBadge);
