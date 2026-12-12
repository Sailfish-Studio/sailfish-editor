import React from 'react';

import MenuComponent from '../components/menu/menu.jsx';

const Menu = ({open, children, ...props}) => (
    open ? (
        <MenuComponent {...props}>
            {children}
        </MenuComponent>
    ) : null
);

export default Menu;
