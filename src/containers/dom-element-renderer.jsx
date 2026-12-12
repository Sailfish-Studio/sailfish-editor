import omit from '../lib/omit';
import React from 'react';
/**
 * Convert a React inline style object into a CSS text declaration.
 */
const styleToCssText = style => Object.keys(style)
    .filter(key => typeof style[key] !== 'undefined' && style[key] !== null)
    .map(key => `${key.startsWith('--') ? key : key.replace(/[A-Z]/g, m => `-${m.toLowerCase()}`)}: ${style[key]}`)
    .join('; ');

/*
 * DOMElementRenderer wraps a DOM element, allowing it to be
 * rendered by React. It's up to the containing component
 * to retain a reference to the element prop, or else it
 * will be garbage collected after unmounting.
 *
 * Props passed to the DOMElementRenderer will be set on the
 * DOM element like it's a normal component.
 */
class DOMElementRenderer extends React.Component {
    constructor (props) {
        super(props);
        this.setContainer = this.setContainer.bind(this);
    }
    componentDidMount () {
        this.container.appendChild(this.props.domElement);
    }
    componentWillUnmount () {
        this.container.removeChild(this.props.domElement);
    }
    setContainer (c) {
        this.container = c;
    }
    render () {
        // Apply props to the DOM element, so its attributes
        // are updated as if it were a normal component.
        // Look at me, I'm the React now!
        Object.assign(
            this.props.domElement,
            omit(this.props, ['domElement', 'children', 'style'])
        );

        // Convert react style prop to dom element styling.
        if (this.props.style) {
            this.props.domElement.style.cssText = styleToCssText(this.props.style);
        }

        return <div ref={this.setContainer} />;
    }
}

export default DOMElementRenderer;
