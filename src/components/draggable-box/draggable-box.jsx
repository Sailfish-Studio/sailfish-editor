import React from 'react';
import Draggable from 'react-draggable';

/**
 * `react-draggable` v4 needs an explicit `nodeRef` because React 19 removed
 * `findDOMNode`. This wrapper owns the ref and clones it onto the child.
 */
const DraggableBox = ({children, ...props}) => {
    const nodeRef = React.useRef(null);
    const child = React.Children.only(children);
    return (
        <Draggable
            {...props}
            nodeRef={nodeRef}
        >{React.cloneElement(child, {ref: nodeRef})}</Draggable>
    );
};

export default DraggableBox;
